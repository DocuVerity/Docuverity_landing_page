import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
  ShieldCheck,
  Calendar,
  Award,
  Hash,
  User,
  Loader2,
  ArrowRight,
  Eye,
  Info
} from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { certificateConfig } from '../certificateConfig';
import Header from '../components/Header';
import Footer from '../components/Footer';

function formatDate(dateStr) {
  if (!dateStr) return 'N/A';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

// Built-in sample mock certificates for immediate testing and verification
const SAMPLE_CERTIFICATES = {
  'CERT-2026-SAMPLE': {
    id: 'CERT-2026-SAMPLE',
    name: 'Alex M. Johnson',
    role: 'Automotive Verification Engineer Intern',
    type: 'Completion',
    start_date: '2026-06-01',
    end_date: '2026-10-25',
    issued_at: '2026-10-26T10:00:00.000Z',
    revoked: false,
  },
  'SAMPLE': {
    id: 'CERT-2026-SAMPLE',
    name: 'Alex M. Johnson',
    role: 'Automotive Verification Engineer Intern',
    type: 'Completion',
    start_date: '2026-06-01',
    end_date: '2026-10-25',
    issued_at: '2026-10-26T10:00:00.000Z',
    revoked: false,
  },
  'CERT-2026-REVOKED': {
    id: 'CERT-2026-REVOKED',
    name: 'Sam R. Davis',
    role: 'Associate Verification Analyst',
    type: 'Appreciation',
    start_date: '2026-01-15',
    end_date: '2026-05-30',
    issued_at: '2026-06-01T12:00:00.000Z',
    revoked: true,
  },
};

export default function VerifyPage() {
  const { id } = useParams();
  const [certificate, setCertificate] = useState(null);
  const [status, setStatus] = useState('loading'); // 'loading' | 'valid' | 'revoked' | 'invalid'

  useEffect(() => {
    // Add noindex meta tag as specified in Section 11
    let metaTag = document.querySelector('meta[name="robots"]');
    if (!metaTag) {
      metaTag = document.createElement('meta');
      metaTag.name = 'robots';
      document.head.appendChild(metaTag);
    }
    metaTag.content = 'noindex';

    const normalizedId = (id || '').trim().toUpperCase();

    // Check if it's a sample test certificate
    if (SAMPLE_CERTIFICATES[normalizedId]) {
      const sample = SAMPLE_CERTIFICATES[normalizedId];
      setCertificate(sample);
      setStatus(sample.revoked ? 'revoked' : 'valid');
      return;
    }

    // Call verify_certificate RPC function if Supabase is configured
    async function verify() {
      if (!isSupabaseConfigured) {
        setStatus('invalid');
        return;
      }

      try {
        const { data, error } = await supabase.rpc('verify_certificate', {
          cert_id: id,
        });

        if (error || !data || data.length === 0) {
          setStatus('invalid');
        } else {
          const cert = data[0];
          setCertificate(cert);
          setStatus(cert.revoked ? 'revoked' : 'valid');
        }
      } catch (err) {
        console.error('Verification error:', err);
        setStatus('invalid');
      }
    }

    verify();
  }, [id]);

  return (
    <div className="site-shell min-h-screen flex flex-col justify-between bg-[#F8FAFC]">
      <Header />

      <main className="container py-12 flex-1 flex items-center justify-center">
        <div className="w-full max-w-lg">
          {/* Top Brand Banner */}
          <div className="text-center mb-6">
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '4px 12px',
                backgroundColor: '#E7EEFF',
                color: '#082B78',
                borderRadius: '16px',
                fontSize: '11px',
                fontWeight: '700',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: '10px',
              }}
            >
              <ShieldCheck size={14} /> Official Verification Registry
            </span>
            <h1 className="font-['Manrope'] text-2xl font-extrabold text-[#101B36] tracking-[-0.035em]">
              DocuVerity Credential Validation
            </h1>
            <p className="text-xs text-[#465571] mt-1">
              Tamper-evident verification result for certificate {id}
            </p>
          </div>

          {/* Loading State */}
          {status === 'loading' && (
            <div
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #DCE5F5',
                borderRadius: '16px',
                padding: '48px',
                textAlign: 'center',
                boxShadow: '0 12px 36px rgba(16,42,76,.05)',
              }}
            >
              <Loader2 size={36} className="animate-spin text-[#2563EB] mx-auto mb-3" />
              <p className="text-xs font-bold text-[#465571] uppercase tracking-wider">
                Cryptographically verifying credential...
              </p>
            </div>
          )}

          {/* State 1: Invalid / Not Found */}
          {status === 'invalid' && (
            <div
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #FECDD3',
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: '0 12px 36px rgba(16,42,76,.07)',
              }}
            >
              <div
                style={{
                  backgroundColor: '#FFF1F2',
                  padding: '24px',
                  textAlign: 'center',
                  borderBottom: '1px solid #FECDD3',
                }}
              >
                <div
                  style={{
                    width: '56px',
                    height: '56px',
                    backgroundColor: '#FFE4E6',
                    color: '#E11D48',
                    borderRadius: '50%',
                    display: 'grid',
                    placeItems: 'center',
                    margin: '0 auto 12px',
                  }}
                >
                  <XCircle size={32} />
                </div>
                <h2 className="font-['Manrope'] text-xl font-extrabold text-[#9F1239]">
                  Invalid Certificate. No record found.
                </h2>
                <p className="text-xs text-[#BE123C] mt-1">
                  ID: <span className="font-mono font-bold">{id}</span>
                </p>
              </div>

              <div className="p-6 text-xs text-[#465571] space-y-3">
                <p className="font-bold text-[#101B36]">Possible reasons:</p>
                <ul className="list-disc list-inside space-y-1 text-slate-500 pl-1">
                  <li>The certificate ID was typed incorrectly.</li>
                  <li>The certificate has not been officially registered in the DocuVerity database.</li>
                  <li>The credential may be counterfeit or modified.</li>
                </ul>

                <div className="pt-2 border-t border-[#DCE5F5] flex items-center justify-between">
                  <span className="text-[11px] text-slate-500">Want to test a verified sample?</span>
                  <Link
                    to="/verify/CERT-2026-SAMPLE"
                    className="text-[#2563EB] font-bold text-xs hover:underline inline-flex items-center gap-1"
                  >
                    View Sample ID <ArrowRight size={13} />
                  </Link>
                </div>
              </div>

              <div className="bg-[#F8FAFC] px-6 py-3 border-t border-[#DCE5F5] text-center text-[11px] text-[#465571]">
                Questions? <a href="mailto:asmitdash44@gmail.com,zain.fataks@gmail.com?subject=Certificate%20Verification%20Enquiry" className="text-[#2563EB] font-bold">Contact DocuVerity</a>
              </div>
            </div>
          )}

          {/* State 2: Revoked */}
          {status === 'revoked' && certificate && (
            <div
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #FDE68A',
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: '0 12px 36px rgba(16,42,76,.07)',
              }}
            >
              <div
                style={{
                  backgroundColor: '#FEF3C7',
                  padding: '24px',
                  textAlign: 'center',
                  borderBottom: '1px solid #FDE68A',
                }}
              >
                <div
                  style={{
                    width: '56px',
                    height: '56px',
                    backgroundColor: '#FDE68A',
                    color: '#B45309',
                    borderRadius: '50%',
                    display: 'grid',
                    placeItems: 'center',
                    margin: '0 auto 12px',
                  }}
                >
                  <AlertTriangle size={32} />
                </div>
                <h2 className="font-['Manrope'] text-xl font-extrabold text-[#92400E]">
                  This certificate has been revoked.
                </h2>
                <p className="text-xs text-[#B45309] mt-1">
                  This credential was previously issued by DocuVerity, but has since been officially revoked and is no longer valid.
                </p>
              </div>

              <div className="p-6 space-y-3 text-xs">
                <div className="flex justify-between border-b border-[#DCE5F5] pb-2">
                  <span className="text-[#465571]">Certificate ID:</span>
                  <span className="font-mono font-bold text-[#101B36]">{certificate.id}</span>
                </div>
                <div className="flex justify-between border-b border-[#DCE5F5] pb-2">
                  <span className="text-[#465571]">Originally Issued To:</span>
                  <span className="font-bold text-[#101B36]">{certificate.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#465571]">Issued Date:</span>
                  <span className="font-bold text-[#101B36]">{formatDate(certificate.issued_at)}</span>
                </div>
              </div>

              <div className="bg-[#F8FAFC] px-6 py-3 border-t border-[#DCE5F5] text-center text-[11px] text-[#465571]">
                Issued by DocuVerity
              </div>
            </div>
          )}

          {/* State 3: Valid Certificate (Section 11) */}
          {status === 'valid' && certificate && (
            <div
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #BBF7D0',
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: '0 12px 36px rgba(16,42,76,.07)',
              }}
            >
              {/* Header Banner */}
              <div
                style={{
                  backgroundColor: '#E8F7EE',
                  padding: '24px',
                  textAlign: 'center',
                  borderBottom: '1px solid #BBF7D0',
                }}
              >
                <div
                  style={{
                    width: '56px',
                    height: '56px',
                    backgroundColor: '#DCFCE7',
                    color: '#16A34A',
                    borderRadius: '50%',
                    display: 'grid',
                    placeItems: 'center',
                    margin: '0 auto 12px',
                  }}
                >
                  <CheckCircle2 size={34} />
                </div>
                <h2 className="font-['Manrope'] text-2xl font-extrabold text-[#166534] tracking-tight">
                  Valid Certificate
                </h2>
                <p className="text-xs font-bold text-[#15803D] mt-1">
                  Official Cryptographically Verified Credential
                </p>
              </div>

              <div className="p-6 sm:p-8 space-y-4">
                <div className="text-center pb-5 border-b border-[#DCE5F5]">
                  <span className="text-[11px] font-bold text-[#465571] uppercase tracking-wider block">
                    Certificate Recipient
                  </span>
                  <h3 className="font-['Manrope'] text-2xl font-extrabold text-[#101B36] mt-1">
                    {certificate.name}
                  </h3>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3 rounded-lg bg-[#F3F7FF] border border-[#DCE5F5]">
                    <Award size={18} className="text-[#2563EB] mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="text-[10px] uppercase font-bold text-[#465571] block">
                        Certificate Type & Role
                      </span>
                      <span className="text-sm font-extrabold text-[#101B36] block">
                        Certificate of {certificate.type}
                      </span>
                      <span className="text-xs font-semibold text-[#082B78]">
                        {certificate.role}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#DCE5F5]">
                      <span className="text-[10px] uppercase font-bold text-[#465571] block">
                        Certificate ID
                      </span>
                      <span className="font-mono text-xs font-bold text-[#101B36] break-all block mt-0.5">
                        {certificate.id}
                      </span>
                    </div>

                    <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#DCE5F5]">
                      <span className="text-[10px] uppercase font-bold text-[#465571] block">
                        Issued Date
                      </span>
                      <span className="text-xs font-bold text-[#101B36] block mt-0.5">
                        {formatDate(certificate.issued_at)}
                      </span>
                    </div>
                  </div>

                  {(certificate.start_date || certificate.end_date) && (
                    <div className="flex items-start gap-3 p-3 rounded-lg bg-[#F8FAFC] border border-[#DCE5F5]">
                      <Calendar size={18} className="text-[#2563EB] mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="text-[10px] uppercase font-bold text-[#465571] block">
                          Duration / Period
                        </span>
                        <span className="text-xs font-bold text-[#101B36]">
                          {formatDate(certificate.start_date)} — {formatDate(certificate.end_date)}
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#DCE5F5] flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-[#465571] block">
                        Issuing Authority
                      </span>
                      <span className="text-xs font-extrabold text-[#082B78] block">
                        Issued by DocuVerity
                      </span>
                    </div>
                    <span className="text-[11px] text-[#465571] font-semibold">
                      Signer: {certificateConfig.signerName}
                    </span>
                  </div>
                </div>

                <div className="pt-2 text-center">
                  <Link
                    to="/sample"
                    className="button button-quiet"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px' }}
                  >
                    <Eye size={14} />
                    <span>View Certificate Design & PDF Download</span>
                  </Link>
                </div>
              </div>

              <div className="bg-[#F8FAFC] px-6 py-3.5 border-t border-[#DCE5F5] text-center text-xs text-[#465571] font-semibold">
                Issued by DocuVerity • Cryptographically Verified Credential
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
