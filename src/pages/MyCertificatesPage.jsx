import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  Calendar,
  Eye,
  Download,
  AlertTriangle,
  CheckCircle2,
  FileQuestion,
  ShieldCheck,
  Loader2,
  ExternalLink
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../lib/auth';
import { downloadCertificatePDF } from '../lib/pdf';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function MyCertificatesPage() {
  const { user, profile } = useAuth();
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [downloadingId, setDownloadingId] = useState(null);

  useEffect(() => {
    if (user) {
      // Supabase RLS also restricts to user_id = auth.uid()
      supabase
        .from('certificates')
        .select('*')
        .eq('user_id', user.id)
        .order('issued_at', { ascending: false })
        .then(({ data, error }) => {
          if (!error && data) {
            setCertificates(data);
          }
          setLoading(false);
        });
    }
  }, [user]);

  const handleDownload = async (cert) => {
    if (cert.revoked) return;
    try {
      setDownloadingId(cert.id);
      // Wait for fonts
      if (document.fonts) await document.fonts.ready;
      // We can open the certificate view or download directly from offscreen
      window.location.href = `/my-certificates/${cert.id}?download=true`;
    } catch (err) {
      console.error('Download failed', err);
    } finally {
      setDownloadingId(null);
    }
  };

  return (
    <div className="site-shell min-h-screen flex flex-col justify-between bg-[#F8FAFC]">
      <Header />

      <main className="container py-12 flex-1">
        {/* Welcome Greeting Banner */}
        <div
          style={{
            backgroundColor: 'var(--forest-deep)',
            color: '#FFFFFF',
            borderRadius: '16px',
            padding: '36px',
            marginBottom: '36px',
            boxShadow: '0 12px 36px rgba(6,24,71,.15)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            className="absolute right-0 top-0 bottom-0 opacity-10 flex items-center pr-12 pointer-events-none"
          >
            <ShieldCheck size={180} />
          </div>

          <div className="relative z-10 max-w-2xl">
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '4px 12px',
                backgroundColor: 'rgba(37,99,235,0.25)',
                color: '#93C5FD',
                borderRadius: '20px',
                fontSize: '11px',
                fontWeight: '700',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                marginBottom: '14px',
              }}
            >
              <ShieldCheck size={14} /> Official Member Credential Registry
            </span>
            <h1 className="font-['Manrope'] text-3xl sm:text-4xl font-extrabold tracking-[-0.035em]">
              Welcome back, {profile?.full_name || 'Member'}!
            </h1>
            <p className="text-sm text-blue-100/80 mt-2 leading-relaxed">
              Below are your verified credentials issued by DocuVerity. You can view your certificate or export an official A4 landscape PDF anytime.
            </p>
          </div>
        </div>

        {/* Content Section */}
        {loading ? (
          <div className="py-20 text-center flex flex-col items-center justify-center gap-3">
            <Loader2 size={32} className="animate-spin text-[#2563EB]" />
            <span className="text-xs text-[#465571] uppercase font-bold tracking-wider">
              Loading your certificates...
            </span>
          </div>
        ) : certificates.length === 0 ? (
          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #DCE5F5',
              borderRadius: '16px',
              padding: '48px',
              textAlign: 'center',
              maxWidth: '480px',
              margin: '0 auto',
            }}
          >
            <div
              style={{
                width: '56px',
                height: '56px',
                backgroundColor: '#F3F7FF',
                color: '#465571',
                borderRadius: '50%',
                display: 'grid',
                placeItems: 'center',
                margin: '0 auto 16px',
              }}
            >
              <FileQuestion size={28} />
            </div>
            <h3 className="font-['Manrope'] text-lg font-bold text-[#101B36]">
              No certificates issued yet.
            </h3>
            <p className="text-xs text-[#465571] mt-1.5 leading-relaxed">
              When an administrator issues your completion or appreciation credential, it will appear here for verification and download.
            </p>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-['Manrope'] text-xl font-extrabold text-[#101B36]">
                Issued Certificates ({certificates.length})
              </h2>
              <span className="text-xs text-[#465571]">
                Cryptographically authenticated credentials
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {certificates.map((cert, index) => {
                const issuedFormatted = new Date(cert.issued_at).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                });

                return (
                  <article
                    className="capability-card"
                    key={cert.id}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      backgroundColor: '#FFFFFF',
                    }}
                  >
                    <div>
                      {/* Top status */}
                      <div className="flex items-center justify-between mb-4">
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            padding: '4px 10px',
                            backgroundColor: '#F3F7FF',
                            color: '#082B78',
                            border: '1px solid #DCE5F5',
                            borderRadius: '16px',
                            fontSize: '11px',
                            fontWeight: '700',
                          }}
                        >
                          <Award size={13} className="text-[#2563EB]" />
                          Certificate of {cert.type}
                        </span>

                        {cert.revoked ? (
                          <span
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px',
                              padding: '3px 9px',
                              backgroundColor: '#FEF3C7',
                              color: '#92400E',
                              border: '1px solid #FDE68A',
                              borderRadius: '12px',
                              fontSize: '11px',
                              fontWeight: '700',
                            }}
                          >
                            <AlertTriangle size={12} /> Revoked
                          </span>
                        ) : (
                          <span
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px',
                              padding: '3px 9px',
                              backgroundColor: '#E8F7EE',
                              color: '#166534',
                              border: '1px solid #BBF7D0',
                              borderRadius: '12px',
                              fontSize: '11px',
                              fontWeight: '700',
                            }}
                          >
                            <CheckCircle2 size={12} /> Valid
                          </span>
                        )}
                      </div>

                      <h3 className="font-['Manrope'] text-xl font-bold text-[#101B36] mb-1">
                        {cert.role}
                      </h3>
                      <p className="font-mono text-xs text-[#465571] font-semibold">
                        ID: {cert.id}
                      </p>

                      <div className="flex items-center gap-2 text-xs text-[#465571] mt-4 pt-4 border-t border-[#DCE5F5]">
                        <Calendar size={14} />
                        <span>Issued on {issuedFormatted}</span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-6 pt-4 border-t border-[#DCE5F5] flex items-center justify-between gap-3">
                      <Link
                        to={`/my-certificates/${cert.id}`}
                        className="button button-primary"
                        style={{
                          flex: 1,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '6px',
                          fontSize: '13px',
                        }}
                      >
                        <Eye size={15} />
                        <span>View</span>
                      </Link>

                      {cert.revoked ? (
                        <button
                          disabled
                          className="button button-quiet"
                          style={{
                            flex: 1,
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '6px',
                            fontSize: '13px',
                            opacity: 0.5,
                            cursor: 'not-allowed',
                          }}
                          title="Revoked certificate cannot be downloaded"
                        >
                          <Download size={15} />
                          <span>Download PDF</span>
                        </button>
                      ) : (
                        <Link
                          to={`/my-certificates/${cert.id}?download=true`}
                          className="button button-quiet"
                          style={{
                            flex: 1,
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '6px',
                            fontSize: '13px',
                          }}
                        >
                          <Download size={15} />
                          <span>Download PDF</span>
                        </Link>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

