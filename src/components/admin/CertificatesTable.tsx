'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Search,
  ExternalLink,
  Copy,
  Check,
  Eye,
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
  PlusCircle,
  FileText
} from 'lucide-react';
import { Certificate } from '@/types/database';

interface CertificatesTableProps {
  initialCertificates: Certificate[];
}

export default function CertificatesTable({ initialCertificates }: CertificatesTableProps) {
  const [certificates, setCertificates] = useState<Certificate[]>(initialCertificates);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'revoked'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [togglingId, setTogglingId] = useState<string | null>(null);

  // Filter certificates by search term (name or ID) and status
  const filteredCertificates = certificates.filter((cert) => {
    const matchesSearch =
      cert.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cert.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cert.role.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'active' && !cert.revoked) ||
      (statusFilter === 'revoked' && cert.revoked);

    return matchesSearch && matchesStatus;
  });

  const handleCopyLink = async (id: string) => {
    try {
      const url = `${window.location.origin}/verify/${id}`;
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  const handleToggleRevoke = async (cert: Certificate) => {
    const action = cert.revoked ? 'un-revoke' : 'revoke';
    const confirmMessage = cert.revoked
      ? `Are you sure you want to reinstate certificate ${cert.id}? It will be marked as valid.`
      : `Are you sure you want to REVOKE certificate ${cert.id} issued to ${cert.name}? Public verification will mark it as revoked.`;

    if (!confirm(confirmMessage)) return;

    try {
      setTogglingId(cert.id);
      const res = await fetch(`/api/admin/certificates/${cert.id}/revoke`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ revoked: !cert.revoked }),
      });

      if (!res.ok) {
        throw new Error('Failed to update certificate status');
      }

      const data = await res.json();
      setCertificates((prev) =>
        prev.map((c) => (c.id === cert.id ? { ...c, revoked: data.certificate.revoked } : c))
      );
    } catch (err) {
      alert('Error updating certificate: ' + (err instanceof Error ? err.message : String(err)));
    } finally {
      setTogglingId(null);
    }
  };

  const activeCount = certificates.filter((c) => !c.revoked).length;
  const revokedCount = certificates.filter((c) => c.revoked).length;

  return (
    <div className="space-y-6">
      {/* Stats Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Total Certificates
          </span>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-3xl font-extrabold text-navy-900">{certificates.length}</span>
            <span className="text-xs text-slate-400">All credentials</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-emerald-200 shadow-sm">
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
            Active / Valid
          </span>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-3xl font-extrabold text-emerald-600">{activeCount}</span>
            <span className="text-xs text-emerald-600/70 font-medium">Publicly verifiable</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-amber-200 shadow-sm">
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-700">
            Revoked
          </span>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-3xl font-extrabold text-amber-600">{revokedCount}</span>
            <span className="text-xs text-amber-600/70 font-medium">Flagged inactive</span>
          </div>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-3 justify-between items-center">
        <div className="relative w-full sm:w-80">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            placeholder="Search by name, ID, or role..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-navy-900 focus:border-navy-900"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
          <div className="inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-50 text-xs font-medium">
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-3 py-1.5 rounded-md transition-all ${
                statusFilter === 'all'
                  ? 'bg-white text-navy-900 shadow-sm font-semibold'
                  : 'text-slate-600 hover:text-navy-900'
              }`}
            >
              All ({certificates.length})
            </button>
            <button
              onClick={() => setStatusFilter('active')}
              className={`px-3 py-1.5 rounded-md transition-all ${
                statusFilter === 'active'
                  ? 'bg-white text-emerald-700 shadow-sm font-semibold'
                  : 'text-slate-600 hover:text-emerald-700'
              }`}
            >
              Active ({activeCount})
            </button>
            <button
              onClick={() => setStatusFilter('revoked')}
              className={`px-3 py-1.5 rounded-md transition-all ${
                statusFilter === 'revoked'
                  ? 'bg-white text-amber-700 shadow-sm font-semibold'
                  : 'text-slate-600 hover:text-amber-700'
              }`}
            >
              Revoked ({revokedCount})
            </button>
          </div>

          <Link
            href="/admin/new"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-navy-900 text-white rounded-lg text-xs font-semibold hover:bg-navy-800 transition-colors shadow-sm"
          >
            <PlusCircle className="w-4 h-4 text-gold-400" />
            <span className="hidden sm:inline">Issue Certificate</span>
          </Link>
        </div>
      </div>

      {/* Certificates Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        {filteredCertificates.length === 0 ? (
          <div className="text-center py-16 px-4">
            <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h4 className="text-base font-semibold text-slate-800">No certificates found</h4>
            <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
              {searchTerm || statusFilter !== 'all'
                ? 'No certificates match your search query or filters. Try adjusting them.'
                : 'No certificates have been issued yet. Click below to issue your first certificate.'}
            </p>
            <div className="mt-4">
              <Link
                href="/admin/new"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-navy-900 text-white text-xs font-semibold rounded-lg hover:bg-navy-800 shadow-sm"
              >
                <PlusCircle className="w-4 h-4 text-gold-400" />
                Issue New Certificate
              </Link>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 uppercase font-semibold tracking-wider">
                <tr>
                  <th scope="col" className="px-6 py-3.5">Certificate ID</th>
                  <th scope="col" className="px-6 py-3.5">Recipient Name</th>
                  <th scope="col" className="px-6 py-3.5">Role & Type</th>
                  <th scope="col" className="px-6 py-3.5">Issued Date</th>
                  <th scope="col" className="px-6 py-3.5">Status</th>
                  <th scope="col" className="px-6 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {filteredCertificates.map((cert) => {
                  const issuedFormatted = new Date(cert.issued_at).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  });

                  return (
                    <tr key={cert.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="font-mono font-bold text-navy-900 text-xs">
                          {cert.id}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="font-bold text-slate-900 text-sm">
                          {cert.name}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-slate-800 font-semibold">{cert.role}</div>
                        <div className="text-slate-400 text-[11px]">Type: {cert.type}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-slate-600">
                        {issuedFormatted}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {cert.revoked ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800 border border-amber-200">
                            <AlertTriangle className="w-3 h-3" /> Revoked
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                            <CheckCircle2 className="w-3 h-3" /> Valid
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {/* View Certificate */}
                          <Link
                            href={`/admin/certificate/${cert.id}`}
                            className="p-1.5 rounded-md text-slate-600 hover:text-navy-900 hover:bg-slate-100 transition-colors"
                            title="View & Download PDF"
                          >
                            <Eye className="w-4 h-4" />
                          </Link>

                          {/* Copy Link */}
                          <button
                            onClick={() => handleCopyLink(cert.id)}
                            className="p-1.5 rounded-md text-slate-600 hover:text-navy-900 hover:bg-slate-100 transition-colors"
                            title="Copy Public Verification Link"
                          >
                            {copiedId === cert.id ? (
                              <Check className="w-4 h-4 text-emerald-600" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </button>

                          {/* Public Verify URL */}
                          <a
                            href={`/verify/${cert.id}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-md text-slate-600 hover:text-navy-900 hover:bg-slate-100 transition-colors"
                            title="Open Public Verify Page"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>

                          {/* Revoke / Un-revoke toggle */}
                          <button
                            onClick={() => handleToggleRevoke(cert)}
                            disabled={togglingId === cert.id}
                            className={`px-2 py-1 rounded text-[11px] font-semibold transition-colors ${
                              cert.revoked
                                ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200'
                                : 'bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200'
                            }`}
                            title={cert.revoked ? 'Re-activate certificate' : 'Revoke certificate'}
                          >
                            {togglingId === cert.id ? (
                              <RefreshCw className="w-3 h-3 animate-spin inline" />
                            ) : cert.revoked ? (
                              'Un-revoke'
                            ) : (
                              'Revoke'
                            )}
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
    </div>
  );
}

