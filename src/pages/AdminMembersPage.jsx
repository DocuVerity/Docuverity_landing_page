import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  UserPlus,
  KeyRound,
  Copy,
  Check,
  RefreshCw,
  Award,
  Search,
  CheckCircle2,
  Lock,
  Mail,
  User,
  ChevronLeft
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import Header from '../components/Header';
import Footer from '../components/Footer';

function generateRandomPassword(length = 10) {
  const chars = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789!@#$%';
  let password = '';
  for (let i = 0; i < length; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return password;
}

export default function AdminMembersPage() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  // Create member modal
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [tempPassword, setTempPassword] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const [createError, setCreateError] = useState(null);

  // Success credentials modal
  const [createdCredentials, setCreatedCredentials] = useState(null);
  const [copiedCredentials, setCopiedCredentials] = useState(false);

  // Reset password modal
  const [resetTargetUser, setResetTargetUser] = useState(null);
  const [newPassword, setNewPassword] = useState('');
  const [isResetting, setIsResetting] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(null);
  const [resetError, setResetError] = useState(null);

  const fetchMembers = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data) {
        setMembers(data);
      }
    } catch (err) {
      console.error('Error fetching members:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const handleOpenCreateModal = () => {
    setFullName('');
    setEmail('');
    setTempPassword(generateRandomPassword(10));
    setCreateError(null);
    setShowCreateModal(true);
  };

  const handleCreateMember = async (e) => {
    e.preventDefault();
    setIsCreating(true);
    setCreateError(null);

    try {
      // 1. Invoke Supabase Edge Function 'create-member' (Section 6)
      const { data, error: functionError } = await supabase.functions.invoke('create-member', {
        body: {
          action: 'create',
          full_name: fullName.trim(),
          email: email.trim(),
          password: tempPassword,
        },
      });

      if (functionError) {
        throw new Error(functionError.message || 'Edge function execution failed');
      }

      if (data?.error) {
        throw new Error(data.error);
      }

      await fetchMembers();
      setShowCreateModal(false);

      const siteUrl = import.meta.env.VITE_SITE_URL || window.location.origin;
      setCreatedCredentials({
        name: fullName.trim(),
        email: email.trim(),
        password: tempPassword,
        siteUrl: `${siteUrl}/login`,
      });
    } catch (err) {
      console.error('Create member error:', err);
      setCreateError(
        err.message || 'Failed to create member. Ensure the create-member Edge Function is deployed in Supabase.'
      );
    } finally {
      setIsCreating(false);
    }
  };

  const handleCopyCredentials = async () => {
    if (!createdCredentials) return;
    const textToCopy = `DocuVerity Member Portal Credentials:
Portal URL: ${createdCredentials.siteUrl}
Email: ${createdCredentials.email}
Temporary Password: ${createdCredentials.password}

Please log in and update your password under your profile settings.`;

    await navigator.clipboard.writeText(textToCopy);
    setCopiedCredentials(true);
    setTimeout(() => setCopiedCredentials(false), 2500);
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (!resetTargetUser) return;
    setIsResetting(true);
    setResetError(null);
    setResetSuccess(null);

    try {
      // Call Edge function with reset-password action
      const { data, error: functionError } = await supabase.functions.invoke('create-member', {
        body: {
          action: 'reset-password',
          userId: resetTargetUser.id,
          newPassword: newPassword,
        },
      });

      if (functionError) throw new Error(functionError.message);
      if (data?.error) throw new Error(data.error);

      setResetSuccess(newPassword);
    } catch (err) {
      setResetError(err.message || 'Failed to reset password.');
    } finally {
      setIsResetting(false);
    }
  };

  const filteredMembers = members.filter(
    (m) =>
      m.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="site-shell min-h-screen flex flex-col justify-between bg-[#F8FAFC]">
      <Header />

      <main className="container py-10 flex-1">
        <div className="mb-6 flex items-center justify-between">
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#465571] hover:text-[#101B36] transition-colors"
          >
            <ChevronLeft size={16} />
            <span>Back to Certificate Registry</span>
          </Link>
        </div>

        {/* Title Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <span className="eyebrow" style={{ color: 'var(--copper)' }}>
              USER MANAGEMENT
            </span>
            <h1 className="font-['Manrope'] text-3xl font-extrabold text-[#101B36] tracking-[-0.035em]">
              Organization Members
            </h1>
            <p className="text-xs text-[#465571] mt-1">
              Create member accounts for interns and employees, manage roles, and reset credentials.
            </p>
          </div>

          <button
            onClick={handleOpenCreateModal}
            className="button button-primary"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
          >
            <UserPlus size={16} /> Create New Member
          </button>
        </div>

        {/* Search */}
        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid #DCE5F5',
            borderRadius: '12px',
            padding: '16px',
            marginBottom: '20px',
          }}
          className="flex justify-between items-center"
        >
          <div className="relative w-full sm:w-80">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Search size={16} />
            </div>
            <input
              type="text"
              placeholder="Search members by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-9 pr-3 py-2 text-sm border border-[#DCE5F5] rounded-lg focus:ring-2 focus:ring-[#2563EB]"
            />
          </div>
          <span className="text-xs text-[#465571] font-semibold">
            Total Members: {members.length}
          </span>
        </div>

        {/* Members Table */}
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
              Loading members...
            </div>
          ) : filteredMembers.length === 0 ? (
            <div className="p-16 text-center">
              <Users size={36} className="mx-auto text-slate-300 mb-2" />
              <h4 className="font-['Manrope'] font-bold text-[#101B36]">No members found</h4>
              <p className="text-xs text-[#465571] mt-1">
                {searchTerm ? 'No members match your search.' : 'Click "Create New Member" to add your first member.'}
              </p>
            </div>
          ) : (
            <div className="comparison-scroll">
              <table className="comparison-table">
                <thead>
                  <tr>
                    <th scope="col">Full Name</th>
                    <th scope="col">Email Address</th>
                    <th scope="col">Role</th>
                    <th scope="col">Joined Date</th>
                    <th scope="col" style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMembers.map((member) => {
                    const joinedDate = new Date(member.created_at).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    });

                    return (
                      <tr key={member.id}>
                        <th scope="row">
                          <span style={{ fontWeight: '700', color: 'var(--ink)' }}>
                            {member.full_name}
                          </span>
                        </th>
                        <td>{member.email}</td>
                        <td>
                          <span
                            style={{
                              display: 'inline-block',
                              padding: '2px 8px',
                              borderRadius: '10px',
                              fontSize: '11px',
                              fontWeight: '700',
                              backgroundColor: member.role === 'admin' ? '#E7EEFF' : '#F3F7FF',
                              color: member.role === 'admin' ? '#082B78' : '#465571',
                            }}
                          >
                            {member.role}
                          </span>
                        </td>
                        <td>{joinedDate}</td>
                        <td style={{ textAlign: 'right' }}>
                          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                            <Link
                              to={`/admin/new?userId=${member.id}&name=${encodeURIComponent(member.full_name)}`}
                              className="button button-quiet"
                              style={{ padding: '6px 10px', fontSize: '12px' }}
                              title="Issue certificate for this member"
                            >
                              <Award size={14} className="text-[#2563EB]" />
                              <span>Issue Cert</span>
                            </Link>

                            <button
                              onClick={() => {
                                setResetTargetUser(member);
                                setNewPassword(generateRandomPassword(10));
                                setResetError(null);
                                setResetSuccess(null);
                              }}
                              className="button button-quiet"
                              style={{ padding: '6px 10px', fontSize: '12px' }}
                              title="Reset member password"
                            >
                              <KeyRound size={14} />
                              <span>Reset Password</span>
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

      {/* Modal 1: Create New Member */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-[#061847]/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '16px',
              padding: '28px',
              maxWidth: '440px',
              width: '100%',
              boxShadow: '0 20px 48px rgba(0,0,0,0.2)',
            }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div
                style={{
                  width: '38px',
                  height: '38px',
                  backgroundColor: '#E7EEFF',
                  color: '#082B78',
                  borderRadius: '10px',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <UserPlus size={20} />
              </div>
              <div>
                <h3 className="font-['Manrope'] text-base font-extrabold text-[#101B36]">
                  Create New Member
                </h3>
                <p className="text-xs text-[#465571]">Provision an account for an intern or employee.</p>
              </div>
            </div>

            {createError && (
              <div className="mb-4 p-2.5 rounded bg-red-50 text-red-700 text-xs border border-red-200">
                {createError}
              </div>
            )}

            <form onSubmit={handleCreateMember} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#101B36] uppercase tracking-wider mb-1">
                  Full Name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <User size={16} />
                  </div>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Alex Johnson"
                    className="block w-full pl-9 pr-3 py-2 text-sm border border-[#DCE5F5] rounded-lg focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#101B36] uppercase tracking-wider mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Mail size={16} />
                  </div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="block w-full pl-9 pr-3 py-2 text-sm border border-[#DCE5F5] rounded-lg focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-bold text-[#101B36] uppercase tracking-wider">
                    Temporary Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setTempPassword(generateRandomPassword(10))}
                    className="text-xs text-[#2563EB] font-bold inline-flex items-center gap-1"
                  >
                    <RefreshCw size={12} /> Generate
                  </button>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Lock size={16} />
                  </div>
                  <input
                    type="text"
                    required
                    value={tempPassword}
                    onChange={(e) => setTempPassword(e.target.value)}
                    className="block w-full pl-9 pr-3 py-2 font-mono text-sm border border-[#DCE5F5] rounded-lg focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>
                <p className="text-[11px] text-[#465571] mt-1">
                  Email will be automatically pre-confirmed so they can sign in immediately.
                </p>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#DCE5F5]">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="button button-quiet"
                  style={{ fontSize: '13px' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isCreating}
                  className="button button-primary"
                  style={{ fontSize: '13px' }}
                >
                  {isCreating ? 'Creating Account...' : 'Create Member'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal 2: Copy Login Credentials */}
      {createdCredentials && (
        <div className="fixed inset-0 z-50 bg-[#061847]/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '16px',
              padding: '28px',
              maxWidth: '440px',
              width: '100%',
              boxShadow: '0 20px 48px rgba(0,0,0,0.2)',
            }}
          >
            <div className="text-center mb-4">
              <CheckCircle2 size={36} className="mx-auto text-emerald-600 mb-2" />
              <h3 className="font-['Manrope'] text-lg font-bold text-[#101B36]">
                Member Account Created!
              </h3>
              <p className="text-xs text-[#465571]">
                Share these login details with <strong>{createdCredentials.name}</strong>.
              </p>
            </div>

            <div className="bg-[#F8FAFC] border border-[#DCE5F5] rounded-xl p-4 space-y-2 font-mono text-xs text-[#101B36]">
              <div>
                <span className="text-[10px] uppercase font-sans text-slate-400 block font-bold">Portal URL</span>
                <span className="font-bold text-[#082B78]">{createdCredentials.siteUrl}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase font-sans text-slate-400 block font-bold">Login Email</span>
                <span className="font-semibold">{createdCredentials.email}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase font-sans text-slate-400 block font-bold">Temporary Password</span>
                <span className="font-bold text-amber-900 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 inline-block">
                  {createdCredentials.password}
                </span>
              </div>
            </div>

            <div className="mt-5 space-y-2">
              <button
                onClick={handleCopyCredentials}
                className="button button-primary w-full"
                style={{ width: '100%', justifyContent: 'center', display: 'flex', gap: '8px' }}
              >
                {copiedCredentials ? (
                  <>
                    <Check size={16} /> Copied to Clipboard!
                  </>
                ) : (
                  <>
                    <Copy size={16} /> Copy Login Details
                  </>
                )}
              </button>

              <button
                onClick={() => setCreatedCredentials(null)}
                className="button button-quiet w-full"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal 3: Reset Member Password */}
      {resetTargetUser && (
        <div className="fixed inset-0 z-50 bg-[#061847]/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '16px',
              padding: '28px',
              maxWidth: '440px',
              width: '100%',
              boxShadow: '0 20px 48px rgba(0,0,0,0.2)',
            }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div
                style={{
                  width: '38px',
                  height: '38px',
                  backgroundColor: '#E7EEFF',
                  color: '#082B78',
                  borderRadius: '10px',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <KeyRound size={20} />
              </div>
              <div>
                <h3 className="font-['Manrope'] text-base font-extrabold text-[#101B36]">
                  Reset Member Password
                </h3>
                <p className="text-xs text-[#465571]">
                  Target: {resetTargetUser.full_name} ({resetTargetUser.email})
                </p>
              </div>
            </div>

            {resetError && (
              <div className="mb-4 p-2.5 rounded bg-red-50 text-red-700 text-xs border border-red-200">
                {resetError}
              </div>
            )}

            {resetSuccess ? (
              <div className="bg-[#E8F7EE] border border-[#BBF7D0] rounded-xl p-4 text-xs text-emerald-900 space-y-3">
                <div className="flex items-center gap-2 font-bold">
                  <CheckCircle2 size={16} className="text-emerald-600" />
                  <span>Password Reset Successfully!</span>
                </div>
                <p>New temporary password for {resetTargetUser.full_name}:</p>
                <div className="font-mono bg-white p-2.5 rounded border border-emerald-300 font-bold text-slate-900 select-all">
                  {resetSuccess}
                </div>
                <button
                  type="button"
                  onClick={() => setResetTargetUser(null)}
                  className="button button-primary w-full"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleResetPassword} className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-bold text-[#101B36] uppercase tracking-wider">
                      New Temporary Password
                    </label>
                    <button
                      type="button"
                      onClick={() => setNewPassword(generateRandomPassword(10))}
                      className="text-xs text-[#2563EB] font-bold inline-flex items-center gap-1"
                    >
                      <RefreshCw size={12} /> Regenerate
                    </button>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Lock size={16} />
                    </div>
                    <input
                      type="text"
                      required
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="block w-full pl-9 pr-3 py-2 font-mono text-sm border border-[#DCE5F5] rounded-lg focus:ring-2 focus:ring-[#2563EB]"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#DCE5F5]">
                  <button
                    type="button"
                    onClick={() => setResetTargetUser(null)}
                    className="button button-quiet"
                    style={{ fontSize: '13px' }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isResetting}
                    className="button button-primary"
                    style={{ fontSize: '13px' }}
                  >
                    {isResetting ? 'Updating...' : 'Set Password'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

