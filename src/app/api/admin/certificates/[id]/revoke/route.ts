import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth-helpers';
import { createAdminClient } from '@/lib/supabase/admin';

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await requireAdmin();

    const { id } = params;
    const body = await request.json().catch(() => ({}));
    const { revoked } = body;

    const adminSupabase = createAdminClient();

    // If revoked boolean is provided in body use it, otherwise toggle
    let newRevokedState = revoked;

    if (typeof newRevokedState !== 'boolean') {
      const { data: current } = await adminSupabase
        .from('certificates')
        .select('revoked')
        .eq('id', id)
        .single();
      newRevokedState = !current?.revoked;
    }

    const { data: updated, error } = await adminSupabase
      .from('certificates')
      .update({ revoked: newRevokedState })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      certificate: updated,
    });
  } catch (error: any) {
    console.error('Revoke toggle error:', error);
    return NextResponse.json(
      { error: error?.message || 'Internal server error' },
      { status: error?.message?.includes('Unauthorized') ? 403 : 500 }
    );
  }
}

