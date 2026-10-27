import React, { useState } from 'react';
import { Download, Check, Copy, ExternalLink, Loader2 } from 'lucide-react';
import { downloadCertificatePDF } from '../lib/pdf';

export default function CertificateDownloadButton({
  elementId = 'certificate-canvas',
  certificateId,
  recipientName,
  isRevoked = false,
}) {
  const [downloading, setDownloading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(null);

  const handleDownload = async () => {
    if (isRevoked) return;
    try {
      setDownloading(true);
      setError(null);
      const sanitizedName = recipientName.replace(/[^a-zA-Z0-9_-]/g, '_');
      const filename = `${sanitizedName}-${certificateId}.pdf`;
      await downloadCertificatePDF(elementId, filename);
    } catch (err) {
      console.error('Download error:', err);
      setError('Failed to generate PDF. Please try again.');
    } finally {
      setDownloading(false);
    }
  };

  const handleCopyLink = async () => {
    try {
      const siteUrl =
        import.meta.env.VITE_SITE_URL || window.location.origin;
      const verifyUrl = `${siteUrl}/verify/${certificateId}`;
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
        className={`button ${
          isRevoked ? 'button-quiet' : 'button-primary'
        }`}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          opacity: isRevoked ? 0.5 : 1,
          cursor: isRevoked ? 'not-allowed' : 'pointer',
        }}
        title={isRevoked ? 'Revoked certificates cannot be downloaded' : 'Download high-resolution A4 PDF'}
      >
        {downloading ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            <span>Generating A4 PDF...</span>
          </>
        ) : (
          <>
            <Download size={16} />
            <span>Download PDF</span>
          </>
        )}
      </button>

      <button
        onClick={handleCopyLink}
        className="button button-quiet"
        style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
        title="Copy Public Verification Link"
      >
        {copied ? (
          <>
            <Check size={16} className="text-emerald-600" />
            <span className="text-emerald-700">Link Copied!</span>
          </>
        ) : (
          <>
            <Copy size={16} />
            <span>Copy Verify Link</span>
          </>
        )}
      </button>

      <a
        href={`/verify/${certificateId}`}
        target="_blank"
        rel="noopener noreferrer"
        className="button button-quiet"
        style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
      >
        <ExternalLink size={15} />
        <span>Open Verify Page</span>
      </a>

      {error && <p className="text-xs text-red-600 w-full mt-1">{error}</p>}
      {isRevoked && (
        <p className="text-xs text-amber-700 font-semibold w-full mt-1">
          ⚠️ This certificate has been revoked and cannot be downloaded.
        </p>
      )}
    </div>
  );
}

