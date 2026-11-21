import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, LogOut, X, Download, FileText } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../auth/AuthProvider';
import { Container } from '../components/layout/Container';
import { CertificateCard, CertificateData } from '../components/certificates/CertificateCard';
import { Certificate } from '../components/certificates/Certificate';
import { Skeleton } from '../components/ui/Skeleton';
import { Button } from '../components/ui/Button';
import { downloadCertificatePdf } from '../lib/pdf';
import { BrandLogo } from '../components/ui/BrandLogo';

export const MyCertificates: React.FC = () => {
  const { user, profile, signOut } = useAuth();
  const navigate = useNavigate();
  const [certificates, setCertificates] = useState<CertificateData[]>([]);
  const [loading, setLoading] = useState(true);
  const [activePreview, setActivePreview] = useState<CertificateData | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;

    const fetchCertificates = async () => {
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from('certificates')
          .select('*')
          .eq('user_id', user.id)
          .order('issued_at', { ascending: false });

        if (error) throw error;
        setCertificates((data as CertificateData[]) || []);
      } catch (err) {
        console.error('Failed to load member certificates', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCertificates();
  }, [user]);

  const handleDownload = async (cert: CertificateData) => {
    if (cert.revoked) return;
    setDownloadingId(cert.id);
    try {
      const sanitizedName = cert.name.replace(/[^a-zA-Z0-9_-]/g, '_');
      await downloadCertificatePdf(`certificate-${cert.id}`, `${sanitizedName}-${cert.id}.pdf`);
    } catch (err) {
      console.error('Failed to download PDF', err);
    } finally {
      setDownloadingId(null);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-soft/60 flex flex-col justify-between">
      {/* App Header */}
      <header className="bg-white/90 backdrop-blur-md border-b border-line sticky top-0 z-40 shadow-xs">
        <div className="h-[2px] w-full bg-gradient-to-r from-navy-900 via-royal-500 to-royal-400" />
        <Container className="h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3" aria-label="DocuVerity home">
            <BrandLogo height={34} />
            <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full bg-royal-50 text-royal-600 border border-royal-200 text-[10px] font-extrabold uppercase tracking-wider">
              Member Portal
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <span className="text-xs text-muted font-medium hidden sm:inline">
              {profile?.full_name || user?.email}
            </span>
            <Button variant="quiet" size="sm" onClick={handleSignOut}>
              <LogOut size={15} /> Sign Out
            </Button>
          </div>
        </Container>
      </header>

      {/* Main Content */}
      <main className="py-8 sm:py-12 flex-1">
        <Container>
          <div className="mb-8">
            <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
              My Certificates
            </h1>
            <p className="text-xs sm:text-sm text-muted mt-1">
              View and download your official DocuVerity verification certificates.
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-[12px] border border-line space-y-4">
                <Skeleton height="20px" width="40%" />
                <Skeleton height="28px" width="70%" />
                <Skeleton height="16px" width="50%" />
                <div className="flex gap-2 pt-4">
                  <Skeleton height="36px" width="50%" />
                  <Skeleton height="36px" width="50%" />
                </div>
              </div>
              <div className="bg-white p-6 rounded-[12px] border border-line space-y-4">
                <Skeleton height="20px" width="40%" />
                <Skeleton height="28px" width="70%" />
                <Skeleton height="16px" width="50%" />
                <div className="flex gap-2 pt-4">
                  <Skeleton height="36px" width="50%" />
                  <Skeleton height="36px" width="50%" />
                </div>
              </div>
            </div>
          ) : certificates.length === 0 ? (
            <div className="bg-white border border-line rounded-[16px] p-12 text-center max-w-md mx-auto shadow-card">
              <FileText size={40} className="mx-auto text-line mb-3" />
              <h3 className="font-heading font-extrabold text-lg text-ink">
                No certificates issued yet.
              </h3>
              <p className="text-xs text-muted mt-1 leading-relaxed">
                When an administrator issues your certificate, it will appear here for you to view and download.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {certificates.map((cert) => (
                <React.Fragment key={cert.id}>
                  <CertificateCard
                    certificate={cert}
                    onView={setActivePreview}
                    onDownload={handleDownload}
                    downloading={downloadingId === cert.id}
                  />

                  {/* Hidden off-screen full-size rendering for capture */}
                  <div
                    style={{ position: 'fixed', left: '-9999px', top: '0', pointerEvents: 'none' }}
                    aria-hidden="true"
                  >
                    <Certificate
                      id={cert.id}
                      name={cert.name}
                      role={cert.role}
                      type={cert.type}
                      startDate={cert.start_date}
                      endDate={cert.end_date}
                      signerName={cert.issuer_name}
                      signerTitle={cert.issuer_title}
                      staticCapture={true}
                    />
                  </div>
                </React.Fragment>
              ))}
            </div>
          )}
        </Container>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-xs text-muted border-t border-line bg-white">
        © {new Date().getFullYear()} DocuVerity. All rights reserved.
      </footer>

      {/* Modal Preview */}
      {activePreview && (
        <div className="fixed inset-0 z-50 bg-brand-deep/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-[16px] border border-line shadow-2xl w-full max-w-4xl p-5 sm:p-6 overflow-hidden">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-line">
              <div>
                <h3 className="font-heading font-extrabold text-lg text-ink">
                  Certificate Preview
                </h3>
                <span className="font-mono text-xs text-muted font-bold">
                  {activePreview.id}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {!activePreview.revoked && (
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => handleDownload(activePreview)}
                    disabled={downloadingId === activePreview.id}
                  >
                    <Download size={15} /> Download PDF
                  </Button>
                )}
                <button
                  type="button"
                  onClick={() => setActivePreview(null)}
                  className="p-2 rounded-[8px] border border-line hover:bg-soft text-muted hover:text-ink"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="overflow-x-auto flex justify-center py-2">
              <Certificate
                id={activePreview.id}
                elementId={`preview-cert-${activePreview.id}`}
                name={activePreview.name}
                role={activePreview.role}
                type={activePreview.type}
                startDate={activePreview.start_date}
                endDate={activePreview.end_date}
                signerName={activePreview.issuer_name}
                signerTitle={activePreview.issuer_title}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default MyCertificates;
