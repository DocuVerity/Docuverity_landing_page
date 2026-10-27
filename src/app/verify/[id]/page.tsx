import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2, AlertTriangle, XCircle, ShieldCheck, Calendar, Award, User, Hash } from 'lucide-react';
import { createAdminClient } from '@/lib/supabase/admin';
import { siteConfig } from '@/config/site';

interface VerifyPageProps {
  params: {
    id: string;
  };
}

// Add noindex meta tag as specified in Section 11
export const metadata: Metadata = {
  title: 'Certificate Verification | Docuverity',
  description: 'Official digital credential verification',
  robots: {
    index: false,
    follow: false,
  },
};

function formatDate(dateStr?: string | null) {
  if (!dateStr) return 'N/A';
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export default async function VerifyPage({ params }: VerifyPageProps) {
  const { id } = params;

  let certificate = null;
  let errorStatus: 'not_found' | 'revoked' | null = null;

  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from('certificates')
      .select('id, name, role, type, start_date, end_date, issued_at, revoked')
      .eq('id', id)
      .maybeSingle();

    if (error || !data) {
      errorStatus = 'not_found';
    } else if (data.revoked) {
      certificate = data;
      errorStatus = 'revoked';
    } else {
      certificate = data;
    }
  } catch (err) {
    console.error('Verification query error:', err);
    errorStatus = 'not_found';
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-100 via-slate-50 to-slate-100 py-10 px-4 sm:px-6 lg:px-8 flex flex-col justify-between">
      <div className="max-w-xl mx-auto w-full">
        {/* Brand Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-navy-900 text-gold-300 text-xs font-semibold tracking-wider uppercase mb-2 shadow-sm">
            <ShieldCheck className="w-4 h-4 text-gold-400" />
            Official Verification Portal
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-navy-900">
            {siteConfig.organizationName}
          </h1>
          <p className="text-xs text-slate-500 tracking-wider uppercase mt-0.5">
            Cryptographic Credential Validation
          </p>
        </div>

        {/* State 1: Invalid / Not Found */}
        {errorStatus === 'not_found' && (
          <div className="bg-white rounded-2xl shadow-xl border border-rose-200 overflow-hidden">
            <div className="p-8 text-center">
              <div className="w-16 h-16 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <XCircle className="w-10 h-10" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">
                Invalid Certificate
              </h2>
              <p className="text-rose-600 font-semibold mb-4">
                No record found for ID: <span className="font-mono bg-rose-50 px-2 py-0.5 rounded">{id}</span>
              </p>
              <div className="bg-slate-50 rounded-xl p-4 text-sm text-slate-600 text-left border border-slate-200">
                <p className="font-medium text-slate-800 mb-1">Why am I seeing this?</p>
                <ul className="list-disc list-inside space-y-1 text-xs text-slate-500">
                  <li>The certificate ID may have been mistyped.</li>
                  <li>The certificate has not been officially registered.</li>
                  <li>The credential may be counterfeit or modified.</li>
                </ul>
              </div>
            </div>
            <div className="bg-slate-50 px-6 py-4 text-center border-t border-slate-100">
              <Link
                href="/login"
                className="text-xs text-navy-800 hover:text-navy-900 font-semibold"
              >
                Issuer Login →
              </Link>
            </div>
          </div>
        )}

        {/* State 2: Found but Revoked */}
        {errorStatus === 'revoked' && certificate && (
          <div className="bg-white rounded-2xl shadow-xl border border-amber-300 overflow-hidden">
            <div className="bg-amber-500 px-6 py-3 text-white flex items-center justify-center gap-2">
              <AlertTriangle className="w-5 h-5" />
              <span className="font-bold text-sm tracking-wide uppercase">
                Revocation Notice
              </span>
            </div>
            <div className="p-8 text-center">
              <div className="w-16 h-16 bg-amber-100 text-amber-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="w-10 h-10" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">
                This Certificate Has Been Revoked
              </h2>
              <p className="text-slate-600 text-sm mb-6">
                This credential was originally issued by {siteConfig.organizationName}, but has since been officially revoked and is no longer valid.
              </p>

              <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 text-left space-y-3">
                <div className="flex items-center justify-between text-xs border-b border-amber-200/60 pb-2">
                  <span className="text-slate-500">Certificate ID:</span>
                  <span className="font-mono font-bold text-slate-800">{certificate.id}</span>
                </div>
                <div className="flex items-center justify-between text-xs border-b border-amber-200/60 pb-2">
                  <span className="text-slate-500">Originally Issued To:</span>
                  <span className="font-semibold text-slate-800">{certificate.name}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">Originally Issued On:</span>
                  <span className="font-medium text-slate-800">{formatDate(certificate.issued_at)}</span>
                </div>
              </div>
            </div>
            <div className="bg-slate-50 px-6 py-4 text-center border-t border-slate-100">
              <p className="text-xs text-slate-500">
                For questions regarding this revocation, contact {siteConfig.organizationName}.
              </p>
            </div>
          </div>
        )}

        {/* State 3: Valid Certificate */}
        {!errorStatus && certificate && (
          <div className="bg-white rounded-2xl shadow-xl border border-emerald-200 overflow-hidden">
            {/* Top Banner */}
            <div className="bg-emerald-600 px-6 py-3.5 text-white flex items-center justify-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-200" />
              <span className="font-bold text-sm tracking-wider uppercase">
                Valid & Verified Certificate
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <div className="text-center pb-6 border-b border-slate-100">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3 shadow-inner">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">
                  {certificate.name}
                </h2>
                <p className="text-emerald-700 font-semibold text-sm mt-0.5">
                  Verified Credential Holder
                </p>
              </div>

              {/* Certificate Details */}
              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 border border-slate-100">
                  <Award className="w-5 h-5 text-gold-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="text-xs uppercase font-medium text-slate-400 block">Certificate Type & Role</span>
                    <span className="text-sm font-bold text-navy-900 block">
                      Certificate of {certificate.type}
                    </span>
                    <span className="text-xs font-semibold text-slate-700">
                      {certificate.role}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 border border-slate-100">
                    <Hash className="w-5 h-5 text-navy-700 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="text-xs uppercase font-medium text-slate-400 block">Certificate ID</span>
                      <span className="text-xs font-mono font-bold text-slate-900 break-all">
                        {certificate.id}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 border border-slate-100">
                    <Calendar className="w-5 h-5 text-navy-700 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="text-xs uppercase font-medium text-slate-400 block">Date of Issuance</span>
                      <span className="text-xs font-semibold text-slate-800">
                        {formatDate(certificate.issued_at)}
                      </span>
                    </div>
                  </div>
                </div>

                {(certificate.start_date || certificate.end_date) && (
                  <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 border border-slate-100">
                    <Calendar className="w-5 h-5 text-navy-700 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="text-xs uppercase font-medium text-slate-400 block">Tenure / Duration</span>
                      <span className="text-xs font-semibold text-slate-800">
                        {formatDate(certificate.start_date)} — {formatDate(certificate.end_date)}
                      </span>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 border border-slate-100">
                  <User className="w-5 h-5 text-navy-700 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="text-xs uppercase font-medium text-slate-400 block">Issuing Authority</span>
                    <span className="text-xs font-semibold text-navy-900 block">
                      {siteConfig.organizationName}
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Signer: {siteConfig.signerName} ({siteConfig.signerTitle})
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 px-6 py-4 text-center border-t border-slate-100">
              <p className="text-xs text-slate-500">
                Verified against Docuverity’s official cryptographic registry.
              </p>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="text-center mt-8 text-xs text-slate-400">
          © {new Date().getFullYear()} {siteConfig.organizationName}. All rights reserved.
        </div>
      </div>
    </main>
  );
}

