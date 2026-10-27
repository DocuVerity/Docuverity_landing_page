import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { ChevronLeft, ShieldCheck, AlertTriangle, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../lib/auth';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Certificate from '../components/Certificate';
import CertificateDownloadButton from '../components/CertificateDownloadButton';
import { downloadCertificatePDF } from '../lib/pdf';

export default function MemberCertificateViewPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const shouldAutoDownload = searchParams.get('download') === 'true';

  const { user } = useAuth();
  const [certificate, setCertificate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (user && id) {
      // Must match BOTH id and user_id = auth.uid()
      supabase
        .from('certificates')
        .select('*')
        .eq('id', id)
        .eq('user_id', user.id)
        .maybeSingle()
        .then(({ data, error: queryError }) => {
          if (queryError || !data) {
            setError('Certificate not found or you are not authorized to view it.');
          } else {
            setCertificate(data);
          }
          setLoading(false);
        });
    }
  }, [user, id]);

  // Handle auto-download if requested via query param
  useEffect(() => {
    if (certificate && !certificate.revoked && shouldAutoDownload) {
      const timer = setTimeout(async () => {
        try {
          const sanitizedName = certificate.name.replace(/[^a-zA-Z0-9_-]/g, '_');
          await downloadCertificatePDF('member-cert-element', `${sanitizedName}-${certificate.id}.pdf`);
        } catch (err) {
          console.error('Auto download error', err);
        }
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [certificate, shouldAutoDownload]);

  return (
    <div className="site-shell min-h-screen flex flex-col justify-between bg-[#F8FAFC]">
      <Header />

      <main className="container py-8 flex-1">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <Link
              to="/my-certificates"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#465571] hover:text-[#101B36] transition-colors mb-1.5"
            >
              <ChevronLeft size={16} />
              <span>Back to My Certificates</span>
            </Link>

            {certificate && (
              <div className="flex items-center gap-3">
                <h1 className="font-['Manrope'] text-2xl font-extrabold text-[#101B36]">
                  {certificate.name}
                </h1>
                <span className="font-mono text-xs font-bold bg-[#E7EEFF] text-[#082B78] px-2.5 py-1 rounded">
                  {certificate.id}
                </span>
                {certificate.revoked ? (
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '3px 9px',
                      backgroundColor: '#FEF3C7',
                      color: '#92400E',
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
                      borderRadius: '12px',
                      fontSize: '11px',
                      fontWeight: '700',
                    }}
                  >
                    <ShieldCheck size={12} /> Valid Credential
                  </span>
                )}
              </div>
            )}
          </div>

          {certificate && (
            <CertificateDownloadButton
              elementId="member-cert-element"
              certificateId={certificate.id}
              recipientName={certificate.name}
              isRevoked={certificate.revoked}
            />
          )}
        </div>

        {loading ? (
          <div className="py-24 text-center flex flex-col items-center justify-center gap-3">
            <Loader2 size={32} className="animate-spin text-[#2563EB]" />
            <span className="text-xs text-[#465571] uppercase font-bold tracking-wider">
              Loading credential preview...
            </span>
          </div>
        ) : error ? (
          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #DCE5F5',
              borderRadius: '16px',
              padding: '48px',
              textAlign: 'center',
              maxWidth: '480px',
              margin: '40px auto',
            }}
          >
            <AlertTriangle size={36} className="mx-auto text-amber-600 mb-3" />
            <h3 className="font-['Manrope'] text-lg font-bold text-[#101B36]">
              Access Denied or Not Found
            </h3>
            <p className="text-xs text-[#465571] mt-1.5 leading-relaxed">
              {error}
            </p>
            <div className="mt-5">
              <Link to="/my-certificates" className="button button-primary" style={{ display: 'inline-flex' }}>
                Back to My Certificates
              </Link>
            </div>
          </div>
        ) : (
          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #DCE5F5',
              borderRadius: '16px',
              padding: '24px',
              boxShadow: '0 12px 36px rgba(16,42,76,.07)',
            }}
          >
            <Certificate
              data={certificate}
              elementId="member-cert-element"
            />
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

