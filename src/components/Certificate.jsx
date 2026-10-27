import React, { useState, useEffect, useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { ShieldCheck, Award } from 'lucide-react';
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

  const hasDates = (data.startDate || data.start_date) && (data.endDate || data.end_date);
  const formattedStart = formatDate(data.startDate || data.start_date);
  const formattedEnd = formatDate(data.endDate || data.end_date);
  const formattedIssued = formatDate(data.issuedAt || data.issued_at);

  // Responsive scaling container for mobile screens
  const wrapperRef = useRef(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    function updateScale() {
      if (!wrapperRef.current) return;
      const containerWidth = wrapperRef.current.parentElement?.clientWidth || window.innerWidth;
      // Native A4 width is 1122px, add padding margin
      const availableWidth = Math.min(containerWidth - 16, 1122);
      if (availableWidth < 1122) {
        setScale(availableWidth / 1122);
      } else {
        setScale(1);
      }
    }

    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  return (
    <div
      ref={wrapperRef}
      className="w-full flex justify-center items-center py-2 overflow-hidden"
      style={{
        height: `${793 * scale}px`,
      }}
    >
      {/* 
        A4 Landscape exact aspect ratio: 297mm x 210mm
        Using 1122px x 793px (standard 96dpi) for pixel-perfect printing and capture
      */}
      <div
        style={{
          width: '1122px',
          height: '793px',
          transform: `scale(${scale})`,
          transformOrigin: 'top center',
        }}
        className="flex-shrink-0"
      >
        <div
          id={elementId}
          style={{ width: '1122px', height: '793px' }}
          className="relative bg-white text-[#101B36] select-none shadow-2xl flex overflow-hidden font-['DM_Sans',sans-serif] border border-[#DCE5F5]"
        >
          {/* Left Dark Side Band (#061847) matching DocuVerity brand theme */}
          <div
            style={{ width: '280px', backgroundColor: '#061847' }}
            className="relative text-white p-10 flex flex-col justify-between flex-shrink-0 z-10"
          >
            {/* Subtle Decorative Grid Pattern */}
            <div
              className="absolute inset-0 opacity-10 pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(#2563EB 1.5px, transparent 1.5px)',
                backgroundSize: '20px 20px',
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
                    border: '1px solid #2563EB',
                    boxShadow: '0 4px 12px rgba(8, 43, 120, 0.4)',
                  }}
                >
                  <ShieldCheck size={26} strokeWidth={2.2} className="text-white" />
                </span>
                <div>
                  <span className="font-['Manrope'] text-2xl font-extrabold tracking-tight block text-white leading-none">
                    DocuVerity
                  </span>
                  <span className="text-[10px] tracking-widest text-blue-200 uppercase font-bold block mt-1">
                    Verification System
                  </span>
                </div>
              </div>

              <div className="pt-6 border-t border-blue-900/80 space-y-2.5">
                <span className="text-[11px] font-['Manrope'] font-extrabold tracking-wider uppercase text-blue-300 block">
                  Official Credential
                </span>
                <p className="text-xs text-blue-100/75 leading-relaxed">
                  Cryptographically secured, tamper-evident verification document issued by DocuVerity.
                </p>
              </div>
            </div>

            {/* Middle Watermark Emblem */}
            <div className="relative z-10 my-auto py-4 text-center opacity-15 pointer-events-none">
              <ShieldCheck size={110} className="mx-auto text-blue-300" />
            </div>

            {/* Bottom Side Band Seal & Security Marker */}
            <div className="relative z-10 pt-5 border-t border-blue-900/80 space-y-1.5">
              <div className="flex items-center gap-2 text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[10px] font-mono uppercase tracking-wider font-bold">
                  Registry Verified
                </span>
              </div>
              <div className="font-mono text-xs text-white font-bold tracking-wider">
                {data.id}
              </div>
              <div className="text-[9px] text-blue-300/80 uppercase tracking-widest">
                A4 Landscape • 297×210mm
              </div>
            </div>
          </div>

          {/* Right Main Certificate Canvas (Balanced, Harmonious Spacing) */}
          <div className="flex-1 p-12 flex flex-col justify-between relative bg-white">
            {/* Subtle Ambient Radial Highlight */}
            <div
              className="absolute top-0 right-0 w-64 h-64 pointer-events-none opacity-[0.06]"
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

            {/* 1. Header Section */}
            <div className="border-b border-[#DCE5F5] pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-['Manrope'] text-[11px] font-extrabold tracking-[0.25em] text-[#1749B5] uppercase">
                    {certificateConfig.organizationSubtitle}
                  </p>
                  <h1 className="font-['Manrope'] text-3xl font-extrabold tracking-[-0.035em] text-[#101B36] uppercase mt-0.5">
                    Certificate of {data.type || 'Completion'}
                  </h1>
                </div>

                {/* Verified Badge */}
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
            </div>

            {/* 2. Middle Content Area (Clean, balanced vertical rhythm) */}
            <div className="my-auto py-2">
              <p className="font-['Manrope'] text-[11px] uppercase tracking-[0.2em] text-[#465571] font-bold mb-2">
                This is proudly presented to
              </p>

              {/* Recipient Name */}
              <h2 className="font-['Manrope'] text-5xl font-extrabold tracking-[-0.035em] text-[#101B36] leading-none mb-3">
                {data.name}
              </h2>

              {/* Underline bar */}
              <div
                style={{
                  width: '84px',
                  height: '3.5px',
                  backgroundColor: '#2563EB',
                  borderRadius: '2px',
                  marginBottom: '16px',
                }}
              />

              {/* Description Statement */}
              <p className="text-base text-[#465571] leading-normal max-w-xl mb-2.5">
                in recognition of distinguished commitment and exemplary performance as
              </p>

              {/* Role Title Box */}
              <div className="inline-block mb-2.5">
                <span
                  style={{
                    backgroundColor: '#F3F7FF',
                    color: '#082B78',
                    border: '1px solid #DCE5F5',
                    borderRadius: '8px',
                  }}
                  className="px-4 py-1.5 text-lg font-['Manrope'] font-bold tracking-tight inline-block shadow-sm"
                >
                  {data.role}
                </span>
              </div>

              {/* Date Tenure */}
              <p className="text-xs text-[#465571]">
                {hasDates ? (
                  <>
                    conducted during the period from{' '}
                    <strong className="text-[#101B36] font-bold">{formattedStart}</strong> to{' '}
                    <strong className="text-[#101B36] font-bold">{formattedEnd}</strong>.
                  </>
                ) : (
                  <>awarded for demonstrated capability and excellence in verification workflows.</>
                )}
              </p>
            </div>

            {/* 3. Bottom Bar: QR Code (Left) & Authorized Signature (Right) */}
            <div className="pt-4 border-t border-[#DCE5F5] flex items-end justify-between">
              {/* Left: QR Code with ID and verification info */}
              <div className="flex items-center gap-4">
                <div className="p-1.5 bg-white border border-[#DCE5F5] rounded-lg shadow-sm flex-shrink-0">
                  <QRCodeSVG
                    value={verifyUrl}
                    size={72}
                    level="H"
                    fgColor="#082B78"
                    bgColor="#FFFFFF"
                    includeMargin={false}
                  />
                </div>

                <div className="space-y-0.5">
                  <span className="text-[10px] font-['Manrope'] uppercase tracking-wider text-[#465571] font-bold block">
                    Scan to Verify
                  </span>
                  <span className="font-mono text-xs font-bold text-[#101B36] block">
                    {data.id}
                  </span>
                  <span className="text-[10px] text-[#465571] block">
                    Issued: {formattedIssued}
                  </span>
                  <span className="text-[9px] text-[#1749B5] font-semibold block">
                    Issued by {orgName}
                  </span>
                </div>
              </div>

              {/* Right: Signature & Signer Title */}
              <div className="text-right space-y-1">
                <div className="h-9 flex items-end justify-end mb-1">
                  <span className="font-['Manrope'] text-2xl font-bold tracking-tight text-[#082B78] italic">
                    {signer}
                  </span>
                </div>
                <div
                  style={{
                    width: '190px',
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
    </div>
  );
}
