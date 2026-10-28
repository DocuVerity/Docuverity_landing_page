import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShieldCheck, Check, AlertTriangle, X, ArrowLeft } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Container } from '../components/layout/Container';
import { Skeleton } from '../components/ui/Skeleton';

interface VerifiedCertificate {
  name: string;
  role: string;
  type: string;
  start_date?: string;
  end_date?: string;
  issued_at: string;
  revoked: boolean;
  issuer_name?: string;
  issuer_title?: string;
}

export const Verify: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [loading, setLoading] = useState(true);
  const [certificate, setCertificate] = useState<VerifiedCertificate | null>(null);
  const [status, setStatus] = useState<'valid' | 'revoked' | 'not_found'>('not_found');

  useEffect(() => {
    // Add noindex meta tag dynamically as required by Section 8.4
    let metaTag = document.querySelector('meta[name="robots"]');
    if (!metaTag) {
      metaTag = document.createElement('meta');
      metaTag.setAttribute('name', 'robots');
      document.head.appendChild(metaTag);
    }
    metaTag.setAttribute('content', 'noindex');

    return () => {
      metaTag?.setAttribute('content', 'index, follow');
    };
  }, []);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      setStatus('not_found');
      return;
    }

    const verify = async () => {
      setLoading(true);

      // Try RPC first (Section 9.3)
      try {
        const { data: rpcData, error: rpcError } = await supabase.rpc('verify_certificate', {
          cert_id: id.trim(),
        });

        if (!rpcError && rpcData && rpcData.length > 0) {
          const cert = rpcData[0] as VerifiedCertificate;
          setCertificate(cert);
          setStatus(cert.revoked ? 'revoked' : 'valid');
          setLoading(false);
          return;
        }
      } catch {
        // Fallback to direct select
      }

      // Direct select fallback
      try {
        const { data, error } = await supabase
          .from('certificates')
          .select('*')
          .eq('id', id.trim())
          .maybeSingle();

        if (error || !data) {
          setStatus('not_found');
          setCertificate(null);
        } else {
          setCertificate(data as VerifiedCertificate);
          setStatus(data.revoked ? 'revoked' : 'valid');
        }
      } catch {
        setStatus('not_found');
        setCertificate(null);
      } finally {
        setLoading(false);
      }
    };

    verify();
  }, [id]);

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
    certificate?.start_date && certificate?.end_date
      ? `${formatDate(certificate.start_date)} – ${formatDate(certificate.end_date)}`
      : certificate?.start_date
      ? `From ${formatDate(certificate.start_date)}`
      : 'N/A';

  return (
    <div className="min-h-screen bg-[#F8FAFD] flex flex-col justify-between">
      {/* Dark DocuVerity Header */}
      <header className="bg-brand-deep text-white py-4 border-b border-white/10">
        <Container className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5" aria-label="DocuVerity home">
            <span className="w-9 h-9 bg-brand text-white rounded-[8px] grid place-items-center border border-white/20">
              <ShieldCheck size={20} strokeWidth={2} />
            </span>
            <span className="flex flex-col">
              <strong className="font-heading font-extrabold text-base text-white tracking-tight leading-none">
                DocuVerity
              </strong>
              <small className="text-[10px] text-blue-200/60 font-semibold uppercase tracking-wider">
                Automotive Verification Platform
              </small>
            </span>
          </Link>

          <Link
            to="/"
            className="text-xs font-bold text-blue-200 hover:text-white transition-colors inline-flex items-center gap-1.5"
          >
            <ArrowLeft size={14} /> Back
          </Link>
        </Container>
      </header>

      {/* Main Single Card */}
      <main className="py-12 sm:py-20 px-4 flex flex-col items-center justify-center flex-1">
        <div className="w-full max-w-[460px]">
          {loading ? (
            /* Skeleton Loading State */
            <div className="bg-white border border-line rounded-[16px] shadow-card p-8 space-y-6">
              <div className="flex flex-col items-center space-y-3">
                <Skeleton variant="circular" width="64px" height="64px" />
                <Skeleton height="24px" width="180px" />
                <Skeleton height="14px" width="120px" />
              </div>
              <div className="space-y-3 pt-4 border-t border-line">
                <Skeleton height="20px" width="100%" />
                <Skeleton height="20px" width="100%" />
                <Skeleton height="20px" width="100%" />
                <Skeleton height="20px" width="100%" />
              </div>
            </div>
          ) : (
            <div className="bg-white border border-line rounded-[16px] shadow-card p-6 sm:p-8 animate-fade-in-up">
              {/* Status Circle & Title */}
              <div className="text-center pb-6 border-b border-line">
                {status === 'valid' && (
                  <>
                    <div className="w-16 h-16 rounded-full bg-success-pale text-[#166534] border-2 border-[#BBF7D0] mx-auto grid place-items-center mb-3.5 shadow-sm">
                      <Check size={32} strokeWidth={2.8} />
                    </div>
                    <h1 className="font-heading text-2xl font-extrabold text-ink tracking-tight m-0">
                      Valid Certificate
                    </h1>
                  </>
                )}

                {status === 'revoked' && (
                  <>
                    <div className="w-16 h-16 rounded-full bg-warning-pale text-warning border-2 border-[#FDE68A] mx-auto grid place-items-center mb-3.5 shadow-sm">
                      <AlertTriangle size={30} strokeWidth={2.5} />
                    </div>
                    <h1 className="font-heading text-2xl font-extrabold text-ink tracking-tight m-0">
                      Certificate Revoked
                    </h1>
                    <p className="text-xs text-warning font-semibold mt-1">
                      This certificate is no longer valid.
                    </p>
                  </>
                )}

                {status === 'not_found' && (
                  <>
                    <div className="w-16 h-16 rounded-full bg-danger-pale text-danger border-2 border-[#FECDD3] mx-auto grid place-items-center mb-3.5 shadow-sm">
                      <X size={32} strokeWidth={2.8} />
                    </div>
                    <h1 className="font-heading text-2xl font-extrabold text-ink tracking-tight m-0">
                      Certificate Not Found
                    </h1>
                    <p className="text-xs text-muted mt-1">
                      No record matches this certificate.
                    </p>
                  </>
                )}
              </div>

              {/* Rows only if valid or revoked */}
              {status !== 'not_found' && certificate && (
                <div className="pt-6 divide-y divide-line/60 text-xs sm:text-[13px]">
                  <div className="py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <span className="text-muted font-semibold">Name</span>
                    <strong className="text-ink font-bold font-heading sm:text-right">
                      {certificate.name}
                    </strong>
                  </div>

                  <div className="py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <span className="text-muted font-semibold">Role</span>
                    <span className="text-ink font-medium sm:text-right">
                      {certificate.role}
                    </span>
                  </div>

                  <div className="py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <span className="text-muted font-semibold">Type</span>
                    <span className="text-ink font-medium sm:text-right">
                      Certificate of {certificate.type}
                    </span>
                  </div>

                  <div className="py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <span className="text-muted font-semibold">Period</span>
                    <span className="text-ink font-medium sm:text-right">
                      {periodText}
                    </span>
                  </div>

                  <div className="py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <span className="text-muted font-semibold">Issued</span>
                    <span className="text-ink font-medium sm:text-right">
                      {formatDate(certificate.issued_at)}
                    </span>
                  </div>

                  {certificate.issuer_name && (
                    <div className="py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                      <span className="text-muted font-semibold">Issued By</span>
                      <span className="text-ink font-medium sm:text-right">
                        {certificate.issuer_name} {certificate.issuer_title ? `(${certificate.issuer_title})` : ''}
                      </span>
                    </div>
                  )}

                  <div className="py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <span className="text-muted font-semibold">Certificate ID</span>
                    <span className="font-mono text-xs font-bold text-ink sm:text-right">
                      {id}
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Single link below card */}
          <div className="text-center mt-6">
            <Link
              to="/"
              className="text-xs font-bold text-muted hover:text-ink transition-colors"
            >
              Go to docuverity.me
            </Link>
          </div>
        </div>
      </main>

      {/* Clean Footer */}
      <footer className="py-6 text-center text-xs text-muted border-t border-line bg-white">
        © {new Date().getFullYear()} DocuVerity
      </footer>
    </div>
  );
};
export default Verify;
