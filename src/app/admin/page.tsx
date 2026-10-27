import React from 'react';
import type { Metadata } from 'next';
import { requireAdmin } from '@/lib/auth-helpers';
import { createClient } from '@/lib/supabase/server';
import Navbar from '@/components/Navbar';
import CertificatesTable from '@/components/admin/CertificatesTable';
import { Certificate } from '@/types/database';

export const metadata: Metadata = {
  title: 'Admin Dashboard | Docuverity',
  description: 'Manage issued certificates, revocations, and verification links.',
};

export const revalidate = 0;

export default async function AdminDashboardPage() {
  const { user, profile } = await requireAdmin();
  const supabase = createClient();

  const { data: certificatesData, error } = await supabase
    .from('certificates')
    .select('*')
    .order('issued_at', { ascending: false });

  if (error) {
    console.error('Error fetching admin certificates:', error);
  }

  const certificates: Certificate[] = certificatesData || [];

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
            Certificate Management Console
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Search, preview, download, or revoke credentials issued by your organization.
          </p>
        </div>

        <CertificatesTable initialCertificates={certificates} />
      </main>
    </div>
  );
}

