import React, { useState, useEffect } from 'react';
import { X, UserPlus, Save, Loader2 } from 'lucide-react';
import { Button } from '../ui/Button';
import { TeamMember, MemberType, MemberStatus } from '../../types/team';

export interface TeamMemberFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: Partial<TeamMember>) => Promise<void>;
  initialMember?: TeamMember | null;
}

const DEPARTMENTS = [
  'Engineering',
  'AI / Machine Learning',
  'Design & UI/UX',
  'Product',
  'Marketing',
  'Operations & QA',
  'Research',
];

export const TeamMemberFormModal: React.FC<TeamMemberFormModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialMember,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('');
  const [department, setDepartment] = useState('Engineering');
  const [type, setType] = useState<MemberType>('Intern');
  const [status, setStatus] = useState<MemberStatus>('Active');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [location, setLocation] = useState('Remote');
  const [mentor, setMentor] = useState('');
  const [notes, setNotes] = useState('');

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (initialMember) {
      setFullName(initialMember.full_name || '');
      setEmail(initialMember.email || '');
      setPhone(initialMember.phone || '');
      setRole(initialMember.role || '');
      setDepartment(initialMember.department || 'Engineering');
      setType(initialMember.type || 'Intern');
      setStatus(initialMember.status || 'Active');
      setStartDate(initialMember.start_date || '');
      setEndDate(initialMember.end_date || '');
      setLocation(initialMember.location || 'Remote');
      setMentor(initialMember.mentor || '');
      setNotes(initialMember.notes || '');
    } else {
      setFullName('');
      setEmail('');
      setPhone('');
      setRole('');
      setDepartment('Engineering');
      setType('Intern');
      setStatus('Active');
      setStartDate('');
      setEndDate('');
      setLocation('Remote');
      setMentor('');
      setNotes('');
    }
    setError(null);
  }, [initialMember, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim()) {
      setError('Full name is required.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('A valid email address is required.');
      return;
    }
    if (!role.trim()) {
      setError('Role or designation is required.');
      return;
    }

    setSaving(true);
    try {
      await onSave({
        id: initialMember?.id,
        full_name: fullName.trim(),
        email: email.trim(),
        phone: phone.trim() || undefined,
        role: role.trim(),
        department,
        type,
        status,
        start_date: startDate || undefined,
        end_date: endDate || undefined,
        location: location.trim() || 'Remote',
        mentor: mentor.trim() || undefined,
        notes: notes.trim() || undefined,
      });
      onClose();
    } catch (err) {
      setError((err as Error).message || 'Failed to save member details.');
    } finally {
      setSaving(false);
    }
  };

  const isEditing = Boolean(initialMember && !initialMember.id?.startsWith('cert-import-'));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/50 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-[16px] max-w-xl w-full border border-line shadow-2xl overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="px-6 py-5 border-b border-line flex items-center justify-between bg-[#FAFBFD]">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-[10px] bg-accent-pale text-accent grid place-items-center">
              {isEditing ? <Save size={20} /> : <UserPlus size={20} />}
            </span>
            <div>
              <h2 className="font-heading font-extrabold text-lg text-ink">
                {isEditing ? 'Edit Team Member Details' : 'Add Employee or Intern'}
              </h2>
              <p className="text-xs text-muted">
                Track employment, contact information, role, and tenure.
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

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          {error && (
            <div className="p-3 bg-danger-pale border border-[#FECDD3] text-danger rounded-[8px] text-xs font-semibold">
              {error}
            </div>
          )}

          {/* Personal Info */}
          <div className="space-y-4">
            <h3 className="text-xs font-heading font-bold text-ink uppercase tracking-wider">
              1. Basic & Contact Information
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-ink mb-1">
                  Full Name <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sarah Jenkins"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3 py-2 text-xs sm:text-sm border border-line rounded-[8px] focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-ink mb-1">
                  Email Address <span className="text-danger">*</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. sarah.jenkins@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 text-xs sm:text-sm border border-line rounded-[8px] focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-ink mb-1">
                  Phone Number (Optional)
                </label>
                <input
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2 text-xs sm:text-sm border border-line rounded-[8px] focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-ink mb-1">
                  Work Mode / Location
                </label>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3 py-2 text-xs sm:text-sm border border-line rounded-[8px] focus:outline-none focus:ring-2 focus:ring-accent bg-white"
                >
                  <option value="Remote">Remote</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="In-Office">In-Office</option>
                </select>
              </div>
            </div>
          </div>

          {/* Role & Classification */}
          <div className="space-y-4 pt-3 border-t border-line">
            <h3 className="text-xs font-heading font-bold text-ink uppercase tracking-wider">
              2. Role & Department
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-ink mb-1">
                  Role / Title <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Software Engineering Intern"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-3 py-2 text-xs sm:text-sm border border-line rounded-[8px] focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-ink mb-1">Department</label>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full px-3 py-2 text-xs sm:text-sm border border-line rounded-[8px] focus:outline-none focus:ring-2 focus:ring-accent bg-white"
                >
                  {DEPARTMENTS.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-ink mb-1">Category</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as MemberType)}
                  className="w-full px-3 py-2 text-xs sm:text-sm border border-line rounded-[8px] focus:outline-none focus:ring-2 focus:ring-accent bg-white"
                >
                  <option value="Intern">Intern</option>
                  <option value="Full-time">Full-time Employee</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Contractor">Contractor / Freelancer</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-ink mb-1">Status</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as MemberStatus)}
                  className="w-full px-3 py-2 text-xs sm:text-sm border border-line rounded-[8px] focus:outline-none focus:ring-2 focus:ring-accent bg-white"
                >
                  <option value="Active">Active (Ongoing)</option>
                  <option value="Completed">Completed / Alumni</option>
                  <option value="Upcoming">Upcoming</option>
                </select>
              </div>
            </div>
          </div>

          {/* Timeline & Tenure */}
          <div className="space-y-4 pt-3 border-t border-line">
            <h3 className="text-xs font-heading font-bold text-ink uppercase tracking-wider">
              3. Tenure & Supervision
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-ink mb-1">Start Date</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-3 py-2 text-xs sm:text-sm border border-line rounded-[8px] focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-ink mb-1">
                  End Date (or Expected Completion)
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full px-3 py-2 text-xs sm:text-sm border border-line rounded-[8px] focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-ink mb-1">
                Mentor / Reporting Supervisor (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. Alex Rivera, Lead Architect"
                value={mentor}
                onChange={(e) => setMentor(e.target.value)}
                className="w-full px-3 py-2 text-xs sm:text-sm border border-line rounded-[8px] focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-ink mb-1">
                Internal Notes & Performance Evaluation (Optional)
              </label>
              <textarea
                rows={2}
                placeholder="Add private evaluation notes, project assignments, or stipend details..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-3 py-2 text-xs sm:text-sm border border-line rounded-[8px] focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
          </div>

          {/* Footer Actions */}
          <div className="pt-4 border-t border-line flex items-center justify-end gap-3">
            <Button type="button" variant="quiet" onClick={onClose} disabled={saving}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" disabled={saving}>
              {saving ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> Saving...
                </>
              ) : isEditing ? (
                'Save Changes'
              ) : (
                'Add Member'
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

