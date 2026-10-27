import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth-helpers';
import { createAdminClient } from '@/lib/supabase/admin';

export async function POST(request: Request) {
  try {
    // Verify admin privileges
    await requireAdmin();

    const body = await request.json();
    const { full_name, email, password } = body;

    if (!full_name || !email || !password) {
      return NextResponse.json(
        { error: 'Full name, email, and password are required.' },
        { status: 400 }
      );
    }

    const adminSupabase = createAdminClient();

    // 1. Create auth user with email confirmed
    const { data: authData, error: authError } = await adminSupabase.auth.admin.createUser({
      email: email.trim(),
      password: password,
      email_confirm: true,
      user_metadata: {
        full_name: full_name.trim(),
        role: 'member',
      },
    });

    if (authError || !authData.user) {
      return NextResponse.json(
        { error: authError?.message || 'Failed to create auth user.' },
        { status: 400 }
      );
    }

    const newUserId = authData.user.id;

    // 2. Insert or update row in profiles table
    const { data: profile, error: profileError } = await adminSupabase
      .from('profiles')
      .upsert({
        id: newUserId,
        full_name: full_name.trim(),
        email: email.trim().toLowerCase(),
        role: 'member',
      })
      .select()
      .single();

    if (profileError) {
      console.error('Profile upsert error:', profileError);
      return NextResponse.json(
        { error: 'User created in Auth, but profile table update failed: ' + profileError.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      member: profile,
      loginDetails: {
        email: email.trim(),
        password: password,
        name: full_name.trim(),
      },
    });
  } catch (error: any) {
    console.error('Create member error:', error);
    return NextResponse.json(
      { error: error?.message || 'Internal server error' },
      { status: error?.message?.includes('Unauthorized') ? 403 : 500 }
    );
  }
}

