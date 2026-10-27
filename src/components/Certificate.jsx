import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { ShieldCheck } from 'lucide-react';
import { certificateConfig } from '../certificateConfig';

function formatDate(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function Certificate({ data, elementId = 'certificate-canvas' }) {
  const orgName = data.organizationName || certificateConfig.organizationName;
  const signer = data.signerName || certificateConfig.signerName;
  const signerTitle = data.signerTitle || certificateConfig.signerTitle;

  const siteUrl =
    import.meta.env.VITE_SITE_URL ||
    (typeof window !== 'undefined' ? window.location.origin : 'https://www.docuverity.me');
  const verifyUrl = `${siteUrl}/verify/${data.id}`;

  const hasDates = data.startDate && data.endDate;
  const formattedStart = formatDate(data.startDate);
  const formattedEnd = formatDate(data.endDate);
  const formattedIssued = formatDate(data.issuedAt || data.issued_at);

  return (
    <div className="w-full overflow-x-auto flex justify-center py-4">
      {/* 
        A4 Landscape exact aspect ratio: 297mm x 210mm
        Using 1122px x 793px (standard 96dpi) for pixel-perfect printing and capture
      */}
      <div
        id={elementId}
        style={{ width: '1122px', height: '793px' }}
        className="relative bg-white text-[#101B36] select-none shadow-2xl flex flex-shrink-0 overflow-hidden font-['DM_Sans',sans-serif]"
      >
        {/* Left Dark Side Band (#061847) matching theme */}
        <div
          style={{ width: '280px', backgroundColor: '#061847' }}
          className="relative text-white p-10 flex flex-col justify-between flex-shrink-0 z-10"
        >
          {/* Subtle Decorative Grid Pattern */}
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(#2563EB 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          {/* Top Brand Block */}
          <div className="relative z-10 space-y-6">
            <div className="flex items-center gap-3">
              <span
                style={{
                  display: 'grid',
                  placeItems: 'center',
                  width: '46px',
                  height: '46px',
                  backgroundColor: '#082B78',
                  borderRadius: '12px',
                  border: '1px solid #1749B5',
                }}
              >
                <ShieldCheck size={26} strokeWidth={2} className="text-white" />
              </span>
              <div>
                <span className="font-['Manrope'] text-2xl font-extrabold tracking-tight block text-white leading-none">
                  DocuVerity
                </span>
                <span className="text-[10px] tracking-widest text-blue-200 uppercase font-semibold block mt-1">
                  Verification System
                </span>
              </div>
            </div>

            <div className="pt-8 border-t border-blue-900/60 space-y-3">
              <span className="text-[11px] font-['Manrope'] font-bold tracking-wider uppercase text-blue-300 block">
                Official Credential
              </span>
              <p className="text-xs text-blue-100/80 leading-relaxed">
                Cryptographically secured, tamper-evident verification document issued by DocuVerity.
              </p>
            </div>
          </div>

          {/* Bottom Side Band Seal & Security Marker */}
          <div className="relative z-10 pt-6 border-t border-blue-900/60 space-y-2">
            <div className="flex items-center gap-2 text-blue-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[10px] font-mono uppercase tracking-wider">
                Registry Verified
              </span>
            </div>
            <div className="font-mono text-[11px] text-white/90 font-bold tracking-wider">
              {data.id}
            </div>
            <div className="text-[9px] text-blue-300/70 uppercase tracking-widest">
              A4 Landscape • 297×210mm
            </div>
          </div>
        </div>

        {/* Right Main Certificate Canvas (White Page with Blue Accents) */}
        <div className="flex-1 p-14 flex flex-col justify-between relative bg-white">
          {/* Subtle Corner Graphic */}
          <div
            className="absolute top-0 right-0 w-48 h-48 pointer-events-none opacity-5"
            style={{
              background: 'radial-gradient(circle at top right, #082B78 0%, transparent 70%)',
            }}
          />

          {/* Revoked Watermark Stamp if revoked */}
          {data.revoked && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-30">
              <div className="border-8 border-red-600/40 text-red-600/40 text-7xl font-['Manrope'] font-extrabold uppercase px-16 py-6 -rotate-12 tracking-widest rounded-xl">
                REVOKED
              </div>
            </div>
          )}

          {/* Header Section */}
          <div>
            <div className="flex items-center justify-between border-b border-[#DCE5F5] pb-5">
              <div>
                <p className="font-['Manrope'] text-[11px] font-extrabold tracking-[0.25em] text-[#1749B5] uppercase">
                  {certificateConfig.organizationSubtitle}
                </p>
                <h1 className="font-['Manrope'] text-4xl font-extrabold tracking-[-0.035em] text-[#101B36] uppercase mt-1">
                  Certificate of {data.type || 'Completion'}
                </h1>
              </div>

              {/* Verified Pill */}
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 14px',
                  backgroundColor: '#E7EEFF',
                  borderRadius: '20px',
                  border: '1px solid #DCE5F5',
                }}
              >
                <ShieldCheck size={16} className="text-[#082B78]" />
                <span className="text-[11px] font-['Manrope'] font-bold text-[#082B78] uppercase tracking-wider">
                  Verified Credential
                </span>
              </div>
            </div>

            <p className="font-['Manrope'] text-xs uppercase tracking-[0.2em] text-[#465571] font-semibold mt-8">
              This is proudly presented to
            </p>
          </div>

          {/* Recipient Name & Details */}
          <div className="space-y-4 my-2">
            <div>
              <h2 className="font-['Manrope'] text-5xl font-extrabold tracking-[-0.035em] text-[#101B36]">
                {data.name}
              </h2>
              <div
                style={{
                  width: '90px',
                  height: '4px',
                  backgroundColor: '#2563EB',
                  marginTop: '12px',
                  borderRadius: '2px',
                }}
              />
            </div>

            <div className="pt-2 max-w-xl">
              <p className="text-base text-[#465571] leading-relaxed">
                in recognition of outstanding service and successful completion of tenure as
              </p>
              <div className="mt-2 inline-block">
                <span
                  style={{
                    backgroundColor: '#F3F7FF',
                    color: '#082B78',
                    border: '1px solid #DCE5F5',
                  }}
                  className="px-4 py-1.5 rounded-lg text-lg font-['Manrope'] font-bold tracking-tight inline-block"
                >
                  {data.role}
                </span>
              </div>
              <p className="text-sm text-[#465571] mt-2">
                {hasDates ? (
                  <>
                    conducted from <strong className="text-[#101B36]">{formattedStart}</strong> to{' '}
                    <strong className="text-[#101B36]">{formattedEnd}</strong>.
                  </>
                ) : (
                  <>awarded for demonstrated competence and excellence in verification workflows.</>
                )}
              </p>
            </div>
          </div>

          {/* Bottom Bar: QR Code with ID beside it + Authorized Signature */}
          <div className="pt-6 border-t border-[#DCE5F5] flex items-end justify-between">
            {/* Left: QR Code with ID and verification url beside it */}
            <div className="flex items-center gap-4">
              <div className="p-1.5 bg-white border border-[#DCE5F5] rounded-lg shadow-sm">
                <QRCodeSVG
                  value={verifyUrl}
                  size={76}
                  level="H"
                  fgColor="#082B78"
                  bgColor="#FFFFFF"
                  includeMargin={false}
                />
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-['Manrope'] uppercase tracking-wider text-[#465571] font-bold block">
                  Scan to Verify
                </span>
                <span className="font-mono text-xs font-bold text-[#101B36] block">
                  {data.id}
                </span>
                <span className="text-[10px] text-[#465571] block">
                  Issued on {formattedIssued}
                </span>
                <span className="text-[9px] text-[#1749B5] font-semibold block">
                  Issued by {orgName}
                </span>
              </div>
            </div>

            {/* Right: Signature & Signer Title */}
            <div className="text-right space-y-1.5">
              <div className="h-10 flex items-end justify-end mb-1">
                <span className="font-['Manrope'] text-2xl font-bold tracking-tight text-[#082B78] italic">
                  {signer}
                </span>
              </div>
              <div
                style={{
                  width: '200px',
                  height: '1.5px',
                  backgroundColor: '#101B36',
                  marginLeft: 'auto',
                }}
              />
              <span className="font-['Manrope'] text-xs font-bold text-[#101B36] block uppercase tracking-wider">
                {signer}
              </span>
              <span className="text-[10px] text-[#465571] block uppercase tracking-wide">
                {signerTitle}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

