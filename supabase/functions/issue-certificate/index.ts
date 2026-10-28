import { serve } from 'https://deno.land/std@0.177.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.46.0';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

function generateCertificateId(year: number): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const array = new Uint8Array(6);
  crypto.getRandomValues(array);
  let randomStr = '';
  for (let i = 0; i < 6; i++) {
    randomStr += chars[array[i] % chars.length];
  }
  return `CERT-${year}-${randomStr}`;
}

function generateTemporaryPassword(): string {
  const chars = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789!@#$%';
  const array = new Uint8Array(12);
  crypto.getRandomValues(array);
  return Array.from(array, (byte) => chars[byte % chars.length]).join('');
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    // 1. Verify caller authorization
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(JSON.stringify({ error: 'Missing authorization header' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const token = authHeader.replace('Bearer ', '');
    const {
      data: { user: callerUser },
      error: authError,
    } = await supabaseAdmin.auth.getUser(token);

    if (authError || !callerUser) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Check caller is admin
    const { data: callerProfile, error: profileCheckError } = await supabaseAdmin
      .from('profiles')
      .select('role')
      .eq('id', callerUser.id)
      .single();

    if (profileCheckError || callerProfile?.role !== 'admin') {
      return new Response(JSON.stringify({ error: 'Forbidden: Admin access required' }), {
        status: 403,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // 2. Parse request body
    const body = await req.json();
    const { name, recipientEmail, role, type, startDate, endDate } = body;

    if (!name || !recipientEmail || !role || !type) {
      return new Response(JSON.stringify({ error: 'Missing required certificate fields' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // 3. Find or create member account
    let recipientUserId: string;
    let tempPassword: string | null = null;

    const { data: existingProfiles } = await supabaseAdmin
      .from('profiles')
      .select('id')
      .eq('email', recipientEmail.trim().toLowerCase())
      .limit(1);

    if (existingProfiles && existingProfiles.length > 0) {
      recipientUserId = existingProfiles[0].id;
    } else {
      // Create new user account with temporary password
      tempPassword = generateTemporaryPassword();
      const { data: newUser, error: createError } = await supabaseAdmin.auth.admin.createUser({
        email: recipientEmail.trim().toLowerCase(),
        password: tempPassword,
        email_confirm: true,
        user_metadata: { full_name: name.trim() },
      });

      if (createError || !newUser.user) {
        throw new Error(`Failed to create member user: ${createError?.message}`);
      }

      recipientUserId = newUser.user.id;

      // Insert profile
      await supabaseAdmin.from('profiles').insert({
        id: recipientUserId,
        full_name: name.trim(),
        email: recipientEmail.trim().toLowerCase(),
        role: 'member',
      });
    }

    // 4. Generate unique certificate ID (with retry)
    const currentYear = new Date().getFullYear();
    let certificateId = generateCertificateId(currentYear);
    let attempts = 0;

    while (attempts < 5) {
      const { data: collision } = await supabaseAdmin
        .from('certificates')
        .select('id')
        .eq('id', certificateId)
        .maybeSingle();

      if (!collision) break;
      certificateId = generateCertificateId(currentYear);
      attempts++;
    }

    // 5. Insert certificate
    const { data: newCertificate, error: insertError } = await supabaseAdmin
      .from('certificates')
      .insert({
        id: certificateId,
        user_id: recipientUserId,
        name: name.trim(),
        role: role.trim(),
        type,
        start_date: startDate || null,
        end_date: endDate || null,
        revoked: false,
      })
      .select()
      .single();

    if (insertError) {
      throw insertError;
    }

    return new Response(
      JSON.stringify({
        certificate: newCertificate,
        tempPassword,
      }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Internal Server Error';
    return new Response(JSON.stringify({ error: errorMsg }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
