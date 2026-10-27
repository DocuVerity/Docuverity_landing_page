'use client';

import React, { useState } from 'react';
import { Download, Check, Copy, ExternalLink, Loader2 } from 'lucide-react';
import { downloadCertificatePDF } from '@/lib/pdf';

interface CertificateDownloadButtonProps {
  elementId?: string;
  certificateId: string;
  recipientName: string;
  isRevoked?: boolean;
}

export default function CertificateDownloadButton({
  elementId = 'certificate-canvas',
  certificateId,
  recipientName,
  isRevoked = false,
}: CertificateDownloadButtonProps) {
  const [downloading, setDownloading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDownload = async () => {
    if (isRevoked) return;
    try {
      setDownloading(true);
      setError(null);
      const sanitizedName = recipientName.replace(/[^a-zA-Z0-9_-]/g, '_');
      const filename = `${sanitizedName}-${certificateId}.pdf`;
      await downloadCertificatePDF(elementId, filename);
    } catch (err: unknown) {
      console.error('Download error:', err);
      setError('Failed to generate PDF. Please try again.');
    } finally {
      setDownloading(false);
    }
  };

  const handleCopyLink = async () => {
    try {
      const verifyUrl = `${window.location.origin}/verify/${certificateId}`;
      await navigator.clipboard.writeText(verifyUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        onClick={handleDownload}
        disabled={isRevoked || downloading}
        className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold shadow-sm transition-all ${
          isRevoked
            ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
            : 'bg-navy-900 text-white hover:bg-navy-800 active:scale-[0.98]'
        }`}
        title={isRevoked ? 'Revoked certificates cannot be downloaded' : 'Download high-resolution PDF'}
      >
        {downloading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin text-gold-400" />
            <span>Generating A4 PDF...</span>
          </>
        ) : (
          <>
            <Download className="w-4 h-4 text-gold-400" />
            <span>Download PDF</span>
          </>
        )}
      </button>

      <button
        onClick={handleCopyLink}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 shadow-sm transition-all active:scale-[0.98]"
        title="Copy Public Verification Link"
      >
        {copied ? (
          <>
            <Check className="w-4 h-4 text-emerald-600" />
            <span className="text-emerald-700">Link Copied!</span>
          </>
        ) : (
          <>
            <Copy className="w-4 h-4 text-slate-500" />
            <span>Copy Verify Link</span>
          </>
        )}
      </button>

      <a
        href={`/verify/${certificateId}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm text-slate-600 hover:text-navy-900 transition-colors"
      >
        <ExternalLink className="w-4 h-4" />
        <span>Open Verify Page</span>
      </a>

      {error && <p className="text-xs text-red-600 w-full mt-1">{error}</p>}
      {isRevoked && (
        <p className="text-xs text-amber-700 font-medium w-full">
          ⚠️ This certificate has been revoked and cannot be downloaded.
        </p>
      )}
    </div>
  );
}

