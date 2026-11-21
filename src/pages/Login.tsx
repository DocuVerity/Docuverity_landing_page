import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { ShieldCheck, Mail, Lock, ArrowRight, Loader2, X } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../auth/AuthProvider';
import { Container } from '../components/layout/Container';
import { Button } from '../components/ui/Button';
import { BrandLogo } from '../components/ui/BrandLogo';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, profile, loading: authLoading } = useAuth();

  const searchParams = new URLSearchParams(location.search);
  const nextPath = searchParams.get('next');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Forgot Password modal
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetLoading, setResetLoading] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);
  const [resetError, setResetError] = useState<string | null>(null);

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

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error || !data.user) {
        setErrorMessage(error?.message || 'Invalid email or password.');
        setIsSubmitting(false);
        return;
      }

      const { data: userProfile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', data.user.id)
        .maybeSingle();

      const role = userProfile?.role || 'member';

      if (nextPath) {
        navigate(nextPath, { replace: true });
      } else if (role === 'admin') {
        navigate('/admin', { replace: true });
      } else {
        navigate('/my-certificates', { replace: true });
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'An error occurred during sign in.';
      setErrorMessage(msg);
      setIsSubmitting(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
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
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to send reset link.';
      setResetError(msg);
    } finally {
      setResetLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-soft via-white to-soft flex flex-col justify-between relative overflow-hidden">
      {/* Background aurora glow */}
      <div
        className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-royal-500/10 rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-line py-3.5 sticky top-0 z-40">
        <Container className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5" aria-label="DocuVerity home">
            <BrandLogo height={36} />
          </Link>
          <Link
            to="/"
            className="text-xs font-bold text-royal-600 hover:text-royal-500 transition-colors"
          >
            ← Back to Home
          </Link>
        </Container>
      </header>

      {/* Main card */}
      <main className="py-12 sm:py-20 px-4 flex items-center justify-center relative z-10">
        <div className="w-full max-w-[420px] bg-white/95 backdrop-blur-xl border border-line rounded-[18px] shadow-[0_20px_50px_rgba(10,31,68,0.10)] p-7 sm:p-9">
          <div className="text-center mb-6">
            <span className="text-[10px] font-heading font-extrabold text-royal-600 uppercase tracking-[0.14em] px-3 py-1 bg-royal-50 border border-royal-200 rounded-full inline-block mb-3">
              DocuVerity Access
            </span>
            <h1 className="font-heading text-2xl font-extrabold text-ink tracking-tight">
              Sign In
            </h1>
            <p className="text-xs text-muted mt-1.5 font-normal">
              Access your certificates or administration console.
            </p>
          </div>

          {errorMessage && (
            <div className="p-3 mb-5 bg-danger-pale border border-[#FECDD3] text-danger rounded-[10px] text-xs font-medium">
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4 text-xs">
            <div>
              <label className="block font-bold text-ink uppercase tracking-wider mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full pl-10 pr-3.5 py-2.5 text-sm border border-line rounded-[10px] focus:outline-none focus:ring-2 focus:ring-royal-500/40 focus:border-royal-400 bg-white text-ink"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block font-bold text-ink uppercase tracking-wider">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setResetEmail(email);
                    setShowForgotModal(true);
                  }}
                  className="text-xs font-semibold text-royal-600 hover:underline cursor-pointer"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-3.5 py-2.5 text-sm border border-line rounded-[10px] focus:outline-none focus:ring-2 focus:ring-royal-500/40 focus:border-royal-400 bg-white text-ink"
                />
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              disabled={isSubmitting}
              className="w-full mt-3 min-h-[46px]"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> Signing In...
                </>
              ) : (
                <>
                  Sign In <ArrowRight size={16} />
                </>
              )}
            </Button>
          </form>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-xs text-muted border-t border-line bg-white">
        © {new Date().getFullYear()} DocuVerity. All rights reserved.
      </footer>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="fixed inset-0 z-50 bg-brand-deep/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-[14px] border border-line shadow-card-hover p-6 w-full max-w-sm text-xs">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-heading font-extrabold text-base text-ink">
                Reset Password
              </h3>
              <button
                type="button"
                onClick={() => setShowForgotModal(false)}
                className="p-1 rounded text-muted hover:text-ink"
              >
                <X size={16} />
              </button>
            </div>

            {resetSuccess ? (
              <div>
                <p className="text-muted leading-relaxed mb-4">
                  Password reset link has been sent to <strong>{resetEmail}</strong>. Please check your inbox.
                </p>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => setShowForgotModal(false)}
                  className="w-full"
                >
                  Done
                </Button>
              </div>
            ) : (
              <form onSubmit={handleForgotPassword} className="space-y-4">
                <p className="text-muted leading-relaxed">
                  Enter your email address and we will send you a link to reset your password.
                </p>
                {resetError && (
                  <div className="p-2.5 bg-danger-pale border border-[#FECDD3] text-danger rounded-[6px]">
                    {resetError}
                  </div>
                )}
                <input
                  type="email"
                  required
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full px-3 py-2 text-sm border border-line rounded-[8px] focus:outline-none focus:ring-2 focus:ring-accent"
                />
                <Button
                  type="submit"
                  variant="primary"
                  disabled={resetLoading}
                  className="w-full"
                >
                  {resetLoading ? 'Sending...' : 'Send Reset Link'}
                </Button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
export default Login;
