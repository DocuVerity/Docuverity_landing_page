import React from 'react';
import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft, ShieldCheck, AlertTriangle } from 'lucide-react';
import { requireMember } from '@/lib/auth-helpers';
import { createClient } from '@/lib/supabase/server';
import Navbar from '@/components/Navbar';
import Certificate from '@/components/Certificate';
import CertificateDownloadButton from '@/components/CertificateDownloadButton';
import { Certificate as CertificateType } from '@/types/database';

interface MemberCertificateViewProps {
  params: {
    id: string;
  };
  searchParams?: {
    download?: string;
  };
}

export const metadata: Metadata = {
  title: 'My Certificate Preview | Docuverity',
  description: 'View and download your official certificate.',
};

export const revalidate = 0;

export default async function MemberCertificateViewPage({
  params,
  searchParams,
}: MemberCertificateViewProps) {
  const { user, profile } = await requireMember();
  const { id } = params;
  const supabase = createClient();

  // Strict check: Must match BOTH id and user_id = auth.uid()
  // A member must NEVER see another member's certificate
  const { data: certificate, error } = await supabase
    .from('certificates')
    .select('*')
    .eq('id', id)
    .eq('user_id', user.id)
    .maybeSingle();

  if (error || !certificate) {
    notFound();
  }

  const certData: CertificateType = certificate;

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col justify-between">
      <div>
        <Navbar
          userEmail={user.email}
          userName={profile.full_name}
          role={profile.role}
        />

        <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          {/* Header Controls */}
          <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div>
              <Link
                href="/my-certificates"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-navy-900 transition-colors mb-1"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Back to My Certificates</span>
              </Link>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-navy-900">
                  {certData.name} — {certData.role}
                </h1>
                {certData.revoked ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800">
                    <AlertTriangle className="w-3.5 h-3.5" /> Revoked
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                    <ShieldCheck className="w-3.5 h-3.5" /> Valid & Verified
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <CertificateDownloadButton
                elementId="member-cert-print-area"
                certificateId={certData.id}
                recipientName={certData.name}
                isRevoked={certData.revoked}
              />
            </div>
          </div>

          {/* Certificate Canvas Box */}
          <div className="bg-white/90 p-4 sm:p-8 rounded-2xl shadow-lg border border-slate-200">
            <Certificate
              data={certData}
              elementId="member-cert-print-area"
            />
          </div>
        </main>
      </div>

      <footer className="text-center py-6 text-xs text-slate-400">
        Docuverity Secure Credential Verification System
      </footer>
    </div>
  );
}

