import React, { useEffect, useState } from 'react';
import { Check } from 'lucide-react';

export interface ScanLoaderProps {
  onSiteReveal?: () => void;
  onComplete?: () => void;
}

export const ScanLoader: React.FC<ScanLoaderProps> = ({
  onSiteReveal,
  onComplete,
}) => {
  const [phase, setPhase] = useState<'scanning' | 'verified' | 'exiting' | 'done'>('scanning');

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setPhase('verified');
      onSiteReveal?.();
      const t = window.setTimeout(() => {
        setPhase('done');
        onComplete?.();
      }, 220);
      return () => window.clearTimeout(t);
    }

    let cancelled = false;
    const minScanMs = 1450;
    const startTime = performance.now();

    const waitForLoad = new Promise<void>((resolve) => {
      if (document.readyState === 'complete') {
        resolve();
      } else {
        window.addEventListener('load', () => resolve(), { once: true });
      }
    });

    const waitMinScan = new Promise<void>((resolve) => {
      const elapsed = performance.now() - startTime;
      const remaining = Math.max(0, minScanMs - elapsed);
      window.setTimeout(resolve, remaining);
    });

    let exitTimer: number | undefined;
    let doneTimer: number | undefined;

    Promise.all([waitForLoad, waitMinScan]).then(() => {
      if (cancelled) return;
      setPhase('verified');
      onSiteReveal?.();

      exitTimer = window.setTimeout(() => {
        if (cancelled) return;
        setPhase('exiting');
      }, 850);

      doneTimer = window.setTimeout(() => {
        if (cancelled) return;
        setPhase('done');
        onComplete?.();
      }, 1250);
    });

    return () => {
      cancelled = true;
      if (exitTimer) window.clearTimeout(exitTimer);
      if (doneTimer) window.clearTimeout(doneTimer);
    };
  }, [onSiteReveal, onComplete]);

  if (phase === 'done') return null;

  const isVerified = phase === 'verified' || phase === 'exiting';

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center ambient-apple-navy transition-all duration-[400ms] ${
        phase === 'exiting' ? 'opacity-0 scale-[1.015] pointer-events-none' : 'opacity-100'
      }`}
      role="status"
      aria-live="polite"
      aria-label={isVerified ? 'Verified' : 'Scanning document'}
    >
      {/* Architectural dot grid */}
      <div className="absolute inset-0 dot-grid opacity-30 pointer-events-none" aria-hidden="true" />

      {/* Center Apple Liquid Glass Scanner Card */}
      <div className="relative z-10 w-[264px] sm:w-[296px] rounded-[26px] p-7 apple-glass-dark flex flex-col items-center text-center">
        {/* Document Silhouette (Logo geometry inspired) */}
        <div
          className={`relative w-[92px] h-[112px] rounded-[14px] overflow-hidden border transition-all duration-300 mb-5 ${
            isVerified
              ? 'bg-royal-500/20 border-royal-400/70 shadow-[0_0_28px_rgba(18,96,245,0.4)]'
              : 'bg-white/[0.06] border-white/20'
          }`}
        >
          {/* Logo-style blue side accent bar */}
          <div
            className="absolute left-0 top-4 bottom-0 w-2 bg-gradient-to-b from-[#1260F5] to-[#0757E8]"
            aria-hidden="true"
          />

          {/* Folded top-right wedge */}
          <div
            className="absolute top-0 right-0 w-7 h-7 bg-[#0B2A50] border-b border-l border-white/20 rounded-bl-[10px]"
            aria-hidden="true"
          />

          {/* Document content lines */}
          <div className="p-4 pt-6 pl-5 space-y-2.5">
            <div
              className={`h-2 w-10 rounded-full transition-colors duration-300 ${
                isVerified ? 'bg-royal-300' : 'bg-white/30'
              }`}
            />
            <div
              className={`h-1.5 w-14 rounded-full transition-colors duration-300 ${
                isVerified ? 'bg-white/60' : 'bg-white/20'
              }`}
            />
            <div
              className={`h-1.5 w-12 rounded-full transition-colors duration-300 ${
                isVerified ? 'bg-white/60' : 'bg-white/15'
              }`}
            />
            <div
              className={`h-1.5 w-9 rounded-full transition-colors duration-300 ${
                isVerified ? 'bg-royal-400/80' : 'bg-white/15'
              }`}
            />
          </div>

          {/* Scanning Laser Beam */}
          {phase === 'scanning' && (
            <div
              className="absolute left-0 right-0 top-1 pointer-events-none animate-scan-sweep"
              aria-hidden="true"
            >
              <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#60A5FA] to-transparent shadow-[0_0_12px_2px_rgba(18,96,245,0.9)]" />
              <div className="h-6 w-full bg-gradient-to-b from-[#1260F5]/30 to-transparent" />
            </div>
          )}

          {/* Verified Checkmark Overlay */}
          {isVerified && (
            <div className="absolute inset-0 bg-navy-950/45 flex items-center justify-center animate-check-in">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#1260F5] to-[#0757E8] border border-white/50 text-white grid place-items-center shadow-[0_0_24px_rgba(18,96,245,0.7)]">
                <Check size={22} strokeWidth={3} />
              </div>
            </div>
          )}
        </div>

        {/* Status Text */}
        <div className="min-h-[34px] flex items-center justify-center">
          {!isVerified ? (
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.07] border border-white/15 text-xs font-semibold text-blue-100/85 tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-royal-400 animate-pulse" />
              <span>Scanning document...</span>
            </div>
          ) : (
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/50 text-sm font-heading font-extrabold text-white tracking-tight shadow-[0_0_20px_rgba(16,185,129,0.25)] animate-check-in">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Verified</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
