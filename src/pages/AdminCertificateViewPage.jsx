import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, ShieldCheck, AlertTriangle, RefreshCw, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Certificate from '../components/Certificate';
import CertificateDownloadButton from '../components/CertificateDownloadButton';

export default function AdminCertificateViewPage() {
  const { id } = useParams();
  const [certificate, setCertificate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toggling, setToggling] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    supabase
      .from('certificates')
      .select('*')
      .eq('id', id)
      .maybeSingle()
      .then(({ data, error: queryError }) => {
        if (queryError || !data) {
          setError('Certificate not found.');
        } else {
          setCertificate(data);
        }
        setLoading(false);
      });
  }, [id]);

  const handleToggleRevoke = async () => {
    if (!certificate) return;
    const action = certificate.revoked ? 'un-revoke' : 'revoke';
    const confirmMsg = certificate.revoked
      ? `Re-activate certificate ${certificate.id}? It will be marked as valid on public verification.`
      : `Are you sure you want to REVOKE certificate ${certificate.id} issued to ${certificate.name}? Public verification will flag it as revoked.`;

    if (!window.confirm(confirmMsg)) return;

    setToggling(true);
    try {
      const { data, error: updateError } = await supabase
        .from('certificates')
        .update({ revoked: !certificate.revoked })
        .eq('id', certificate.id)
        .select()
        .single();

      if (updateError) throw updateError;
      setCertificate(data);
    } catch (err) {
      alert('Error: ' + err.message);
    } finally {
      setToggling(false);
    }
  };

  return (
    <div className="site-shell min-h-screen flex flex-col justify-between bg-[#F8FAFC]">
      <Header />

      <main className="container py-8 flex-1">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#465571] hover:text-[#101B36] transition-colors mb-1.5"
            >
              <ChevronLeft size={16} />
              <span>Back to Certificate Registry</span>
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
                    <ShieldCheck size={12} /> Valid
                  </span>
                )}
              </div>
            )}
          </div>

          {certificate && (
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={handleToggleRevoke}
                disabled={toggling}
                style={{
                  padding: '7px 12px',
                  fontSize: '12px',
                  fontWeight: '700',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  backgroundColor: certificate.revoked ? '#E8F7EE' : '#FFF1F2',
                  color: certificate.revoked ? '#166534' : '#BE123C',
                  border: certificate.revoked ? '1px solid #BBF7D0' : '1px solid #FECDD3',
                }}
              >
                {toggling ? 'Updating...' : certificate.revoked ? 'Un-revoke Certificate' : 'Revoke Certificate'}
              </button>

              <CertificateDownloadButton
                elementId="admin-cert-element"
                certificateId={certificate.id}
                recipientName={certificate.name}
                isRevoked={certificate.revoked}
              />
            </div>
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
            <h3 className="font-['Manrope'] text-lg font-bold text-[#101B36]">Certificate Not Found</h3>
            <p className="text-xs text-[#465571] mt-1.5">{error}</p>
            <div className="mt-5">
              <Link to="/admin" className="button button-primary" style={{ display: 'inline-flex' }}>
                Back to Registry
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
              elementId="admin-cert-element"
            />
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

