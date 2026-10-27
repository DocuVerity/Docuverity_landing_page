'use client';

import React from 'react';
import Link from 'next/link';
import { Award, Calendar, CheckCircle2, AlertTriangle, Eye, Download, ExternalLink } from 'lucide-react';
import { Certificate } from '@/types/database';

interface MemberCertificateCardProps {
  certificate: Certificate;
}

export default function MemberCertificateCard({ certificate }: MemberCertificateCardProps) {
  const formattedIssued = new Date(certificate.issued_at).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow p-6 flex flex-col justify-between">
      <div>
        {/* Top Status & Badge */}
        <div className="flex items-center justify-between mb-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-navy-50 text-navy-900 border border-navy-100">
            <Award className="w-3.5 h-3.5 text-gold-600" />
            Certificate of {certificate.type}
          </span>

          {certificate.revoked ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200">
              <AlertTriangle className="w-3 h-3" /> Revoked
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
              <CheckCircle2 className="w-3 h-3" /> Valid
            </span>
          )}
        </div>

        {/* Certificate Role & ID */}
        <h3 className="text-xl font-bold text-slate-900 font-playfair mb-1">
          {certificate.role}
        </h3>
        <p className="text-xs text-slate-500 font-mono">
          ID: {certificate.id}
        </p>

        {/* Issue Date */}
        <div className="flex items-center gap-1.5 text-xs text-slate-600 mt-4 pt-4 border-t border-slate-100">
          <Calendar className="w-4 h-4 text-slate-400" />
          <span>Issued on {formattedIssued}</span>
        </div>
      </div>

      {/* Card Actions: View & Download PDF */}
      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
        <Link
          href={`/my-certificates/${certificate.id}`}
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-semibold bg-navy-900 text-white hover:bg-navy-800 transition-colors shadow-sm"
        >
          <Eye className="w-4 h-4 text-gold-400" />
          <span>View Certificate</span>
        </Link>

        {certificate.revoked ? (
          <button
            disabled
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-semibold bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200"
            title="Revoked certificate cannot be downloaded"
          >
            <Download className="w-4 h-4" />
            <span>Download PDF</span>
          </button>
        ) : (
          <Link
            href={`/my-certificates/${certificate.id}?download=true`}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-semibold border border-slate-300 text-slate-700 bg-white hover:bg-slate-50 transition-colors shadow-sm"
          >
            <Download className="w-4 h-4 text-slate-500" />
            <span>Download PDF</span>
          </Link>
        )}
      </div>
    </div>
  );
}

