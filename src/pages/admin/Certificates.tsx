import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  PlusCircle,
  Search,
  LogOut,
  X,
  Download,
  AlertCircle,
  KeyRound,
  Award,
  Users,
} from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../auth/AuthProvider';
import { Container } from '../../components/layout/Container';
import { Button } from '../../components/ui/Button';
import { Skeleton } from '../../components/ui/Skeleton';
import { CertificateTable, AdminCertificateRow } from '../../components/certificates/CertificateTable';
import { CertificateForm, IssueCertificatePayload } from '../../components/certificates/CertificateForm';
import { Certificate } from '../../components/certificates/Certificate';
import { generateCertificateId } from '../../lib/certificateId';
import { downloadCertificatePdf } from '../../lib/pdf';
import { TeamMember } from '../../types/team';
import { fetchTeamMembers, saveTeamMember, deleteTeamMember } from '../../lib/teamService';
import { TeamDirectory } from '../../components/team/TeamDirectory';
import { TeamMemberFormModal } from '../../components/team/TeamMemberFormModal';
import { TeamMemberDetailModal } from '../../components/team/TeamMemberDetailModal';
import { AdminControlsOverview } from '../../components/team/AdminControlsOverview';
import { BrandLogo } from '../../components/ui/BrandLogo';

export const AdminCertificates: React.FC = () => {
  const { user, profile, signOut } = useAuth();
  const navigate = useNavigate();

  // Active top-level tab
  const [activeTab, setActiveTab] = useState<'certificates' | 'team' | 'controls'>('certificates');

  // Certificate state
  const [certificates, setCertificates] = useState<AdminCertificateRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'valid' | 'revoked'>('all');

  // Modals & actions
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [activePreview, setActivePreview] = useState<AdminCertificateRow | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  // Temporary password notice after issuing new account
  const [tempPasswordNotice, setTempPasswordNotice] = useState<{
    email: string;
    tempPass: string;
  } | null>(null);

  // Team & Interns state
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [isMemberFormOpen, setIsMemberFormOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null);
  const [activeDetailMember, setActiveDetailMember] = useState<TeamMember | null>(null);

  // Prefill recipient when issuing certificate from team roster
  const [certPrefill, setCertPrefill] = useState<{
    name?: string;
    email?: string;
    role?: string;
    startDate?: string;
    endDate?: string;
  }>({});

  const loadTeam = async (certsList: AdminCertificateRow[]) => {
    try {
      const members = await fetchTeamMembers(certsList);
      setTeamMembers(members);
    } catch (err) {
      console.error('Failed to load team roster', err);
    }
  };

  const fetchCertificates = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('certificates')
        .select('*')
        .order('issued_at', { ascending: false });

      if (error) throw error;
      const certList = (data as AdminCertificateRow[]) || [];
      setCertificates(certList);
      await loadTeam(certList);
    } catch (err) {
      console.error('Failed to load certificates', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCertificates();
  }, []);

  const handleIssueCertificate = async (payload: IssueCertificatePayload) => {
    // Try calling the Supabase Edge Function first
    try {
      const { data, error } = await supabase.functions.invoke('issue-certificate', {
        body: payload,
      });

      if (!error && data && data.certificate) {
        if (data.tempPassword) {
          setTempPasswordNotice({
            email: payload.recipientEmail,
            tempPass: data.tempPassword,
          });
        }
        await fetchCertificates();
        return;
      }
    } catch {
      // Fallback: direct database insertion if Edge Function is not active
    }

    // Direct insertion fallback
    const certId = generateCertificateId();

    // Check if profile exists for this email
    let recipientUserId = user?.id;
    const { data: existingProfile } = await supabase
      .from('profiles')
      .select('id')
      .eq('email', payload.recipientEmail)
      .maybeSingle();

    if (existingProfile) {
      recipientUserId = existingProfile.id;
    }

    const certData = {
      id: certId,
      user_id: recipientUserId,
      name: payload.name,
      role: payload.role,
      type: payload.type,
      start_date: payload.startDate || null,
      end_date: payload.endDate || null,
      issuer_name: payload.issuerName || profile?.full_name || 'Authorized Signatory',
      issuer_title: payload.issuerTitle || 'Director',
      issuer_email: payload.issuerEmail || user?.email || null,
      revoked: false,
    };

    try {
      const { error: insertError } = await supabase.from('certificates').insert([certData]);
      if (insertError) throw insertError;
    } catch {
      // Fallback if issuer columns have not yet been migrated in user's Supabase database
      const { id, user_id, name, role, type, start_date, end_date, revoked } = certData;
      const { error: retryError } = await supabase.from('certificates').insert([
        { id, user_id, name, role, type, start_date, end_date, revoked },
      ]);
      if (retryError) throw retryError;
    }

    await fetchCertificates();
  };

  const handleToggleRevoke = async (cert: AdminCertificateRow) => {
    const action = cert.revoked ? 'restore' : 'revoke';
    const confirmMsg = cert.revoked
      ? `Restore certificate ${cert.id}? It will be marked as valid.`
      : `Revoke certificate ${cert.id} issued to ${cert.name}? Public verification will flag it as revoked.`;

    if (!window.confirm(confirmMsg)) return;

    setActionLoadingId(cert.id);
    try {
      const { data, error } = await supabase
        .from('certificates')
        .update({ revoked: !cert.revoked })
        .eq('id', cert.id)
        .select()
        .single();

      if (error) throw error;
      setCertificates((prev) =>
        prev.map((c) => (c.id === cert.id ? { ...c, revoked: data.revoked } : c))
      );
      await loadTeam(certificates);
    } catch (err) {
      alert('Failed to update certificate status: ' + (err as Error).message);
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleCopyLink = (id: string) => {
    const siteUrl = import.meta.env.VITE_SITE_URL || window.location.origin;
    const url = `${siteUrl}/verify/${id}`;
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleDownload = async (cert: AdminCertificateRow) => {
    setDownloadingId(cert.id);
    try {
      const sanitizedName = cert.name.replace(/[^a-zA-Z0-9_-]/g, '_');
      await downloadCertificatePdf(`certificate-${cert.id}`, `${sanitizedName}-${cert.id}.pdf`);
    } catch (err) {
      console.error('Failed to download PDF', err);
      alert('Failed to download PDF: ' + (err as Error).message);
    } finally {
      setDownloadingId(null);
    }
  };

  // Team member handlers
  const handleSaveTeamMember = async (memberData: Partial<TeamMember>) => {
    await saveTeamMember(memberData);
    await loadTeam(certificates);
  };

  const handleDeleteTeamMember = async (id: string) => {
    await deleteTeamMember(id);
    await loadTeam(certificates);
  };

  const handleIssueCertForMember = (member: TeamMember) => {
    setCertPrefill({
      name: member.full_name,
      email: member.email,
      role: member.role,
      startDate: member.start_date || '',
      endDate: member.end_date || '',
    });
    setIsFormOpen(true);
  };

  const filtered = certificates.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (c.recipient_email && c.recipient_email.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'valid' && !c.revoked) ||
      (statusFilter === 'revoked' && c.revoked);

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-soft/60 flex flex-col justify-between">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md border-b border-line sticky top-0 z-40 shadow-xs">
        <div className="h-[2px] w-full bg-gradient-to-r from-navy-900 via-royal-500 to-royal-400" />
        <Container className="h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <BrandLogo height={34} />
            <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full bg-royal-50 text-royal-600 border border-royal-200 text-[10px] font-extrabold uppercase tracking-wider">
              Admin Console
            </span>
          </Link>

          <Button
            variant="quiet"
            size="sm"
            onClick={async () => {
              await signOut();
              navigate('/login');
            }}
            className="hover:border-danger/40 hover:text-danger hover:bg-danger-pale/40 transition-colors"
          >
            <LogOut size={15} /> Sign Out
          </Button>
        </Container>
      </header>

      {/* Main Content */}
      <main className="py-8 sm:py-10 flex-1">
        <Container>
          {/* Top-Level Tab Switcher */}
          <div className="flex items-center gap-1 sm:gap-2 border-b border-line mb-8 overflow-x-auto pb-px">
            <button
              type="button"
              onClick={() => setActiveTab('certificates')}
              className={`pb-3.5 px-4 text-xs sm:text-sm font-heading font-extrabold flex items-center gap-2 border-b-2 transition-all whitespace-nowrap cursor-pointer rounded-t-lg ${
                activeTab === 'certificates'
                  ? 'border-royal-500 text-royal-600 bg-royal-50/30'
                  : 'border-transparent text-muted hover:text-ink hover:bg-soft/50'
              }`}
            >
              <Award size={16} />
              <span>Certificates</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  activeTab === 'certificates'
                    ? 'bg-royal-50 text-royal-600 border border-royal-200 shadow-xs'
                    : 'bg-soft text-muted border border-line'
                }`}
              >
                {certificates.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('team')}
              className={`pb-3.5 px-4 text-xs sm:text-sm font-heading font-extrabold flex items-center gap-2 border-b-2 transition-all whitespace-nowrap cursor-pointer rounded-t-lg ${
                activeTab === 'team'
                  ? 'border-royal-500 text-royal-600 bg-royal-50/30'
                  : 'border-transparent text-muted hover:text-ink hover:bg-soft/50'
              }`}
            >
              <Users size={16} />
              <span>Employees & Interns</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  activeTab === 'team'
                    ? 'bg-royal-50 text-royal-600 border border-royal-200 shadow-xs'
                    : 'bg-soft text-muted border border-line'
                }`}
              >
                {teamMembers.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('controls')}
              className={`pb-3.5 px-4 text-xs sm:text-sm font-heading font-extrabold flex items-center gap-2 border-b-2 transition-all whitespace-nowrap cursor-pointer rounded-t-lg ${
                activeTab === 'controls'
                  ? 'border-royal-500 text-royal-600 bg-royal-50/30'
                  : 'border-transparent text-muted hover:text-ink hover:bg-soft/50'
              }`}
            >
              <ShieldCheck size={16} />
              <span>Admin Controls & Recommendations</span>
            </button>
          </div>

          {/* TAB 1: CERTIFICATES */}
          {activeTab === 'certificates' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              {/* Title & Issue Action */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
                    Certificates
                  </h1>
                  <p className="text-xs sm:text-sm text-muted mt-0.5">
                    Issue, inspect, download, or revoke official verification certificates.
                  </p>
                </div>

                <Button
                  variant="primary"
                  onClick={() => {
                    setCertPrefill({});
                    setIsFormOpen(true);
                  }}
                >
                  <PlusCircle size={16} /> Issue Certificate
                </Button>
              </div>

              {/* Temporary Password Notice (Shown once) */}
              {tempPasswordNotice && (
                <div className="p-4 rounded-[14px] bg-royal-50 border border-royal-200 text-ink flex items-start justify-between gap-3 shadow-xs">
                  <div className="flex items-start gap-3">
                    <KeyRound size={20} className="text-royal-600 flex-shrink-0 mt-0.5" />
                    <div className="text-xs">
                      <strong className="text-sm font-heading font-extrabold text-royal-600 block mb-1">
                        New Member Account Created
                      </strong>
                      <p className="text-muted leading-relaxed">
                        A new account was created for <strong>{tempPasswordNotice.email}</strong>. Share this temporary password with the recipient:
                      </p>
                      <code className="inline-block mt-2 px-3 py-1 bg-white border border-line rounded-lg font-mono font-bold text-royal-600 text-sm shadow-xs">
                        {tempPasswordNotice.tempPass}
                      </code>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setTempPasswordNotice(null)}
                    className="p-1 rounded text-muted hover:text-ink"
                  >
                    <X size={16} />
                  </button>
                </div>
              )}

              {/* Search & Filter Toolbar */}
              <div className="bg-white border border-line rounded-[14px] p-3.5 sm:p-4 shadow-card flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <div className="relative flex-1 max-w-md">
                  <Search
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted pointer-events-none"
                  />
                  <input
                    type="text"
                    placeholder="Search by name, ID, or role..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-3.5 py-2 text-xs sm:text-sm border border-line rounded-[10px] focus:outline-none focus:ring-2 focus:ring-royal-500/40 focus:border-royal-400"
                  />
                </div>

                <div className="inline-flex rounded-full border border-line/80 p-1 bg-soft/90 text-xs font-bold self-start sm:self-auto shadow-inner">
                  <button
                    type="button"
                    onClick={() => setStatusFilter('all')}
                    className={`px-3.5 py-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                      statusFilter === 'all'
                        ? 'bg-white text-ink shadow-[0_1px_3px_rgba(10,31,68,0.1),inset_0_1px_0_#ffffff] font-extrabold'
                        : 'text-muted hover:text-ink hover:bg-white/50'
                    }`}
                  >
                    All ({certificates.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setStatusFilter('valid')}
                    className={`px-3.5 py-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                      statusFilter === 'valid'
                        ? 'bg-white text-emerald-700 shadow-[0_1px_3px_rgba(10,31,68,0.1),inset_0_1px_0_#ffffff] font-extrabold'
                        : 'text-muted hover:text-ink hover:bg-white/50'
                    }`}
                  >
                    Valid ({certificates.filter((c) => !c.revoked).length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setStatusFilter('revoked')}
                    className={`px-3.5 py-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                      statusFilter === 'revoked'
                        ? 'bg-white text-amber-700 shadow-[0_1px_3px_rgba(10,31,68,0.1),inset_0_1px_0_#ffffff] font-extrabold'
                        : 'text-muted hover:text-ink hover:bg-white/50'
                    }`}
                  >
                    Revoked ({certificates.filter((c) => c.revoked).length})
                  </button>
                </div>
              </div>

              {/* Table / Cards */}
              {loading ? (
                <div className="bg-white border border-line rounded-[12px] p-6 space-y-4 shadow-sm">
                  <Skeleton height="36px" width="100%" />
                  <Skeleton height="36px" width="100%" />
                  <Skeleton height="36px" width="100%" />
                  <Skeleton height="36px" width="100%" />
                </div>
              ) : filtered.length === 0 ? (
                <div className="bg-white border border-line rounded-[12px] p-12 text-center shadow-card max-w-md mx-auto">
                  <AlertCircle size={36} className="mx-auto text-line mb-3" />
                  <h3 className="font-heading font-extrabold text-base text-ink">
                    No certificates found
                  </h3>
                  <p className="text-xs text-muted mt-1">
                    {searchTerm
                      ? 'No results matched your search query.'
                      : 'Click "Issue Certificate" to grant your first certificate.'}
                  </p>
                </div>
              ) : (
                <CertificateTable
                  certificates={filtered}
                  onView={setActivePreview}
                  onDownload={handleDownload}
                  onToggleRevoke={handleToggleRevoke}
                  copiedId={copiedId}
                  onCopyLink={handleCopyLink}
                  actionLoadingId={actionLoadingId}
                />
              )}
            </div>
          )}

          {/* TAB 2: EMPLOYEES & INTERNS */}
          {activeTab === 'team' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
                    Employees & Interns
                  </h1>
                  <p className="text-xs sm:text-sm text-muted mt-0.5">
                    Manage contact info, roles, tenures, and issued credentials for everyone working with you.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant="primary"
                    onClick={() => {
                      setEditingMember(null);
                      setIsMemberFormOpen(true);
                    }}
                  >
                    <PlusCircle size={16} /> Add Member
                  </Button>
                </div>
              </div>

              <TeamDirectory
                members={teamMembers}
                onAddClick={() => {
                  setEditingMember(null);
                  setIsMemberFormOpen(true);
                }}
                onViewMember={(m) => setActiveDetailMember(m)}
                onEditMember={(m) => {
                  setEditingMember(m);
                  setIsMemberFormOpen(true);
                }}
                onDeleteMember={handleDeleteTeamMember}
                onIssueCertificateForMember={handleIssueCertForMember}
              />
            </div>
          )}

          {/* TAB 3: ADMIN CONTROLS & RECOMMENDATIONS */}
          {activeTab === 'controls' && (
            <div className="animate-in fade-in duration-200">
              <AdminControlsOverview />
            </div>
          )}

          {/* Hidden off-screen full-size rendering for PDF capture */}
          {certificates.map((cert) => (
            <div
              key={`capture-${cert.id}`}
              style={{
                position: 'fixed',
                left: '-9999px',
                top: 0,
                width: '1123px',
                height: '794px',
                overflow: 'hidden',
                zIndex: -50,
                pointerEvents: 'none',
              }}
            >
              <Certificate
                id={cert.id}
                elementId={`certificate-${cert.id}`}
                name={cert.name}
                role={cert.role}
                type={cert.type}
                startDate={cert.start_date}
                endDate={cert.end_date}
                signerName={cert.issuer_name}
                signerTitle={cert.issuer_title}
              />
            </div>
          ))}
        </Container>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-xs text-muted border-t border-line bg-white">
        © {new Date().getFullYear()} DocuVerity. Administration Console.
      </footer>

      {/* Issue Certificate Form */}
      <CertificateForm
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setCertPrefill({});
        }}
        onSubmit={handleIssueCertificate}
        initialIssuerName={profile?.full_name || ''}
        initialIssuerTitle="Director"
        initialIssuerEmail={user?.email || ''}
        initialRecipientName={certPrefill.name}
        initialRecipientEmail={certPrefill.email}
        initialRole={certPrefill.role}
        initialStartDate={certPrefill.startDate}
        initialEndDate={certPrefill.endDate}
      />

      {/* Add / Edit Team Member Form Modal */}
      <TeamMemberFormModal
        isOpen={isMemberFormOpen}
        onClose={() => {
          setIsMemberFormOpen(false);
          setEditingMember(null);
        }}
        onSave={handleSaveTeamMember}
        initialMember={editingMember}
      />

      {/* Detailed Member Dossier Modal */}
      <TeamMemberDetailModal
        member={activeDetailMember}
        certificates={certificates}
        isOpen={Boolean(activeDetailMember)}
        onClose={() => setActiveDetailMember(null)}
        onEdit={(m) => {
          setEditingMember(m);
          setIsMemberFormOpen(true);
        }}
        onDelete={handleDeleteTeamMember}
        onIssueCertificate={handleIssueCertForMember}
        onViewCertificate={(c) => {
          setActivePreview(c);
        }}
      />

      {/* Certificate Preview Modal */}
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
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => handleDownload(activePreview)}
                  disabled={downloadingId === activePreview.id}
                >
                  <Download size={15} /> Download PDF
                </Button>
                <button
                  type="button"
                  onClick={() => setActivePreview(null)}
                  className="p-2 rounded-[8px] border border-line hover:bg-soft text-muted hover:text-ink cursor-pointer"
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

export default AdminCertificates;
