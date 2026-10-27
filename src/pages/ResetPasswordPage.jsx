import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, CheckCircle2, ArrowRight, Loader2, KeyRound } from 'lucide-react';
import { supabase } from '../lib/supabase';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function ResetPasswordPage() {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    setError(null);

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);

    try {
      const { error: updateError } = await supabase.auth.updateUser({
        password: password,
      });

      if (updateError) {
        setError(updateError.message);
      } else {
        setSuccess(true);
        setTimeout(() => {
          navigate('/login');
        }, 2500);
      }
    } catch (err) {
      setError(err.message || 'Failed to update password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="site-shell min-h-screen flex flex-col justify-between bg-[#F8FAFC]">
      <Header />

      <main className="container py-16 flex-1 flex items-center justify-center">
        <div className="w-full max-w-md">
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
                SECURITY UPDATE
              </span>
              <h1 className="font-['Manrope'] text-2xl font-extrabold text-[#101B36] tracking-[-0.035em]">
                Set New Password
              </h1>
              <p className="text-xs text-[#465571] mt-1.5">
                Enter your new account password below.
              </p>
            </div>

            {success ? (
              <div
                style={{
                  backgroundColor: '#E8F7EE',
                  border: '1px solid #BBF7D0',
                  color: '#166534',
                  borderRadius: '10px',
                  padding: '20px',
                  textAlign: 'center',
                }}
                className="space-y-3"
              >
                <CheckCircle2 size={32} className="mx-auto text-emerald-600" />
                <h3 className="font-['Manrope'] text-base font-bold text-slate-900">
                  Password Updated Successfully!
                </h3>
                <p className="text-xs text-slate-600">
                  Your password has been reset. Redirecting you to the sign in page...
                </p>
              </div>
            ) : (
              <form onSubmit={handleUpdatePassword} className="space-y-4">
                {error && (
                  <div
                    style={{
                      backgroundColor: '#FFF1F2',
                      border: '1px solid #FECDD3',
                      color: '#BE123C',
                      padding: '10px 14px',
                      borderRadius: '8px',
                      fontSize: '12px',
                      fontWeight: '500',
                    }}
                  >
                    {error}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-[#101B36] uppercase tracking-wider mb-1.5">
                    New Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Lock size={16} />
                    </div>
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="block w-full pl-9 pr-3 py-2.5 text-sm border border-[#DCE5F5] rounded-lg focus:ring-2 focus:ring-[#2563EB] bg-white text-[#101B36]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#101B36] uppercase tracking-wider mb-1.5">
                    Confirm New Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Lock size={16} />
                    </div>
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="block w-full pl-9 pr-3 py-2.5 text-sm border border-[#DCE5F5] rounded-lg focus:ring-2 focus:ring-[#2563EB] bg-white text-[#101B36]"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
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
                    {loading ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        <span>Updating Password...</span>
                      </>
                    ) : (
                      <>
                        <span>Update Password</span>
                        <ArrowRight size={16} />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

