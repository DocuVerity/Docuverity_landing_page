import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import {
  Award,
  User,
  Calendar,
  Briefcase,
  Tag,
  Loader2,
  ArrowRight,
  Plus,
  Sparkles,
  ChevronLeft
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { generateCertificateId } from '../lib/idGenerator';
import Header from '../components/Header';
import Footer from '../components/Footer';

const CERTIFICATE_TYPES = [
  'Completion',
  'Appreciation',
  'Internship',
  'Achievement',
  'Excellence',
  'Participation',
];

export default function AdminNewCertificatePage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialUserId = searchParams.get('userId') || '';
  const initialName = searchParams.get('name') || '';

  const [members, setMembers] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState(initialUserId);
  const [recipientName, setRecipientName] = useState(initialName);
  const [role, setRole] = useState('');
  const [type, setType] = useState('Completion');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    supabase
      .from('profiles')
      .select('*')
      .order('full_name', { ascending: true })
      .then(({ data }) => {
        if (data) {
          setMembers(data);
          if (initialUserId && !recipientName) {
            const m = data.find((member) => member.id === initialUserId);
            if (m) setRecipientName(m.full_name);
          }
        }
      });
  }, [initialUserId, recipientName]);

  const handleMemberSelect = (userId) => {
    setSelectedUserId(userId);
    const m = members.find((member) => member.id === userId);
    if (m) {
      setRecipientName(m.full_name);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedUserId) {
      setError('Please select a member account.');
      return;
    }
    if (!recipientName.trim()) {
      setError('Please provide the name to appear on the certificate.');
      return;
    }
    if (!role.trim()) {
      setError('Please provide the role or title.');
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      // Generate ID with retry loop (Section 5)
      let inserted = null;
      let lastInsertError = null;

      for (let attempt = 0; attempt < 5; attempt++) {
        const candidateId = generateCertificateId();

        const { data, error: insertError } = await supabase
          .from('certificates')
          .insert({
            id: candidateId,
            user_id: selectedUserId,
            name: recipientName.trim(),
            role: role.trim(),
            type,
            start_date: startDate || null,
            end_date: endDate || null,
            revoked: false,
          })
          .select()
          .single();

        if (!insertError && data) {
          inserted = data;
          break;
        } else {
          lastInsertError = insertError;
        }
      }

      if (!inserted) {
        throw new Error(lastInsertError?.message || 'Failed to issue certificate after multiple ID attempts.');
      }

      // Redirect directly to generated certificate preview (Section 7)
      navigate(`/admin/certificate/${inserted.id}`);
    } catch (err) {
      setError(err.message || 'An error occurred while issuing certificate.');
      setSubmitting(false);
    }
  };

  return (
    <div className="site-shell min-h-screen flex flex-col justify-between bg-[#F8FAFC]">
      <Header />

      <main className="container py-10 flex-1 max-w-3xl mx-auto">
        <div className="mb-6 flex items-center justify-between">
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#465571] hover:text-[#101B36] transition-colors"
          >
            <ChevronLeft size={16} />
            <span>Back to Certificate Registry</span>
          </Link>
        </div>

        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid #DCE5F5',
            borderRadius: '16px',
            boxShadow: '0 12px 36px rgba(16,42,76,.07)',
            overflow: 'hidden',
          }}
        >
          {/* Top Panel Banner */}
          <div
            style={{
              backgroundColor: 'var(--forest-deep)',
              color: '#FFFFFF',
              padding: '28px 32px',
            }}
            className="flex items-center justify-between"
          >
            <div>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  padding: '3px 10px',
                  backgroundColor: 'rgba(37,99,235,0.25)',
                  color: '#93C5FD',
                  borderRadius: '14px',
                  fontSize: '11px',
                  fontWeight: '700',
                  textTransform: 'uppercase',
                  marginBottom: '8px',
                }}
              >
                <Sparkles size={13} /> New Verified Credential
              </span>
              <h1 className="font-['Manrope'] text-2xl font-extrabold text-white tracking-[-0.035em]">
                Issue Official Certificate
              </h1>
              <p className="text-xs text-blue-100/80 mt-1">
                Creates a tamper-evident certificate with an instant QR verification code.
              </p>
            </div>
          </div>

          {error && (
            <div
              style={{
                backgroundColor: '#FFF1F2',
                border: '1px solid #FECDD3',
                color: '#BE123C',
                padding: '12px 18px',
                margin: '20px 32px 0',
                borderRadius: '8px',
                fontSize: '12px',
                fontWeight: '600',
              }}
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            {/* Member Dropdown */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-[#101B36] uppercase tracking-wider">
                  Select Member Account <span className="text-red-500">*</span>
                </label>
                <Link
                  to="/admin/members"
                  className="text-xs font-bold text-[#2563EB] hover:underline inline-flex items-center gap-1"
                >
                  <Plus size={14} /> Create New Member Shortcut
                </Link>
              </div>
              <select
                required
                value={selectedUserId}
                onChange={(e) => handleMemberSelect(e.target.value)}
                className="block w-full px-3 py-2.5 text-sm border border-[#DCE5F5] rounded-lg focus:ring-2 focus:ring-[#2563EB] bg-white text-[#101B36]"
              >
                <option value="">-- Choose Member --</option>
                {members.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.full_name} ({m.email})
                  </option>
                ))}
              </select>
              <p className="text-[11px] text-[#465571] mt-1">
                Certificate will immediately appear in this member's authenticated portal.
              </p>
            </div>

            {/* Name on Certificate */}
            <div>
              <label className="block text-xs font-bold text-[#101B36] uppercase tracking-wider mb-1.5">
                Name on Certificate <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <User size={16} />
                </div>
                <input
                  type="text"
                  required
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="e.g. Alex Johnson"
                  className="block w-full pl-9 pr-3 py-2.5 text-sm border border-[#DCE5F5] rounded-lg focus:ring-2 focus:ring-[#2563EB] font-bold text-[#101B36]"
                />
              </div>
              <p className="text-[11px] text-[#465571] mt-1">
                Prefilled from member account; can be customized with middle initial or credentials.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Role */}
              <div>
                <label className="block text-xs font-bold text-[#101B36] uppercase tracking-wider mb-1.5">
                  Role / Title <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Briefcase size={16} />
                  </div>
                  <input
                    type="text"
                    required
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="e.g. Web Developer Intern"
                    className="block w-full pl-9 pr-3 py-2.5 text-sm border border-[#DCE5F5] rounded-lg focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>
              </div>

              {/* Type */}
              <div>
                <label className="block text-xs font-bold text-[#101B36] uppercase tracking-wider mb-1.5">
                  Certificate Type <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Tag size={16} />
                  </div>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="block w-full pl-9 pr-3 py-2.5 text-sm border border-[#DCE5F5] rounded-lg focus:ring-2 focus:ring-[#2563EB] bg-white text-[#101B36]"
                  >
                    {CERTIFICATE_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Dates */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-[#101B36] uppercase tracking-wider mb-1.5">
                  Start Date <span className="text-[#465571] font-normal lowercase">(optional)</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Calendar size={16} />
                  </div>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="block w-full pl-9 pr-3 py-2.5 text-sm border border-[#DCE5F5] rounded-lg focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#101B36] uppercase tracking-wider mb-1.5">
                  End Date <span className="text-[#465571] font-normal lowercase">(optional)</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Calendar size={16} />
                  </div>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="block w-full pl-9 pr-3 py-2.5 text-sm border border-[#DCE5F5] rounded-lg focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#DCE5F5] flex items-center justify-end gap-3">
              <Link to="/admin" className="button button-quiet" style={{ fontSize: '13px' }}>
                Cancel
              </Link>
              <button
                type="submit"
                disabled={submitting}
                className="button button-primary"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '13px',
                }}
              >
                {submitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>Issuing Credential...</span>
                  </>
                ) : (
                  <>
                    <Award size={16} />
                    <span>Generate & Issue Certificate</span>
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}

