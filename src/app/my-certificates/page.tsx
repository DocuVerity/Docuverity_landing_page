import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Award, AlertTriangle, CheckCircle2, Eye, Download, Calendar, ShieldCheck, FileQuestion } from 'lucide-react';
import { requireMember } from '@/lib/auth-helpers';
import { createClient } from '@/lib/supabase/server';
import Navbar from '@/components/Navbar';
import MemberCertificateCard from '@/components/member/MemberCertificateCard';
import { Certificate } from '@/types/database';

export const metadata: Metadata = {
  title: 'My Certificates | Docuverity',
  description: 'View and download your official credentials and verified certificates.',
};

export const revalidate = 0;

export default async function MyCertificatesPage() {
  const { user, profile } = await requireMember();
  const supabase = createClient();

  // Query only the authenticated user's certificates
  const { data: certificatesData, error } = await supabase
    .from('certificates')
    .select('*')
    .eq('user_id', user.id)
    .order('issued_at', { ascending: false });

  if (error) {
    console.error('Error fetching member certificates:', error);
  }

  const certificates: Certificate[] = certificatesData || [];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
      <div>
        <Navbar
          userEmail={user.email}
          userName={profile.full_name}
          role={profile.role}
        />

        <main className="max-w-6xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
          {/* Greeting Section */}
          <div className="bg-gradient-to-r from-navy-900 to-navy-800 rounded-2xl p-6 sm:p-8 text-white shadow-xl mb-8 border border-navy-700 relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 opacity-10 flex items-center pr-10 pointer-events-none">
              <Award className="w-56 h-56 text-gold-400" />
            </div>

            <div className="relative z-10 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-500/20 text-gold-300 text-xs font-semibold uppercase tracking-wider mb-3">
                <ShieldCheck className="w-3.5 h-3.5 text-gold-400" />
                Verified Member Credentials
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold font-playfair tracking-tight">
                Welcome back, {profile.full_name}!
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 mt-2">
                Below are your official verified credentials. You can view the tamper-proof credential or download an A4 landscape print-ready PDF anytime.
              </p>
            </div>
          </div>

          {/* Certificates Grid or Empty State */}
          {certificates.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-sm max-w-lg mx-auto mt-6">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                <FileQuestion className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-1">
                No certificates issued yet
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                When your administrator or issuing authority grants you a certificate or credential, it will appear right here for instant verification and PDF download.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900 font-playfair">
                  Issued Certificates ({certificates.length})
                </h2>
                <span className="text-xs text-slate-500">
                  Click View or Download to access your credentials
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {certificates.map((cert) => (
                  <MemberCertificateCard key={cert.id} certificate={cert} />
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      <footer className="text-center py-6 text-xs text-slate-400 border-t border-slate-200 bg-white">
        Docuverity Secure Credential Verification System
      </footer>
    </div>
  );
}

