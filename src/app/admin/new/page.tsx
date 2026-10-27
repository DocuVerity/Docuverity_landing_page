import React from 'react';
import type { Metadata } from 'next';
import { requireAdmin } from '@/lib/auth-helpers';
import { createClient } from '@/lib/supabase/server';
import Navbar from '@/components/Navbar';
import CreateCertificateForm from '@/components/admin/CreateCertificateForm';
import { Profile } from '@/types/database';

export const metadata: Metadata = {
  title: 'Issue Certificate | Docuverity Admin',
  description: 'Issue a new verified certificate with QR code for an organization member.',
};

export const revalidate = 0;

export default async function AdminNewCertificatePage() {
  const { user, profile } = await requireAdmin();
  const supabase = createClient();

  // Fetch all members for the dropdown
  const { data: membersData, error } = await supabase
    .from('profiles')
    .select('*')
    .order('full_name', { ascending: true });

  if (error) {
    console.error('Error fetching members for certificate issuance:', error);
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
        <CreateCertificateForm members={members} />
      </main>
    </div>
  );
}

