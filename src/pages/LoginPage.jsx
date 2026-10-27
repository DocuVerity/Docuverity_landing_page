import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Lock, Mail, ShieldCheck, ArrowRight, Loader2, KeyRound } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../lib/auth';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, profile, loading: authLoading } = useAuth();

  const searchParams = new URLSearchParams(location.search);
  const nextPath = searchParams.get('next');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  // Forgot password modal
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetLoading, setResetLoading] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);
  const [resetError, setResetError] = useState(null);

  // Redirect if already logged in
  useEffect(() => {
    if (!authLoading && user && profile) {
      if (nextPath) {
        navigate(nextPath, { replace: true });
      } else if (profile.role === 'admin') {
        navigate('/admin', { replace: true });
      } else {
        navigate('/my-certificates', { replace: true });
      }
    }
  }, [user, profile, authLoading, nextPath, navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (authError || !authData.user) {
        setErrorMessage(authError?.message || 'Invalid email or password.');
        setIsSubmitting(false);
        return;
      }

      // Fetch user profile role
      const { data: userProfile, error: profileError } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', authData.user.id)
        .maybeSingle();

      const role = userProfile?.role || 'member';

      if (nextPath) {
        navigate(nextPath, { replace: true });
      } else if (role === 'admin') {
        navigate('/admin', { replace: true });
      } else {
        navigate('/my-certificates', { replace: true });
      }
    } catch (err) {
      console.error('Login error:', err);
      setErrorMessage(err.message || 'An unexpected error occurred.');
      setIsSubmitting(false);
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setResetLoading(true);
    setResetError(null);
    setResetSuccess(false);

    try {
      const redirectTo = `${window.location.origin}/reset-password`;
      const { error } = await supabase.auth.resetPasswordForEmail(resetEmail.trim(), {
        redirectTo,
      });

      if (error) {
        setResetError(error.message);
      } else {
        setResetSuccess(true);
      }
    } catch (err) {
      setResetError(err.message || 'Failed to send password reset link.');
    } finally {
      setResetLoading(false);
    }
  };

  return (
    <div className="site-shell min-h-screen flex flex-col justify-between bg-[#F8FAFC]">
      <Header />

      <main className="container py-16 flex-1 flex items-center justify-center">
        <div className="w-full max-w-md">
          {/* Card */}
          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #DCE5F5',
              borderRadius: '16px',
              padding: '36px',
              boxShadow: '0 12px 36px rgba(16,42,76,.07)',
            }}
          >
            <div className="text-center mb-6">
              <span className="eyebrow" style={{ color: 'var(--copper)', display: 'block', marginBottom: '8px' }}>
                CREDENTIAL PORTAL
              </span>
              <h1 className="font-['Manrope'] text-2xl font-extrabold text-[#101B36] tracking-[-0.035em]">
                Sign in to DocuVerity
              </h1>
              <p className="text-xs text-[#465571] mt-1.5">
                Access your certificates or administration console.
              </p>
            </div>

            {errorMessage && (
              <div
                style={{
                  backgroundColor: '#FFF1F2',
                  border: '1px solid #FECDD3',
                  color: '#BE123C',
                  padding: '10px 14px',
                  borderRadius: '8px',
                  fontSize: '12px',
                  fontWeight: '500',
                  marginBottom: '18px',
                }}
              >
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#101B36] uppercase tracking-wider mb-1.5">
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
                    placeholder="name@company.com"
                    className="block w-full pl-9 pr-3 py-2.5 text-sm border border-[#DCE5F5] rounded-lg focus:ring-2 focus:ring-[#2563EB] focus:border-[#2563EB] bg-white text-[#101B36]"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-bold text-[#101B36] uppercase tracking-wider">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setResetEmail(email);
                      setShowForgotModal(true);
                    }}
                    className="text-xs font-semibold text-[#2563EB] hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Lock size={16} />
                  </div>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="block w-full pl-9 pr-3 py-2.5 text-sm border border-[#DCE5F5] rounded-lg focus:ring-2 focus:ring-[#2563EB] focus:border-[#2563EB] bg-white text-[#101B36]"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="button button-primary w-full"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    width: '100%',
                    padding: '12px',
                    fontSize: '14px',
                  }}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>Signing In...</span>
                    </>
                  ) : (
                    <>
                      <span>Sign In</span>
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>
              </div>
            </form>

            <div className="mt-6 pt-5 border-t border-[#DCE5F5] text-center">
              <p className="text-[11px] text-[#465571]">
                Only authorized accounts can log in. Member accounts are provisioned by your system administrator.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="fixed inset-0 z-50 bg-[#061847]/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '16px',
              padding: '28px',
              maxWidth: '420px',
              width: '100%',
              boxShadow: '0 20px 48px rgba(0,0,0,0.2)',
            }}
          >
            <div className="flex items-center gap-2 mb-3">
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
                  Reset Your Password
                </h3>
                <p className="text-xs text-[#465571]">Enter your registered email address.</p>
              </div>
            </div>

            {resetSuccess ? (
              <div
                style={{
                  backgroundColor: '#E8F7EE',
                  border: '1px solid #BBF7D0',
                  color: '#166534',
                  borderRadius: '10px',
                  padding: '14px',
                  fontSize: '12px',
                }}
                className="space-y-2 mt-4"
              >
                <p className="font-bold">Reset link sent!</p>
                <p>A password reset link has been emailed to <strong>{resetEmail}</strong>. Follow the instructions to choose a new password.</p>
                <button
                  type="button"
                  onClick={() => {
                    setShowForgotModal(false);
                    setResetSuccess(false);
                  }}
                  className="button button-primary w-full mt-3"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  Return to Sign In
                </button>
              </div>
            ) : (
              <form onSubmit={handleForgotPassword} className="space-y-4 mt-4">
                {resetError && (
                  <div className="p-2 rounded bg-red-50 text-red-700 text-xs border border-red-200">
                    {resetError}
                  </div>
                )}
                <div>
                  <label className="block text-xs font-bold text-[#101B36] uppercase tracking-wider mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="block w-full px-3 py-2 text-sm border border-[#DCE5F5] rounded-lg focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>
                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowForgotModal(false)}
                    className="button button-quiet"
                    style={{ fontSize: '13px' }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={resetLoading}
                    className="button button-primary"
                    style={{ fontSize: '13px' }}
                  >
                    {resetLoading ? 'Sending...' : 'Send Reset Link'}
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

