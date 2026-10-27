import React from 'react';
import type { Metadata } from 'next';
import { requireAdmin } from '@/lib/auth-helpers';
import { createClient } from '@/lib/supabase/server';
import Navbar from '@/components/Navbar';
import MembersManager from '@/components/admin/MembersManager';
import { Profile } from '@/types/database';

export const metadata: Metadata = {
  title: 'Manage Members | Docuverity Admin',
  description: 'Manage members, provision login credentials, and reset passwords.',
};

export const revalidate = 0;

export default async function AdminMembersPage() {
  const { user, profile } = await requireAdmin();
  const supabase = createClient();

  // Fetch all members
  const { data: membersData, error } = await supabase
    .from('profiles')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching members:', error);
  }

  const members: Profile[] = membersData || [];

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar
        userEmail={user.email}
        userName={profile.full_name}
        role="admin"
      />

      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900 font-playfair">
            Member Account Directory
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Create member accounts for interns and employees, manage access, and reset passwords.
          </p>
        </div>

        <MembersManager initialMembers={members} />
      </main>
    </div>
  );
}

