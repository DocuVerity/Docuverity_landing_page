import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth-helpers';
import { createAdminClient } from '@/lib/supabase/admin';
import { generateUniqueCertificateId } from '@/lib/id-generator';

export async function POST(request: Request) {
  try {
    await requireAdmin();

    const body = await request.json();
    const { user_id, name, role, type, start_date, end_date } = body;

    if (!user_id || !name || !role) {
      return NextResponse.json(
        { error: 'Member, name on certificate, and role are required.' },
        { status: 400 }
      );
    }

    const adminSupabase = createAdminClient();

    // Generate unique Certificate ID format CERT-YEAR-XXXXXX
    const certificateId = await generateUniqueCertificateId(adminSupabase);

    const { data: certificate, error: insertError } = await adminSupabase
      .from('certificates')
      .insert({
        id: certificateId,
        user_id,
        name: name.trim(),
        role: role.trim(),
        type: type || 'Completion',
        start_date: start_date || null,
        end_date: end_date || null,
        revoked: false,
      })
      .select()
      .single();

    if (insertError) {
      console.error('Certificate insert error:', insertError);
      return NextResponse.json({ error: insertError.message }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      certificate,
    });
  } catch (error: any) {
    console.error('Create certificate error:', error);
    return NextResponse.json(
      { error: error?.message || 'Internal server error' },
      { status: error?.message?.includes('Unauthorized') ? 403 : 500 }
    );
  }
}

