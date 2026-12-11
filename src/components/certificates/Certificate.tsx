import React, { useRef, useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { certificateConfig } from '../../lib/certificateConfig';

export interface CertificateProps {
  id: string;
  elementId?: string;
  name: string;
  role: string;
  type: string;
  startDate?: string;
  endDate?: string;
  signerName?: string;
  signerTitle?: string;
  staticCapture?: boolean;
  className?: string;
}

export const Certificate: React.FC<CertificateProps> = ({
  id,
  elementId,
  name,
  role,
  type,
  startDate,
  endDate,
  signerName = certificateConfig.signerName,
  signerTitle = certificateConfig.signerTitle,
  staticCapture = false,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  const siteUrl = import.meta.env.VITE_SITE_URL || window.location.origin;
  const verifyUrl = `${siteUrl}/verify/${id}`;
  const domId = elementId || `certificate-${id}`;

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return '';
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    } catch {
      return dateStr;
    }
  };

  const periodText =
    startDate && endDate
      ? ` from ${formatDate(startDate)} to ${formatDate(endDate)}`
      : startDate
      ? ` starting ${formatDate(startDate)}`
      : '';

  useEffect(() => {
    if (staticCapture) return;

    const updateScale = () => {
      if (containerRef.current) {
        const availableWidth = containerRef.current.parentElement?.clientWidth || window.innerWidth;
        const targetWidth = 1122;
        if (availableWidth < targetWidth) {
          setScale(availableWidth / targetWidth);
        } else {
          setScale(1);
        }
      }
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, [staticCapture]);

  const certificateInner = (
    <div
      id={domId}
      className={`certificate-capture-root ${staticCapture ? 'static' : ''} relative bg-white flex overflow-hidden shadow-2xl select-none`}
      style={{
        width: '1122px',
        height: '793px',
        minWidth: '1122px',
        minHeight: '793px',
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {/* Dark #061847 side band */}
      <div
        className="relative bg-[#061847] text-white flex flex-col justify-between p-10 overflow-hidden flex-shrink-0"
        style={{ width: '250px' }}
      >
        {/* Subtle decorative concentric circles */}
        <div
          className={`absolute -left-16 -top-16 w-80 h-80 border border-white/10 rounded-full pointer-events-none ${
            staticCapture ? '' : 'animate-drift'
          }`}
          aria-hidden="true"
        />
        <div
          className={`absolute -right-20 bottom-10 w-64 h-64 border border-white/10 rounded-full pointer-events-none ${
            staticCapture ? '' : 'animate-drift-reverse'
          }`}
          aria-hidden="true"
        />

        {/* Brand in side band */}
        <div className="relative z-10 flex items-center gap-3">
          <span className="w-10 h-10 rounded-[10px] bg-white grid place-items-center shadow-sm p-1.5 flex-shrink-0">
            <svg viewBox="20 0 224 240" className="w-full h-full" aria-hidden="true">
              <path d="M39 78 Q39 66 51 66 H119 V230 H51 Q39 230 39 218 Z" fill="#1260F5"/>
              <path d="M76 22 Q76 10 88 10 H151 C195 10 225 40 225 83 V151 H111 Q76 151 76 116 Z" fill="#0B2A50"/>
              <path d="M76 22 L76 116 Q76 151 111 151 H177 L76 22 Z" fill="#FFFFFF"/>
              <path d="M177 151 H225 V83 C225 113 204 137 177 151 Z" fill="#071F3B"/>
            </svg>
          </span>
          <span className="flex flex-col">
            <strong className="font-['Manrope'] text-lg font-extrabold tracking-wide text-white leading-tight">
              DocuVerity
            </strong>
            <small className="text-[10px] font-semibold text-blue-200/60 uppercase tracking-wider">
              Verification
            </small>
          </span>
        </div>

        {/* Vertical watermark in side band */}
        <div className="relative z-10">
          <p className="text-[11px] uppercase tracking-[0.2em] text-blue-200/40 font-mono">
            Official Record
          </p>
        </div>
      </div>

      {/* Main white certificate body */}
      <div className="flex-1 bg-white p-16 flex flex-col justify-between relative">
        {/* Top header */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <h1 className="font-['Manrope'] text-3xl font-extrabold text-[#061847] tracking-tight m-0">
              Certificate of {type}
            </h1>
            <div className="w-16 h-[3px] bg-[#2563EB]" aria-hidden="true" />
          </div>

          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#465571] mb-5">
            This certificate is proudly presented to
          </p>

          <h2 className="font-['Manrope'] text-[44px] font-extrabold text-[#101B36] leading-none mb-4">
            {name}
          </h2>

          <div className="w-48 h-[2px] bg-[#DCE5F5] mb-6" aria-hidden="true" />

          <p className="text-base text-[#465571] max-w-xl leading-relaxed">
            for successfully completing the term as <strong className="text-[#101B36]">{role}</strong>
            {periodText}.
          </p>
        </div>

        {/* Bottom verification and signature bar */}
        <div className="flex items-end justify-between pt-10 border-t border-[#DCE5F5]">
          {/* QR verification */}
          <div className="flex items-center gap-4">
            <div className="p-2 bg-white border border-[#DCE5F5] rounded-[8px] shadow-sm">
              <QRCodeSVG
                value={verifyUrl}
                size={76}
                level="H"
                fgColor="#082B78"
                bgColor="#FFFFFF"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#465571]">
                Scan to verify
              </span>
              <span className="font-mono text-xs font-bold text-[#101B36] mt-0.5">
                {id}
              </span>
            </div>
          </div>

          {/* Signer signature line */}
          <div className="flex flex-col items-end text-right">
            <div className="w-56 border-b border-[#101B36] mb-2" aria-hidden="true" />
            <strong className="font-['Manrope'] text-base font-extrabold text-[#101B36]">
              {signerName}
            </strong>
            <span className="text-xs text-[#465571] font-medium mt-0.5">
              {signerTitle}
            </span>
          </div>
        </div>
      </div>
    </div>
  );

  if (staticCapture) {
    return certificateInner;
  }

  return (
    <div
      ref={containerRef}
      className={`relative w-full flex justify-center overflow-hidden ${className}`}
      style={{
        height: `${793 * scale}px`,
      }}
    >
      <div
        style={{
          transform: `scale(${scale})`,
          transformOrigin: 'top center',
        }}
      >
        {certificateInner}
      </div>
    </div>
  );
};
