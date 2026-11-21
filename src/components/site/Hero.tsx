import React from 'react';
import { ArrowRight, ChevronRight, Check } from 'lucide-react';
import { Container } from '../layout/Container';
import { WorkflowPanel } from './WorkflowPanel';
import { hero } from '../../content';

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950 text-white py-16 sm:py-24 lg:py-28 overflow-hidden"
    >
      {/* Animated Aurora / Radial glow */}
      <div
        className="absolute top-0 right-0 w-[700px] h-[700px] bg-royal-500/20 rounded-full blur-[120px] pointer-events-none animate-aurora -mr-48 -mt-48"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-royal-600/15 rounded-full blur-[140px] pointer-events-none -ml-40 -mb-40"
        aria-hidden="true"
      />

      {/* Subtle Dot Grid with linear gradient fade mask */}
      <div
        className="absolute inset-0 dot-grid opacity-35 pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
        aria-hidden="true"
      />

      {/* Floating decorative folded-corner document shapes */}
      <div
        className="absolute left-8 top-20 w-16 h-20 border border-white/10 rounded-lg bg-white/[0.02] backdrop-blur-sm pointer-events-none hidden xl:block animate-float"
        aria-hidden="true"
      >
        <div className="absolute top-0 right-0 w-5 h-5 bg-royal-500/20 border-b border-l border-white/20 rounded-bl" />
        <div className="p-2 space-y-1.5 mt-4">
          <div className="w-8 h-1 bg-white/20 rounded" />
          <div className="w-10 h-1 bg-white/10 rounded" />
        </div>
      </div>
      <div
        className="absolute right-12 bottom-16 w-20 h-24 border border-white/10 rounded-lg bg-white/[0.02] backdrop-blur-sm pointer-events-none hidden xl:block animate-float [animation-delay:3s]"
        aria-hidden="true"
      >
        <div className="absolute top-0 right-0 w-6 h-6 bg-royal-400/20 border-b border-l border-white/20 rounded-bl" />
        <div className="p-2.5 space-y-1.5 mt-5">
          <div className="w-10 h-1 bg-royal-400/30 rounded" />
          <div className="w-12 h-1 bg-white/10 rounded" />
          <div className="w-8 h-1 bg-white/10 rounded" />
        </div>
      </div>

      {/* Decorative concentric rings */}
      <div
        className="absolute -right-28 -top-28 w-[580px] h-[580px] border border-royal-400/10 rounded-full pointer-events-none animate-drift"
        aria-hidden="true"
      />
      <div
        className="absolute -right-14 -top-14 w-[420px] h-[420px] border border-royal-400/10 rounded-full pointer-events-none animate-drift-reverse"
        aria-hidden="true"
      />

      <Container className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-8 items-center">
        <div className="flex flex-col items-start">
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-royal-500/15 border border-royal-400/25 mb-4 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-royal-400 animate-pulse" />
            <p className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-royal-300">
              {hero.eyebrow}
            </p>
          </div>

          <h1 className="font-heading text-3xl sm:text-5xl lg:text-[54px] font-extrabold text-white leading-[1.12] tracking-[-0.035em] mb-5">
            {hero.headline}
            <span className="shimmer-headline inline-block">
              {hero.headlineHighlight}
            </span>
          </h1>

          <p className="text-sm sm:text-base text-blue-100/75 leading-relaxed max-w-xl mb-8 font-normal">
            {hero.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-3.5 w-full sm:w-auto mb-10">
            <a
              href={hero.primaryAction.href}
              className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 min-h-[48px] rounded-full bg-gradient-to-r from-royal-600 via-royal-500 to-royal-600 bg-[length:200%_auto] text-white font-extrabold text-sm border border-royal-400/40 shadow-[0_1px_2px_rgba(10,31,68,0.15),inset_0_1px_0_rgba(255,255,255,0.32),0_6px_24px_rgba(37,99,235,0.4)] hover:shadow-[0_10px_32px_rgba(37,99,235,0.55),inset_0_1px_0_rgba(255,255,255,0.45),0_0_0_1px_rgba(37,99,235,0.5)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985] transition-all btn-shine w-full sm:w-auto select-none tracking-tight"
            >
              {hero.primaryAction.label} <ArrowRight size={17} className="transition-transform duration-200 group-hover:translate-x-1" />
            </a>
            <a
              href={hero.secondaryAction.href}
              className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-full bg-white/10 hover:bg-white/15 text-white font-extrabold text-sm border border-white/20 hover:border-white/35 backdrop-blur-md shadow-[0_1px_2px_rgba(0,0,0,0.1),inset_0_1px_0_rgba(255,255,255,0.18)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.3)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985] transition-all w-full sm:w-auto select-none tracking-tight"
            >
              {hero.secondaryAction.label} <ChevronRight size={17} className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 text-xs text-blue-100/70">
            {hero.assurances.map((assurance) => (
              <span key={assurance} className="inline-flex items-center gap-2">
                <span className="w-4 h-4 rounded-full bg-royal-500/30 text-royal-300 grid place-items-center flex-shrink-0 border border-royal-400/30">
                  <Check size={11} strokeWidth={2.5} />
                </span>
                <span className="font-medium">{assurance}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="w-full flex justify-center lg:justify-end relative">
          {/* Decorative floating verified chip */}
          <div
            className="absolute -top-5 -left-4 sm:-left-8 z-20 hidden sm:flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-navy-900/90 border border-royal-400/40 text-white text-[11px] font-bold shadow-[0_12px_32px_rgba(0,0,0,0.45)] backdrop-blur-md animate-float hover:scale-105 transition-transform"
            aria-hidden="true"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-beacon absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-royal-300">ISO-Ready Architecture</span>
          </div>

          <div
            className="absolute -bottom-5 -right-2 sm:-right-6 z-20 hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy-900/90 border border-royal-400/40 text-white text-[11px] font-bold shadow-[0_12px_32px_rgba(0,0,0,0.45)] backdrop-blur-md animate-float [animation-delay:2.5s] hover:scale-105 transition-transform"
            aria-hidden="true"
          >
            <span className="w-4 h-4 rounded-full bg-royal-500/30 text-royal-300 grid place-items-center">
              <Check size={11} strokeWidth={2.5} />
            </span>
            <span className="text-blue-100">API Verified</span>
          </div>

          <WorkflowPanel />
        </div>
      </Container>
    </section>
  );
};
