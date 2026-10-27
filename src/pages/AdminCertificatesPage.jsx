import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  Search,
  PlusCircle,
  Eye,
  Download,
  Copy,
  Check,
  ExternalLink,
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
  Users,
  FileText
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function AdminCertificatesPage() {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [copiedId, setCopiedId] = useState(null);
  const [togglingId, setTogglingId] = useState(null);

  const fetchCertificates = async () => {
    try {
      const { data, error } = await supabase
        .from('certificates')
        .select('*')
        .order('issued_at', { ascending: false });

      if (!error && data) {
        setCertificates(data);
      }
    } catch (err) {
      console.error('Error fetching admin certificates:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCertificates();
  }, []);

  const handleCopyLink = async (id) => {
    try {
      const siteUrl = import.meta.env.VITE_SITE_URL || window.location.origin;
      const verifyUrl = `${siteUrl}/verify/${id}`;
      await navigator.clipboard.writeText(verifyUrl);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  const handleToggleRevoke = async (cert) => {
    const action = cert.revoked ? 'un-revoke' : 'revoke';
    const confirmMsg = cert.revoked
      ? `Re-activate certificate ${cert.id}? It will be marked as valid on public verification.`
      : `Are you sure you want to REVOKE certificate ${cert.id} issued to ${cert.name}? Public verification will flag it as revoked.`;

    if (!window.confirm(confirmMsg)) return;

    try {
      setTogglingId(cert.id);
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
    } catch (err) {
      alert('Error updating status: ' + err.message);
    } finally {
      setTogglingId(null);
    }
  };

  const filteredCertificates = certificates.filter((cert) => {
    const matchesSearch =
      cert.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cert.id?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cert.role?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'active' && !cert.revoked) ||
      (statusFilter === 'revoked' && cert.revoked);

    return matchesSearch && matchesStatus;
  });

  const activeCount = certificates.filter((c) => !c.revoked).length;
  const revokedCount = certificates.filter((c) => c.revoked).length;

  return (
    <div className="site-shell min-h-screen flex flex-col justify-between bg-[#F8FAFC]">
      <Header />

      <main className="container py-10 flex-1">
        {/* Title Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <span className="eyebrow" style={{ color: 'var(--copper)' }}>
              ADMINISTRATION CONSOLE
            </span>
            <h1 className="font-['Manrope'] text-3xl font-extrabold text-[#101B36] tracking-[-0.035em]">
              Certificate Registry
            </h1>
            <p className="text-xs text-[#465571] mt-1">
              Search, issue, preview, download, or revoke credentials issued by DocuVerity.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/admin/members"
              className="button button-quiet"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              <Users size={16} /> Manage Members
            </Link>
            <Link
              to="/admin/new"
              className="button button-primary"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              <PlusCircle size={16} /> Issue Certificate
            </Link>
          </div>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #DCE5F5',
              borderRadius: '12px',
              padding: '20px',
            }}
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#465571] block">
              Total Issued
            </span>
            <span className="font-['Manrope'] text-3xl font-extrabold text-[#101B36] block mt-1">
              {certificates.length}
            </span>
          </div>

          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #BBF7D0',
              borderRadius: '12px',
              padding: '20px',
            }}
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#166534] block">
              Active / Valid
            </span>
            <span className="font-['Manrope'] text-3xl font-extrabold text-[#16A34A] block mt-1">
              {activeCount}
            </span>
          </div>

          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #FDE68A',
              borderRadius: '12px',
              padding: '20px',
            }}
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#92400E] block">
              Revoked
            </span>
            <span className="font-['Manrope'] text-3xl font-extrabold text-[#D97706] block mt-1">
              {revokedCount}
            </span>
          </div>
        </div>

        {/* Search & Filters */}
        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid #DCE5F5',
            borderRadius: '12px',
            padding: '16px',
            marginBottom: '20px',
          }}
          className="flex flex-col sm:flex-row gap-3 justify-between items-center"
        >
          <div className="relative w-full sm:w-80">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Search size={16} />
            </div>
            <input
              type="text"
              placeholder="Search by name, ID, or role..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-9 pr-3 py-2 text-sm border border-[#DCE5F5] rounded-lg focus:ring-2 focus:ring-[#2563EB]"
            />
          </div>

          <div className="inline-flex rounded-lg border border-[#DCE5F5] p-1 bg-[#F3F7FF] text-xs font-bold">
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-3 py-1.5 rounded-md transition-all ${
                statusFilter === 'all'
                  ? 'bg-white text-[#101B36] shadow-sm'
                  : 'text-[#465571] hover:text-[#101B36]'
              }`}
            >
              All ({certificates.length})
            </button>
            <button
              onClick={() => setStatusFilter('active')}
              className={`px-3 py-1.5 rounded-md transition-all ${
                statusFilter === 'active'
                  ? 'bg-white text-emerald-700 shadow-sm'
                  : 'text-[#465571] hover:text-emerald-700'
              }`}
            >
              Active ({activeCount})
            </button>
            <button
              onClick={() => setStatusFilter('revoked')}
              className={`px-3 py-1.5 rounded-md transition-all ${
                statusFilter === 'revoked'
                  ? 'bg-white text-amber-700 shadow-sm'
                  : 'text-[#465571] hover:text-amber-700'
              }`}
            >
              Revoked ({revokedCount})
            </button>
          </div>
        </div>

        {/* Table (.comparison-table style as requested in Section 12) */}
        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid #DCE5F5',
            borderRadius: '16px',
            boxShadow: '0 12px 36px rgba(16,42,76,.05)',
            overflow: 'hidden',
          }}
        >
          {loading ? (
            <div className="p-16 text-center text-xs text-[#465571] font-bold">
              Loading certificates...
            </div>
          ) : filteredCertificates.length === 0 ? (
            <div className="p-16 text-center">
              <FileText size={36} className="mx-auto text-slate-300 mb-2" />
              <h4 className="font-['Manrope'] font-bold text-[#101B36]">No certificates found</h4>
              <p className="text-xs text-[#465571] mt-1">
                {searchTerm ? 'No results matched your search query.' : 'Click "Issue Certificate" to grant your first credential.'}
              </p>
            </div>
          ) : (
            <div className="comparison-scroll">
              <table className="comparison-table">
                <thead>
                  <tr>
                    <th scope="col">ID</th>
                    <th scope="col">Member Name</th>
                    <th scope="col">Role & Type</th>
                    <th scope="col">Issued Date</th>
                    <th scope="col">Status</th>
                    <th scope="col" style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCertificates.map((cert) => {
                    const issuedFormatted = new Date(cert.issued_at).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    });

                    return (
                      <tr key={cert.id}>
                        <th scope="row" style={{ fontFamily: 'monospace', fontWeight: 'bold' }}>
                          {cert.id}
                        </th>
                        <td>
                          <span style={{ fontWeight: '700', color: 'var(--ink)' }}>
                            {cert.name}
                          </span>
                        </td>
                        <td>
                          <span style={{ color: 'var(--ink)', fontWeight: '600' }}>
                            {cert.role}
                          </span>
                          <small style={{ display: 'block', color: 'var(--muted)' }}>
                            Type: {cert.type}
                          </small>
                        </td>
                        <td>{issuedFormatted}</td>
                        <td>
                          {cert.revoked ? (
                            <span
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '4px',
                                padding: '2px 8px',
                                backgroundColor: '#FEF3C7',
                                color: '#92400E',
                                borderRadius: '10px',
                                fontSize: '11px',
                                fontWeight: '700',
                              }}
                            >
                              <AlertTriangle size={11} /> Revoked
                            </span>
                          ) : (
                            <span
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '4px',
                                padding: '2px 8px',
                                backgroundColor: '#E8F7EE',
                                color: '#166534',
                                borderRadius: '10px',
                                fontSize: '11px',
                                fontWeight: '700',
                              }}
                            >
                              <CheckCircle2 size={11} /> Valid
                            </span>
                          )}
                        </td>
                        <td style={{ textAlign: 'right' }}>
                          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                            {/* View / Download */}
                            <Link
                              to={`/admin/certificate/${cert.id}`}
                              className="button button-quiet"
                              style={{ padding: '6px 10px', fontSize: '12px' }}
                              title="View and Download PDF"
                            >
                              <Eye size={14} />
                            </Link>

                            {/* Copy Verify Link */}
                            <button
                              onClick={() => handleCopyLink(cert.id)}
                              className="button button-quiet"
                              style={{ padding: '6px 10px', fontSize: '12px' }}
                              title="Copy Public Verify Link"
                            >
                              {copiedId === cert.id ? (
                                <Check size={14} className="text-emerald-600" />
                              ) : (
                                <Copy size={14} />
                              )}
                            </button>

                            {/* Open Public Verify */}
                            <a
                              href={`/verify/${cert.id}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="button button-quiet"
                              style={{ padding: '6px 10px', fontSize: '12px' }}
                              title="Open Verify Page"
                            >
                              <ExternalLink size={14} />
                            </a>

                            {/* Revoke / Un-revoke */}
                            <button
                              onClick={() => handleToggleRevoke(cert)}
                              disabled={togglingId === cert.id}
                              style={{
                                padding: '5px 10px',
                                fontSize: '11px',
                                fontWeight: '700',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                backgroundColor: cert.revoked ? '#E8F7EE' : '#FFF1F2',
                                color: cert.revoked ? '#166534' : '#BE123C',
                                border: cert.revoked ? '1px solid #BBF7D0' : '1px solid #FECDD3',
                              }}
                              title={cert.revoked ? 'Reinstate certificate' : 'Revoke certificate'}
                            >
                              {togglingId === cert.id ? '...' : cert.revoked ? 'Un-revoke' : 'Revoke'}
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

