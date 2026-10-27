import { createClient } from '@/lib/supabase/server';
import { Profile } from '@/types/database';

export async function getCurrentUserAndProfile(): Promise<{
  user: any;
  profile: Profile | null;
}> {
  const supabase = createClient();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return { user: null, profile: null };
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .maybeSingle();

  return { user, profile };
}

export async function requireAdmin(): Promise<{ user: any; profile: Profile }> {
  const { user, profile } = await getCurrentUserAndProfile();

  if (!user || !profile || profile.role !== 'admin') {
    throw new Error('Unauthorized: Admin access required.');
  }

  return { user, profile };
}

export async function requireMember(): Promise<{ user: any; profile: Profile }> {
  const { user, profile } = await getCurrentUserAndProfile();

  if (!user || !profile) {
    throw new Error('Unauthorized: Authentication required.');
  }

  return { user, profile };
}

