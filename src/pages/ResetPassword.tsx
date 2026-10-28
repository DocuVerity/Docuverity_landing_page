import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, Lock, CheckCircle2, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Container } from '../components/layout/Container';
import { Button } from '../components/ui/Button';

export const ResetPassword: React.FC = () => {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      const { error: updateError } = await supabase.auth.updateUser({ password });
      if (updateError) throw updateError;
      setSuccess(true);
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to update password.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFD] flex flex-col justify-between">
      <header className="bg-white border-b border-line py-4">
        <Container className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="w-9 h-9 bg-brand text-white rounded-[8px] grid place-items-center">
              <ShieldCheck size={20} strokeWidth={2} />
            </span>
            <span className="font-heading font-extrabold text-base text-ink tracking-tight">
              DocuVerity
            </span>
          </Link>
        </Container>
      </header>

      <main className="py-12 sm:py-20 px-4 flex items-center justify-center">
        <div className="w-full max-w-[420px] bg-white border border-line rounded-[16px] shadow-card p-6 sm:p-8">
          <div className="text-center mb-6">
            <h1 className="font-heading text-2xl font-extrabold text-ink tracking-tight">
              Create New Password
            </h1>
            <p className="text-xs text-muted mt-1.5">
              Enter your new password below to secure your account.
            </p>
          </div>

          {success ? (
            <div className="p-4 bg-success-pale border border-[#BBF7D0] text-[#166534] rounded-[10px] text-center text-xs space-y-2">
              <CheckCircle2 size={24} className="mx-auto text-success" />
              <p className="font-bold text-sm">Password Updated Successfully</p>
              <p>Redirecting to login...</p>
            </div>
          ) : (
            <form onSubmit={handleUpdate} className="space-y-4 text-xs">
              {error && (
                <div className="p-3 bg-danger-pale border border-[#FECDD3] text-danger rounded-[8px] font-medium">
                  {error}
                </div>
              )}

              <div>
                <label className="block font-bold text-ink uppercase tracking-wider mb-1.5">
                  New Password
                </label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 6 characters"
                    className="w-full pl-10 pr-3 py-2.5 text-sm border border-line rounded-[8px] focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-ink uppercase tracking-wider mb-1.5">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    className="w-full pl-10 pr-3 py-2.5 text-sm border border-line rounded-[8px] focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
              </div>

              <Button
                type="submit"
                variant="primary"
                disabled={loading}
                className="w-full mt-2"
              >
                {loading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" /> Saving...
                  </>
                ) : (
                  'Update Password'
                )}
              </Button>
            </form>
          )}
        </div>
      </main>

      <footer className="py-6 text-center text-xs text-muted border-t border-line bg-white">
        © {new Date().getFullYear()} DocuVerity. All rights reserved.
      </footer>
    </div>
  );
};
export default ResetPassword;
