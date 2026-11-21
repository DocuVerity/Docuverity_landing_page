import React from 'react';
import { Eye, Download, Copy, Check, RotateCcw, AlertTriangle } from 'lucide-react';
import { StatusBadge } from '../ui/StatusBadge';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

export interface AdminCertificateRow {
  id: string;
  name: string;
  recipient_email?: string;
  role: string;
  type: string;
  start_date?: string;
  end_date?: string;
  issued_at: string;
  revoked: boolean;
  issuer_name?: string;
  issuer_title?: string;
  issuer_email?: string;
}

export interface CertificateTableProps {
  certificates: AdminCertificateRow[];
  onView: (cert: AdminCertificateRow) => void;
  onDownload: (cert: AdminCertificateRow) => void;
  onToggleRevoke: (cert: AdminCertificateRow) => void;
  copiedId: string | null;
  onCopyLink: (id: string) => void;
  actionLoadingId: string | null;
}

export const CertificateTable: React.FC<CertificateTableProps> = ({
  certificates,
  onView,
  onDownload,
  onToggleRevoke,
  copiedId,
  onCopyLink,
  actionLoadingId,
}) => {
  return (
    <>
      {/* Desktop Table (>= 768px) */}
      <div className="hidden md:block bg-white border border-line rounded-[14px] overflow-hidden shadow-card">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gradient-to-b from-[#FAFBFD] to-white border-b border-line text-xs font-heading font-extrabold text-ink">
              <th className="py-4 px-5">ID</th>
              <th className="py-4 px-5">Recipient</th>
              <th className="py-4 px-5">Role</th>
              <th className="py-4 px-5">Type</th>
              <th className="py-4 px-5">Issued</th>
              <th className="py-4 px-5">Status</th>
              <th className="py-4 px-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line text-xs">
            {certificates.map((cert) => {
              const formattedDate = new Date(cert.issued_at).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              });

              return (
                <tr key={cert.id} className="hover:bg-soft/60 transition-colors">
                  <td className="py-3.5 px-5 font-mono font-bold text-ink">
                    {cert.id}
                  </td>
                  <td className="py-3.5 px-5">
                    <strong className="block text-ink font-bold">{cert.name}</strong>
                    {cert.recipient_email && (
                      <span className="text-muted text-[11px]">{cert.recipient_email}</span>
                    )}
                  </td>
                  <td className="py-3.5 px-5 text-muted">{cert.role}</td>
                  <td className="py-3.5 px-5 font-medium">{cert.type}</td>
                  <td className="py-3.5 px-5 text-muted">
                    <div>{formattedDate}</div>
                    {cert.issuer_name && (
                      <div className="text-[11px] text-ink font-semibold mt-0.5">
                        By: {cert.issuer_name}
                      </div>
                    )}
                  </td>
                  <td className="py-3.5 px-5">
                    <StatusBadge status={cert.revoked ? 'revoked' : 'valid'} />
                  </td>
                  <td className="py-3.5 px-5 text-right">
                    <div className="inline-flex items-center gap-1.5 justify-end">
                      <button
                        type="button"
                        onClick={() => onView(cert)}
                        title="View preview"
                        className="p-1.5 rounded-[8px] border border-line hover:border-royal-400 hover:bg-royal-50/60 text-ink hover:text-royal-600 transition-colors cursor-pointer"
                      >
                        <Eye size={15} />
                      </button>

                      <button
                        type="button"
                        onClick={() => onDownload(cert)}
                        title="Download PDF"
                        className="p-1.5 rounded-[8px] border border-line hover:border-royal-400 hover:bg-royal-50/60 text-ink hover:text-royal-600 transition-colors cursor-pointer"
                      >
                        <Download size={15} />
                      </button>

                      <button
                        type="button"
                        onClick={() => onCopyLink(cert.id)}
                        title="Copy verification link"
                        className="p-1.5 rounded-[8px] border border-line hover:border-royal-400 hover:bg-royal-50/60 text-ink hover:text-royal-600 transition-colors cursor-pointer"
                      >
                        {copiedId === cert.id ? <Check size={15} className="text-success" /> : <Copy size={15} />}
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleRevoke(cert)}
                        disabled={actionLoadingId === cert.id}
                        title={cert.revoked ? 'Restore certificate' : 'Revoke certificate'}
                        className={`p-1.5 rounded-[8px] border text-xs font-bold transition-colors cursor-pointer ${
                          cert.revoked
                            ? 'border-[#BBF7D0] text-[#166534] bg-success-pale hover:bg-[#D1FAE5]'
                            : 'border-[#FECDD3] text-danger bg-danger-pale hover:bg-[#FEE2E2]'
                        }`}
                      >
                        {cert.revoked ? <RotateCcw size={14} /> : <AlertTriangle size={14} />}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Stacked Cards (< 768px) */}
      <div className="md:hidden flex flex-col gap-3">
        {certificates.map((cert) => {
          const formattedDate = new Date(cert.issued_at).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          });

          return (
            <Card key={cert.id} className="p-4">
              <div className="flex items-start justify-between gap-2 mb-2 pb-2 border-b border-line">
                <div>
                  <span className="font-mono text-[11px] font-bold text-muted block">
                    {cert.id}
                  </span>
                  <strong className="text-ink font-heading text-sm">{cert.name}</strong>
                </div>
                <StatusBadge status={cert.revoked ? 'revoked' : 'valid'} />
              </div>

              <div className="space-y-1 text-xs text-muted mb-4">
                <p>
                  <span className="font-semibold text-ink">Role:</span> {cert.role}
                </p>
                <p>
                  <span className="font-semibold text-ink">Type:</span> {cert.type}
                </p>
                <p>
                  <span className="font-semibold text-ink">Issued:</span> {formattedDate}
                </p>
                {cert.issuer_name && (
                  <p>
                    <span className="font-semibold text-ink">Issued by:</span> {cert.issuer_name} {cert.issuer_title ? `(${cert.issuer_title})` : ''}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-line/60">
                <Button variant="secondary" size="sm" onClick={() => onView(cert)}>
                  <Eye size={14} /> View
                </Button>
                <Button variant="secondary" size="sm" onClick={() => onDownload(cert)}>
                  <Download size={14} /> Download
                </Button>
                <Button variant="quiet" size="sm" onClick={() => onCopyLink(cert.id)}>
                  {copiedId === cert.id ? <Check size={14} className="text-success" /> : <Copy size={14} />} Link
                </Button>
                <Button
                  variant={cert.revoked ? 'secondary' : 'danger'}
                  size="sm"
                  onClick={() => onToggleRevoke(cert)}
                  disabled={actionLoadingId === cert.id}
                >
                  {cert.revoked ? 'Restore' : 'Revoke'}
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </>
  );
};
