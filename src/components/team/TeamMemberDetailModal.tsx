import React from 'react';
import {
  X,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Award,
  ExternalLink,
  PlusCircle,
  Edit2,
  Trash2,
  FileText,
  UserCheck,
} from 'lucide-react';
import { Button } from '../ui/Button';
import { TeamMember } from '../../types/team';
import { AdminCertificateRow } from '../certificates/CertificateTable';
import { StatusBadge } from '../ui/StatusBadge';

export interface TeamMemberDetailModalProps {
  member: TeamMember | null;
  certificates: AdminCertificateRow[];
  isOpen: boolean;
  onClose: () => void;
  onEdit: (member: TeamMember) => void;
  onDelete: (id: string) => void;
  onIssueCertificate: (member: TeamMember) => void;
  onViewCertificate: (cert: AdminCertificateRow) => void;
}

export const TeamMemberDetailModal: React.FC<TeamMemberDetailModalProps> = ({
  member,
  certificates,
  isOpen,
  onClose,
  onEdit,
  onDelete,
  onIssueCertificate,
  onViewCertificate,
}) => {
  if (!isOpen || !member) return null;

  // Filter linked certificates
  const memberCerts = certificates.filter(
    (c) =>
      (member.email && c.recipient_email?.toLowerCase() === member.email.toLowerCase()) ||
      c.name.toLowerCase() === member.full_name.toLowerCase() ||
      (member.certificateIds && member.certificateIds.includes(c.id))
  );

  // Compute initials
  const initials = member.full_name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

  // Calculate duration
  const getDurationText = () => {
    if (!member.start_date) return null;
    const start = new Date(member.start_date);
    const end = member.end_date ? new Date(member.end_date) : new Date();
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const months = Math.floor(diffDays / 30);
    const remDays = diffDays % 30;

    let res = '';
    if (months > 0) res += `${months} month${months > 1 ? 's' : ''} `;
    if (remDays > 0 || months === 0) res += `${remDays} day${remDays !== 1 ? 's' : ''}`;
    return res.trim();
  };

  const duration = getDurationText();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/50 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-[16px] max-w-2xl w-full border border-line shadow-2xl overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-6 bg-[#FAFBFD] border-b border-line flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-[14px] bg-brand text-white font-heading font-extrabold text-xl grid place-items-center shadow-sm">
              {initials || 'U'}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="font-heading font-extrabold text-xl text-ink leading-tight">
                  {member.full_name}
                </h2>
                <span
                  className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                    member.type === 'Intern'
                      ? 'bg-blue-50 text-accent border-blue-200'
                      : member.type === 'Full-time'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-amber-50 text-amber-700 border-amber-200'
                  }`}
                >
                  {member.type}
                </span>
                <span
                  className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                    member.status === 'Active'
                      ? 'bg-green-50 text-green-700 border-green-200'
                      : 'bg-slate-100 text-slate-700 border-slate-200'
                  }`}
                >
                  {member.status}
                </span>
              </div>
              <p className="text-xs font-semibold text-muted mt-1">
                {member.role} • <span className="text-ink font-medium">{member.department}</span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full border border-line grid place-items-center text-muted hover:text-ink hover:bg-soft transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Quick Contact & Info Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-soft/50 p-4 rounded-[12px] border border-line">
            <div className="flex items-center gap-2 text-ink">
              <Mail size={15} className="text-muted flex-shrink-0" />
              <span className="font-bold text-muted w-14">Email:</span>
              <a
                href={`mailto:${member.email}`}
                className="font-medium text-accent hover:underline truncate"
              >
                {member.email}
              </a>
            </div>

            <div className="flex items-center gap-2 text-ink">
              <Phone size={15} className="text-muted flex-shrink-0" />
              <span className="font-bold text-muted w-14">Phone:</span>
              <span className="font-medium">{member.phone || 'Not specified'}</span>
            </div>

            <div className="flex items-center gap-2 text-ink">
              <MapPin size={15} className="text-muted flex-shrink-0" />
              <span className="font-bold text-muted w-14">Location:</span>
              <span className="font-medium">{member.location || 'Remote'}</span>
            </div>

            <div className="flex items-center gap-2 text-ink">
              <UserCheck size={15} className="text-muted flex-shrink-0" />
              <span className="font-bold text-muted w-14">Mentor:</span>
              <span className="font-medium">{member.mentor || 'Direct Supervision'}</span>
            </div>
          </div>

          {/* Tenure & Timeline */}
          <div>
            <h3 className="text-xs font-heading font-bold text-ink uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Calendar size={14} className="text-accent" /> Tenure & Timeline
            </h3>
            <div className="bg-white border border-line rounded-[10px] p-3 text-xs flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-muted block text-[11px]">Start Date</span>
                <span className="font-bold text-ink">
                  {member.start_date
                    ? new Date(member.start_date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })
                    : 'Not specified'}
                </span>
              </div>
              <div>
                <span className="text-muted block text-[11px]">Completion / End Date</span>
                <span className="font-bold text-ink">
                  {member.end_date
                    ? new Date(member.end_date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })
                    : member.status === 'Active'
                    ? 'Ongoing (Present)'
                    : 'Not specified'}
                </span>
              </div>
              {duration && (
                <div>
                  <span className="text-muted block text-[11px]">Duration</span>
                  <span className="font-bold text-accent bg-accent-pale px-2 py-0.5 rounded border border-accent/20">
                    {duration}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Certificates Section */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-heading font-bold text-ink uppercase tracking-wider flex items-center gap-1.5">
                <Award size={14} className="text-accent" /> Issued Certificates (
                {memberCerts.length})
              </h3>
              <Button
                variant="quiet"
                size="sm"
                onClick={() => {
                  onClose();
                  onIssueCertificate(member);
                }}
                className="text-xs text-accent"
              >
                <PlusCircle size={13} /> Issue Certificate
              </Button>
            </div>

            {memberCerts.length === 0 ? (
              <div className="p-4 border border-line border-dashed rounded-[10px] text-center bg-soft/30">
                <p className="text-xs text-muted mb-2">No certificates issued yet for this member.</p>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    onClose();
                    onIssueCertificate(member);
                  }}
                >
                  <PlusCircle size={14} /> Issue First Certificate
                </Button>
              </div>
            ) : (
              <div className="space-y-2">
                {memberCerts.map((cert) => (
                  <div
                    key={cert.id}
                    className="p-3 bg-white border border-line rounded-[10px] flex items-center justify-between gap-3 text-xs hover:border-brand-mid transition-colors shadow-sm"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-ink">{cert.id}</span>
                        <StatusBadge status={cert.revoked ? 'revoked' : 'valid'} />
                      </div>
                      <p className="text-muted text-[11px] mt-0.5">
                        {cert.role} • Issued on{' '}
                        {new Date(cert.issued_at).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <Button
                        variant="quiet"
                        size="sm"
                        onClick={() => onViewCertificate(cert)}
                        title="View Certificate"
                      >
                        Preview
                      </Button>
                      <a
                        href={`/verify/${cert.id}`}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 text-muted hover:text-accent rounded hover:bg-soft"
                        title="Public Verification Link"
                      >
                        <ExternalLink size={15} />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Notes & Evaluation */}
          {member.notes && (
            <div>
              <h3 className="text-xs font-heading font-bold text-ink uppercase tracking-wider mb-1 flex items-center gap-1.5">
                <FileText size={14} className="text-accent" /> Internal Evaluation & Notes
              </h3>
              <div className="p-3 bg-soft/40 border border-line rounded-[10px] text-xs text-ink leading-relaxed whitespace-pre-wrap">
                {member.notes}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-[#FAFBFD] border-t border-line flex items-center justify-between gap-3">
          <Button
            type="button"
            variant="quiet"
            size="sm"
            onClick={() => {
              if (
                window.confirm(
                  `Are you sure you want to remove ${member.full_name} from the team roster?`
                )
              ) {
                onDelete(member.id);
                onClose();
              }
            }}
            className="text-danger hover:bg-danger-pale hover:border-danger/30"
          >
            <Trash2 size={14} /> Remove Member
          </Button>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => {
                onClose();
                onEdit(member);
              }}
            >
              <Edit2 size={14} /> Edit Details
            </Button>
            <Button
              type="button"
              variant="primary"
              size="sm"
              onClick={() => {
                onClose();
                onIssueCertificate(member);
              }}
            >
              <PlusCircle size={14} /> Issue Certificate
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

