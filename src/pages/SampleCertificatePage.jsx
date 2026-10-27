import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ShieldCheck,
  AlertTriangle,
  XCircle,
  Eye,
  Download,
  ExternalLink,
  CheckCircle2,
  HelpCircle,
  FileText
} from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Certificate from '../components/Certificate';
import CertificateDownloadButton from '../components/CertificateDownloadButton';

const SAMPLE_VALID = {
  id: 'CERT-2026-SAMPLE',
  name: 'Alex M. Johnson',
  role: 'Automotive Verification Engineer Intern',
  type: 'Completion',
  startDate: '2026-06-01',
  endDate: '2026-10-25',
  issuedAt: '2026-10-26T10:00:00.000Z',
  revoked: false,
};

const SAMPLE_REVOKED = {
  id: 'CERT-2026-REVOKED',
  name: 'Sam R. Davis',
  role: 'Associate Verification Analyst',
  type: 'Appreciation',
  startDate: '2026-01-15',
  endDate: '2026-05-30',
  issuedAt: '2026-06-01T12:00:00.000Z',
  revoked: true,
};

export default function SampleCertificatePage() {
  const [activeTab, setActiveTab] = useState('valid'); // 'valid' | 'revoked' | 'invalid'

  return (
    <div className="site-shell min-h-screen flex flex-col justify-between bg-[#F8FAFC]">
      <Header />

      <main className="container py-8 sm:py-12 flex-1">
        {/* Navigation & Title */}
        <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#465571] hover:text-[#101B36] transition-colors mb-1.5"
            >
              <ChevronLeft size={16} />
              <span>Back to Home</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <h1 className="font-['Manrope'] text-2xl sm:text-3xl font-extrabold text-[#101B36] tracking-[-0.035em]">
                Certificate System Demonstrations
              </h1>
            </div>
            <p className="text-xs text-[#465571] mt-1">
              Test and inspect all three states of the DocuVerity credential system.
            </p>
          </div>

          {activeTab !== 'invalid' && (
            <div className="flex items-center">
              <CertificateDownloadButton
                elementId={activeTab === 'valid' ? 'sample-valid-element' : 'sample-revoked-element'}
                certificateId={activeTab === 'valid' ? SAMPLE_VALID.id : SAMPLE_REVOKED.id}
                recipientName={activeTab === 'valid' ? SAMPLE_VALID.name : SAMPLE_REVOKED.name}
                isRevoked={activeTab === 'revoked'}
              />
            </div>
          )}
        </div>

        {/* Tab Switcher */}
        <div className="flex flex-wrap items-center gap-2 mb-6 border-b border-[#DCE5F5] pb-4">
          <button
            onClick={() => setActiveTab('valid')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'valid'
                ? 'bg-[#E8F7EE] text-[#166534] border border-[#BBF7D0] shadow-sm'
                : 'bg-white text-[#465571] border border-[#DCE5F5] hover:bg-[#F3F7FF]'
            }`}
          >
            <CheckCircle2 size={15} />
            <span>1. Valid Certificate (Sample)</span>
          </button>

          <button
            onClick={() => setActiveTab('revoked')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'revoked'
                ? 'bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A] shadow-sm'
                : 'bg-white text-[#465571] border border-[#DCE5F5] hover:bg-[#F3F7FF]'
            }`}
          >
            <AlertTriangle size={15} />
            <span>2. Revoked Certificate (Sample)</span>
          </button>

          <button
            onClick={() => setActiveTab('invalid')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'invalid'
                ? 'bg-[#FFF1F2] text-[#9F1239] border border-[#FECDD3] shadow-sm'
                : 'bg-white text-[#465571] border border-[#DCE5F5] hover:bg-[#F3F7FF]'
            }`}
          >
            <XCircle size={15} />
            <span>3. Invalid Certificate Example</span>
          </button>
        </div>

        {/* State 1: Valid Certificate */}
        {activeTab === 'valid' && (
          <div className="space-y-4">
            <div className="bg-[#E8F7EE] border border-[#BBF7D0] p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#166534]">
              <div className="flex items-center gap-2 font-medium">
                <ShieldCheck size={18} className="text-emerald-600 flex-shrink-0" />
                <span>
                  <strong>Active Credential:</strong> Scans open <code className="bg-white/80 px-1.5 py-0.5 rounded font-mono font-bold">/verify/CERT-2026-SAMPLE</code> confirming legitimate authenticity.
                </span>
              </div>
              <Link
                to="/verify/CERT-2026-SAMPLE"
                target="_blank"
                className="button button-quiet inline-flex items-center gap-1.5 text-xs py-1.5 px-3 self-start sm:self-auto"
              >
                <span>View Public Verify Page</span>
                <ExternalLink size={13} />
              </Link>
            </div>

            <div
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #DCE5F5',
                borderRadius: '16px',
                padding: '20px',
                boxShadow: '0 12px 36px rgba(16,42,76,.06)',
              }}
            >
              <Certificate
                data={SAMPLE_VALID}
                elementId="sample-valid-element"
              />
            </div>
          </div>
        )}

        {/* State 2: Revoked Certificate */}
        {activeTab === 'revoked' && (
          <div className="space-y-4">
            <div className="bg-[#FEF3C7] border border-[#FDE68A] p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#92400E]">
              <div className="flex items-center gap-2 font-medium">
                <AlertTriangle size={18} className="text-amber-600 flex-shrink-0" />
                <span>
                  <strong>Revoked Credential:</strong> Shows prominent watermarked revocation notice. PDF downloads are automatically disabled.
                </span>
              </div>
              <Link
                to="/verify/CERT-2026-REVOKED"
                target="_blank"
                className="button button-quiet inline-flex items-center gap-1.5 text-xs py-1.5 px-3 self-start sm:self-auto"
              >
                <span>View Revocation Notice</span>
                <ExternalLink size={13} />
              </Link>
            </div>

            <div
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #DCE5F5',
                borderRadius: '16px',
                padding: '20px',
                boxShadow: '0 12px 36px rgba(16,42,76,.06)',
              }}
            >
              <Certificate
                data={SAMPLE_REVOKED}
                elementId="sample-revoked-element"
              />
            </div>
          </div>
        )}

        {/* State 3: Invalid / Counterfeit Certificate Example */}
        {activeTab === 'invalid' && (
          <div className="space-y-6 max-w-xl mx-auto py-4">
            <div className="bg-[#FFF1F2] border border-[#FECDD3] p-4 rounded-xl flex items-center justify-between gap-3 text-xs text-[#9F1239]">
              <div className="flex items-center gap-2 font-medium">
                <XCircle size={18} className="text-rose-600 flex-shrink-0" />
                <span>
                  <strong>Invalid Verification Result:</strong> This is what users see if a certificate ID does not exist, was forged, or was tampered with.
                </span>
              </div>
            </div>

            {/* Simulated Live Invalid Verification Result Card */}
            <div
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #FECDD3',
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: '0 12px 36px rgba(225,29,72,.08)',
              }}
            >
              <div
                style={{
                  backgroundColor: '#FFF1F2',
                  padding: '28px',
                  textAlign: 'center',
                  borderBottom: '1px solid #FECDD3',
                }}
              >
                <div
                  style={{
                    width: '60px',
                    height: '60px',
                    backgroundColor: '#FFE4E6',
                    color: '#E11D48',
                    borderRadius: '50%',
                    display: 'grid',
                    placeItems: 'center',
                    margin: '0 auto 14px',
                    boxShadow: '0 4px 12px rgba(225,29,72,0.15)',
                  }}
                >
                  <XCircle size={36} />
                </div>
                <h2 className="font-['Manrope'] text-2xl font-extrabold text-[#9F1239] tracking-tight">
                  Invalid Certificate. No record found.
                </h2>
                <p className="text-xs text-[#BE123C] font-semibold mt-1.5">
                  Target ID: <span className="font-mono bg-white px-2 py-0.5 rounded border border-rose-200">CERT-2026-INVALID-DEMO</span>
                </p>
              </div>

              <div className="p-6 text-xs text-[#465571] space-y-3">
                <p className="font-bold text-[#101B36]">Verification Security Warnings:</p>
                <ul className="list-disc list-inside space-y-1.5 text-slate-600 pl-1">
                  <li>No matching record exists in the official DocuVerity cryptographic ledger.</li>
                  <li>The QR code or ID parameter may have been altered or generated by an unauthorized party.</li>
                  <li>Do not trust or accept this certificate without written validation from DocuVerity.</li>
                </ul>

                <div className="pt-4 border-t border-[#DCE5F5] flex flex-col sm:flex-row items-center justify-between gap-3">
                  <span className="text-[11px] text-slate-500">
                    Live verification link:
                  </span>
                  <Link
                    to="/verify/CERT-2026-INVALID"
                    className="button button-quiet"
                    style={{ fontSize: '11px', padding: '6px 12px' }}
                  >
                    <span>Open Live /verify/CERT-2026-INVALID</span>
                    <ExternalLink size={12} />
                  </Link>
                </div>
              </div>

              <div className="bg-[#F8FAFC] px-6 py-3 border-t border-[#DCE5F5] text-center text-[11px] text-[#465571]">
                Official Verification Ledger • DocuVerity Security Shield
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
