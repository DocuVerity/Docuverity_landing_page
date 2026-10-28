import React, { useState, useEffect } from 'react';
import { X, PlusCircle, Loader2, UserCheck } from 'lucide-react';
import { Button } from '../ui/Button';

export interface IssueCertificatePayload {
  name: string;
  recipientEmail: string;
  role: string;
  type: string;
  startDate: string;
  endDate: string;
  issuerName: string;
  issuerTitle: string;
  issuerEmail: string;
}

export interface CertificateFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: IssueCertificatePayload) => Promise<void>;
  initialIssuerName?: string;
  initialIssuerTitle?: string;
  initialIssuerEmail?: string;
  initialRecipientName?: string;
  initialRecipientEmail?: string;
  initialRole?: string;
  initialStartDate?: string;
  initialEndDate?: string;
}

export const CertificateForm: React.FC<CertificateFormProps> = ({
  isOpen,
  onClose,
  onSubmit,
  initialIssuerName = '',
  initialIssuerTitle = 'Director',
  initialIssuerEmail = '',
  initialRecipientName = '',
  initialRecipientEmail = '',
  initialRole = '',
  initialStartDate = '',
  initialEndDate = '',
}) => {
  const [name, setName] = useState(initialRecipientName);
  const [recipientEmail, setRecipientEmail] = useState(initialRecipientEmail);
  const [role, setRole] = useState(initialRole);
  const [type, setType] = useState('Completion');
  const [startDate, setStartDate] = useState(initialStartDate);
  const [endDate, setEndDate] = useState(initialEndDate);

  // Issuer details
  const [issuerName, setIssuerName] = useState(initialIssuerName);
  const [issuerTitle, setIssuerTitle] = useState(initialIssuerTitle);
  const [issuerEmail, setIssuerEmail] = useState(initialIssuerEmail);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (initialIssuerName) setIssuerName(initialIssuerName);
    if (initialIssuerTitle) setIssuerTitle(initialIssuerTitle);
    if (initialIssuerEmail) setIssuerEmail(initialIssuerEmail);
  }, [initialIssuerName, initialIssuerTitle, initialIssuerEmail]);

  useEffect(() => {
    if (isOpen) {
      if (initialRecipientName) setName(initialRecipientName);
      if (initialRecipientEmail) setRecipientEmail(initialRecipientEmail);
      if (initialRole) setRole(initialRole);
      if (initialStartDate) setStartDate(initialStartDate);
      if (initialEndDate) setEndDate(initialEndDate);
    }
  }, [isOpen, initialRecipientName, initialRecipientEmail, initialRole, initialStartDate, initialEndDate]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError('Recipient full name is required.');
      return;
    }
    if (!recipientEmail.trim() || !recipientEmail.includes('@')) {
      setError('Valid recipient email is required.');
      return;
    }
    if (!role.trim()) {
      setError('Role is required.');
      return;
    }
    if (!issuerName.trim()) {
      setError('Issuer name is required.');
      return;
    }
    if (!issuerTitle.trim()) {
      setError('Issuer position/title is required.');
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit({
        name: name.trim(),
        recipientEmail: recipientEmail.trim(),
        role: role.trim(),
        type,
        startDate,
        endDate,
        issuerName: issuerName.trim(),
        issuerTitle: issuerTitle.trim(),
        issuerEmail: issuerEmail.trim(),
      });
      // reset form
      setName('');
      setRecipientEmail('');
      setRole('');
      setType('Completion');
      setStartDate('');
      setEndDate('');
      onClose();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to issue certificate.';
      setError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-brand-deep/60 backdrop-blur-sm flex items-center justify-center p-0 sm:p-4">
      {/* Container: Fullscreen on mobile, modal on desktop */}
      <div
        className="w-full h-full sm:h-auto sm:max-w-xl bg-white sm:rounded-[16px] shadow-2xl flex flex-col max-h-[100vh] sm:max-h-[90vh] overflow-hidden"
        role="dialog"
        aria-labelledby="issue-modal-title"
      >
        <div className="p-5 sm:p-6 border-b border-line flex items-center justify-between">
          <div>
            <h2 id="issue-modal-title" className="font-heading text-lg font-extrabold text-ink m-0">
              Issue Certificate
            </h2>
            <p className="text-xs text-muted mt-0.5">
              Enter recipient, programme, and authorized issuer details.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-[8px] border border-line hover:bg-soft text-muted hover:text-ink transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-5 text-xs">
          {error && (
            <div className="p-3 bg-danger-pale border border-[#FECDD3] text-danger rounded-[8px] font-medium">
              {error}
            </div>
          )}

          {/* Section 1: Recipient Information */}
          <div className="space-y-3.5">
            <span className="text-[11px] font-heading font-extrabold text-brand-mid uppercase tracking-wider block border-b border-line pb-1">
              Recipient & Credential Details
            </span>

            <div>
              <label className="block font-bold text-ink uppercase tracking-wider mb-1.5">
                Recipient Full Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Alex M. Johnson"
                className="w-full px-3.5 py-2.5 text-sm border border-line rounded-[8px] focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            <div>
              <label className="block font-bold text-ink uppercase tracking-wider mb-1.5">
                Recipient Email Address *
              </label>
              <input
                type="email"
                required
                value={recipientEmail}
                onChange={(e) => setRecipientEmail(e.target.value)}
                placeholder="recipient@example.com"
                className="w-full px-3.5 py-2.5 text-sm border border-line rounded-[8px] focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-ink uppercase tracking-wider mb-1.5">
                  Role / Title *
                </label>
                <input
                  type="text"
                  required
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="e.g. Verification Engineer Intern"
                  className="w-full px-3.5 py-2.5 text-sm border border-line rounded-[8px] focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <div>
                <label className="block font-bold text-ink uppercase tracking-wider mb-1.5">
                  Certificate Type *
                </label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-line rounded-[8px] focus:outline-none focus:ring-2 focus:ring-accent bg-white"
                >
                  <option value="Completion">Completion</option>
                  <option value="Internship">Internship</option>
                  <option value="Appreciation">Appreciation</option>
                  <option value="Employment">Employment</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-ink uppercase tracking-wider mb-1.5">
                  Start Date (Optional)
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-line rounded-[8px] focus:outline-none focus:ring-2 focus:ring-accent bg-white"
                />
              </div>

              <div>
                <label className="block font-bold text-ink uppercase tracking-wider mb-1.5">
                  End Date (Optional)
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-line rounded-[8px] focus:outline-none focus:ring-2 focus:ring-accent bg-white"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Authorized Issuer Details */}
          <div className="space-y-3.5 pt-2">
            <span className="text-[11px] font-heading font-extrabold text-brand-mid uppercase tracking-wider flex items-center gap-1.5 border-b border-line pb-1">
              <UserCheck size={14} /> Authorized Signatory / Issuer
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-ink uppercase tracking-wider mb-1.5">
                  Issuer Name *
                </label>
                <input
                  type="text"
                  required
                  value={issuerName}
                  onChange={(e) => setIssuerName(e.target.value)}
                  placeholder="e.g. Zain Fatakdawala"
                  className="w-full px-3.5 py-2.5 text-sm border border-line rounded-[8px] focus:outline-none focus:ring-2 focus:ring-accent bg-white"
                />
              </div>

              <div>
                <label className="block font-bold text-ink uppercase tracking-wider mb-1.5">
                  Issuer Position / Title *
                </label>
                <input
                  type="text"
                  required
                  value={issuerTitle}
                  onChange={(e) => setIssuerTitle(e.target.value)}
                  placeholder="e.g. Director of Operations"
                  className="w-full px-3.5 py-2.5 text-sm border border-line rounded-[8px] focus:outline-none focus:ring-2 focus:ring-accent bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-ink uppercase tracking-wider mb-1.5">
                Issuer Email (Optional)
              </label>
              <input
                type="email"
                value={issuerEmail}
                onChange={(e) => setIssuerEmail(e.target.value)}
                placeholder="issuer@example.com"
                className="w-full px-3.5 py-2.5 text-sm border border-line rounded-[8px] focus:outline-none focus:ring-2 focus:ring-accent bg-white"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-line flex items-center justify-end gap-3">
            <Button type="button" variant="quiet" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> Issuing...
                </>
              ) : (
                <>
                  <PlusCircle size={16} /> Issue Certificate
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
