'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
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
import { Profile } from '@/types/database';

interface CreateCertificateFormProps {
  members: Profile[];
}

const CERTIFICATE_TYPES = [
  'Completion',
  'Appreciation',
  'Internship',
  'Achievement',
  'Excellence',
  'Participation',
];

function CreateCertificateInner({ members }: CreateCertificateFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialUserId = searchParams.get('userId') || '';
  const initialName = searchParams.get('name') || '';

  const [selectedUserId, setSelectedUserId] = useState(initialUserId);
  const [recipientName, setRecipientName] = useState(initialName);
  const [role, setRole] = useState('');
  const [type, setType] = useState('Completion');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // If initialUserId changes or members load, prefill name
  useEffect(() => {
    if (selectedUserId) {
      const member = members.find((m) => m.id === selectedUserId);
      if (member && !recipientName) {
        setRecipientName(member.full_name);
      }
    }
  }, [selectedUserId, members, recipientName]);

  const handleMemberChange = (userId: string) => {
    setSelectedUserId(userId);
    const member = members.find((m) => m.id === userId);
    if (member) {
      setRecipientName(member.full_name);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUserId) {
      setError('Please select a member.');
      return;
    }
    if (!recipientName.trim()) {
      setError('Please enter the recipient name on the certificate.');
      return;
    }
    if (!role.trim()) {
      setError('Please enter the recipient role / title.');
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch('/api/admin/certificates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: selectedUserId,
          name: recipientName.trim(),
          role: role.trim(),
          type,
          start_date: startDate || null,
          end_date: endDate || null,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to issue certificate');
      }

      // Redirect directly to the generated certificate preview page
      router.push(`/admin/certificate/${data.certificate.id}`);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : String(err));
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6 flex items-center justify-between">
        <Link
          href="/admin"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-navy-900 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Certificate List</span>
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
        {/* Banner */}
        <div className="bg-navy-900 px-6 sm:px-8 py-6 text-white flex items-center justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-gold-500/20 text-gold-300 text-xs font-semibold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5 text-gold-400" />
              New Credential
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-playfair text-white">
              Issue Official Certificate
            </h2>
            <p className="text-xs text-slate-300 mt-0.5">
              Generate a tamper-proof credential with a cryptographic verification QR code.
            </p>
          </div>
          <div className="hidden sm:flex w-12 h-12 rounded-xl bg-gold-500 text-navy-950 items-center justify-center font-playfair font-bold text-xl shadow-md">
            ❖
          </div>
        </div>

        {error && (
          <div className="m-6 mb-0 p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
          {/* Member Selection */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
                Select Member Account <span className="text-rose-500">*</span>
              </label>
              <Link
                href="/admin/members"
                className="text-xs font-semibold text-navy-800 hover:text-navy-950 inline-flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Create New Member Shortcut</span>
              </Link>
            </div>
            <select
              required
              value={selectedUserId}
              onChange={(e) => handleMemberChange(e.target.value)}
              className="block w-full px-3 py-2.5 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-navy-900 focus:border-navy-900 bg-white text-slate-900 font-medium"
            >
              <option value="">-- Choose Member --</option>
              {members.map((member) => (
                <option key={member.id} value={member.id}>
                  {member.full_name} ({member.email})
                </option>
              ))}
            </select>
            <p className="text-[11px] text-slate-400 mt-1">
              The certificate will be linked to this member and immediately visible in their portal.
            </p>
          </div>

          {/* Name Printed on Certificate */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
              Name on Certificate <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <User className="w-4 h-4" />
              </div>
              <input
                type="text"
                required
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder="e.g. Alex M. Johnson"
                className="block w-full pl-9 pr-3 py-2.5 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-navy-900 focus:border-navy-900 font-semibold text-slate-900"
              />
            </div>
            <p className="text-[11px] text-slate-400 mt-1">
              Prefilled from member name. Can be customized with middle initial or preferred title.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Role / Title */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Role / Title <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Briefcase className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  required
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="e.g. Full Stack Developer Intern"
                  className="block w-full pl-9 pr-3 py-2.5 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-navy-900 focus:border-navy-900 text-slate-900"
                />
              </div>
            </div>

            {/* Type */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Certificate Type <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Tag className="w-4 h-4" />
                </div>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="block w-full pl-9 pr-3 py-2.5 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-navy-900 focus:border-navy-900 bg-white text-slate-900 font-medium"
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
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Start Date <span className="text-slate-400 lowercase font-normal">(optional)</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Calendar className="w-4 h-4" />
                </div>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="block w-full pl-9 pr-3 py-2.5 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-navy-900 text-slate-900"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                End Date <span className="text-slate-400 lowercase font-normal">(optional)</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Calendar className="w-4 h-4" />
                </div>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="block w-full pl-9 pr-3 py-2.5 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-navy-900 text-slate-900"
                />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
            <Link
              href="/admin"
              className="px-4 py-2.5 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-navy-900 text-white rounded-lg text-sm font-semibold hover:bg-navy-800 transition-all shadow-md active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-gold-400" />
                  <span>Issuing Certificate...</span>
                </>
              ) : (
                <>
                  <Award className="w-4 h-4 text-gold-400" />
                  <span>Generate & Issue Certificate</span>
                  <ArrowRight className="w-4 h-4 text-gold-400" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function CreateCertificateForm({ members }: CreateCertificateFormProps) {
  return (
    <Suspense fallback={<div className="p-8 text-center text-slate-500">Loading form...</div>}>
      <CreateCertificateInner members={members} />
    </Suspense>
  );
}

