'use client';

import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { siteConfig } from '@/config/site';

export interface CertificateData {
  id: string;
  name: string;
  role: string;
  type: string;
  start_date?: string | null;
  end_date?: string | null;
  issued_at: string;
  revoked?: boolean;
  signerName?: string;
  signerTitle?: string;
  organizationName?: string;
}

interface CertificateProps {
  data: CertificateData;
  elementId?: string;
}

function formatDate(dateStr?: string | null): string {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function Certificate({
  data,
  elementId = 'certificate-canvas',
}: CertificateProps) {
  const orgName = data.organizationName || siteConfig.organizationName;
  const signer = data.signerName || siteConfig.signerName;
  const signerTitle = data.signerTitle || siteConfig.signerTitle;
  const baseUrl =
    typeof window !== 'undefined'
      ? window.location.origin
      : process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const verifyUrl = `${baseUrl}/verify/${data.id}`;

  const hasDateRange = data.start_date && data.end_date;
  const formattedStart = formatDate(data.start_date);
  const formattedEnd = formatDate(data.end_date);
  const formattedIssued = formatDate(data.issued_at);

  return (
    <div className="w-full overflow-x-auto flex justify-center py-4">
      {/* 
        A4 Landscape exact aspect ratio: 297mm x 210mm
        Using 1122px x 793px (96dpi standard) for pixel-perfect printing and capture
      */}
      <div
        id={elementId}
        style={{ width: '1122px', height: '793px' }}
        className="relative bg-[#FAF8F5] text-navy-900 select-none shadow-2xl overflow-hidden flex flex-col justify-between p-8 flex-shrink-0"
      >
        {/* Subtle Watermark Pattern */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none flex items-center justify-center">
          <svg width="600" height="600" viewBox="0 0 200 200" fill="currentColor">
            <path d="M100 0 L120 70 L195 70 L135 115 L155 190 L100 145 L45 190 L65 115 L5 70 L80 70 Z" />
          </svg>
        </div>

        {/* Outer Heavy Navy & Gold Border */}
        <div className="absolute inset-3 border-4 border-navy-900 pointer-events-none"></div>
        <div className="absolute inset-5 border border-gold-500 pointer-events-none"></div>
        <div className="absolute inset-6 border-2 border-gold-400 pointer-events-none"></div>

        {/* Corner Ornaments */}
        {/* Top-Left Corner */}
        <div className="absolute top-7 left-7 w-12 h-12 pointer-events-none">
          <svg viewBox="0 0 50 50" fill="none" className="w-full h-full text-gold-600">
            <path d="M0 0 L50 0 L50 10 L10 10 L10 50 L0 50 Z" fill="currentColor" />
            <circle cx="20" cy="20" r="4" fill="currentColor" />
          </svg>
        </div>
        {/* Top-Right Corner */}
        <div className="absolute top-7 right-7 w-12 h-12 pointer-events-none rotate-90">
          <svg viewBox="0 0 50 50" fill="none" className="w-full h-full text-gold-600">
            <path d="M0 0 L50 0 L50 10 L10 10 L10 50 L0 50 Z" fill="currentColor" />
            <circle cx="20" cy="20" r="4" fill="currentColor" />
          </svg>
        </div>
        {/* Bottom-Left Corner */}
        <div className="absolute bottom-7 left-7 w-12 h-12 pointer-events-none -rotate-90">
          <svg viewBox="0 0 50 50" fill="none" className="w-full h-full text-gold-600">
            <path d="M0 0 L50 0 L50 10 L10 10 L10 50 L0 50 Z" fill="currentColor" />
            <circle cx="20" cy="20" r="4" fill="currentColor" />
          </svg>
        </div>
        {/* Bottom-Right Corner */}
        <div className="absolute bottom-7 right-7 w-12 h-12 pointer-events-none rotate-180">
          <svg viewBox="0 0 50 50" fill="none" className="w-full h-full text-gold-600">
            <path d="M0 0 L50 0 L50 10 L10 10 L10 50 L0 50 Z" fill="currentColor" />
            <circle cx="20" cy="20" r="4" fill="currentColor" />
          </svg>
        </div>

        {/* Revoked Watermark Stamp if revoked */}
        {data.revoked && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-30">
            <div className="border-8 border-red-600/40 text-red-600/40 text-7xl font-montserrat font-extrabold uppercase px-16 py-6 -rotate-12 tracking-widest rounded-lg">
              REVOKED
            </div>
          </div>
        )}

        {/* Certificate Content Inner Container */}
        <div className="relative z-10 h-full flex flex-col justify-between px-10 py-6 text-center">
          
          {/* Header Section */}
          <div className="space-y-1">
            {/* Organization Crest / Emblem */}
            <div className="flex justify-center items-center gap-3 mb-2">
              <div className="h-[2px] w-16 bg-gradient-to-r from-transparent to-gold-500"></div>
              <div className="w-10 h-10 rounded-full border-2 border-gold-500 flex items-center justify-center bg-navy-900 text-gold-400 shadow-md">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                </svg>
              </div>
              <div className="h-[2px] w-16 bg-gradient-to-l from-transparent to-gold-500"></div>
            </div>

            <p className="font-montserrat text-xs uppercase tracking-[0.3em] text-gold-700 font-semibold">
              {orgName}
            </p>
            <p className="font-montserrat text-[10px] tracking-[0.2em] text-slate-500 uppercase">
              {siteConfig.organizationSubtitle}
            </p>
          </div>

          {/* Certificate Title */}
          <div className="my-2">
            <h1 className="font-playfair text-4xl sm:text-5xl font-bold tracking-wide text-navy-900 uppercase">
              Certificate of {data.type || 'Completion'}
            </h1>
            <div className="flex items-center justify-center gap-4 mt-2">
              <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-gold-500 to-transparent"></div>
              <span className="text-gold-600 text-lg">❖</span>
              <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-gold-500 to-transparent"></div>
            </div>
            <p className="font-montserrat text-[11px] tracking-[0.25em] text-slate-500 uppercase mt-2">
              This is proudly presented to
            </p>
          </div>

          {/* Recipient Name */}
          <div className="my-2">
            <div className="inline-block relative">
              <h2 className="font-playfair text-4xl sm:text-5xl font-bold text-navy-900 italic tracking-tight px-8 py-1">
                {data.name}
              </h2>
              <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-gold-600 to-transparent"></div>
            </div>
          </div>

          {/* Statement & Role */}
          <div className="max-w-2xl mx-auto space-y-2">
            <p className="font-cormorant text-xl sm:text-2xl text-slate-800 leading-relaxed italic">
              for successful completion and dedicated performance as
            </p>
            <p className="font-montserrat text-lg font-bold text-navy-900 tracking-wider uppercase bg-gold-100/60 inline-block px-5 py-1 rounded-sm border border-gold-300/60 shadow-sm">
              {data.role}
            </p>
            <p className="font-cormorant text-lg text-slate-700">
              {hasDateRange ? (
                <>conducted from <span className="font-semibold text-navy-900">{formattedStart}</span> to <span className="font-semibold text-navy-900">{formattedEnd}</span></>
              ) : (
                <>awarded in recognition of exemplary commitment and distinguished service</>
              )}
            </p>
          </div>

          {/* Bottom Bar: QR Code, Official Golden Seal, Signature */}
          <div className="grid grid-cols-3 items-end pt-4 border-t border-gold-200/80 mt-2">
            
            {/* Left: QR Code and Verification */}
            <div className="flex flex-col items-center sm:items-start text-left pl-6">
              <div className="p-1.5 bg-white border border-gold-300 rounded shadow-sm inline-block">
                <QRCodeSVG
                  value={verifyUrl}
                  size={68}
                  level="M"
                  includeMargin={false}
                />
              </div>
              <span className="font-montserrat text-[9px] uppercase tracking-wider text-slate-500 mt-1 font-semibold">
                Scan to Verify
              </span>
              <span className="font-mono text-[10px] font-bold text-navy-900 tracking-wider">
                {data.id}
              </span>
              <span className="font-montserrat text-[8px] text-slate-400 mt-0.5">
                Issued: {formattedIssued}
              </span>
            </div>

            {/* Center: Official Medallion / Seal */}
            <div className="flex flex-col items-center justify-center">
              <div className="relative w-24 h-24 flex items-center justify-center">
                {/* Scalloped Gold Medallion Outer */}
                <div className="absolute inset-0 rounded-full border-2 border-dashed border-gold-600 animate-spin-slow"></div>
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-gold-300 via-gold-500 to-gold-700 p-1 shadow-lg flex items-center justify-center">
                  <div className="w-full h-full rounded-full border border-gold-200 bg-navy-900 flex flex-col items-center justify-center text-gold-300 p-1">
                    <svg className="w-5 h-5 text-gold-400 mb-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 1.944A11.954 11.954 0 012.166 5C2.056 5.649 2 6.319 2 7c0 5.225 3.34 9.67 8 11.317C14.66 16.67 18 12.225 18 7c0-.682-.057-1.35-.166-2.001A11.954 11.954 0 0110 1.944zM11 14a1 1 0 11-2 0 1 1 0 012 0zm0-7a1 1 0 10-2 0v3a1 1 0 102 0V7z" clipRule="evenodd" />
                    </svg>
                    <span className="text-[7px] font-montserrat font-bold tracking-widest uppercase text-center leading-none text-gold-200">
                      OFFICIAL<br />SEAL
                    </span>
                  </div>
                </div>
                {/* Ribbon tails */}
                <div className="absolute -bottom-2 flex gap-1">
                  <div className="w-3 h-4 bg-gold-600 clip-ribbon transform -rotate-12"></div>
                  <div className="w-3 h-4 bg-gold-600 clip-ribbon transform rotate-12"></div>
                </div>
              </div>
            </div>

            {/* Right: Signature & Signer Title */}
            <div className="flex flex-col items-center sm:items-end text-right pr-6">
              <div className="h-10 flex items-end justify-center mb-1">
                <span className="font-great-vibes text-3xl text-navy-900 tracking-wide">
                  {signer}
                </span>
              </div>
              <div className="w-48 h-[1.5px] bg-navy-900/80 mb-1"></div>
              <span className="font-montserrat text-xs font-bold text-navy-900 uppercase tracking-wider">
                {signer}
              </span>
              <span className="font-montserrat text-[9px] uppercase tracking-wider text-slate-500">
                {signerTitle}
              </span>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

