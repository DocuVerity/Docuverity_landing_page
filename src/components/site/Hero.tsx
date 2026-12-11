import React from 'react';
import { ArrowRight, ChevronRight, Check } from 'lucide-react';
import { Container } from '../layout/Container';
import { WorkflowPanel } from './WorkflowPanel';
import { hero } from '../../content';

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative ambient-apple-navy text-white py-16 sm:py-24 lg:py-28 overflow-hidden"
    >
      {/* Crisp dot grid */}
      <div
        className="absolute inset-0 dot-grid opacity-30 pointer-events-none"
        aria-hidden="true"
      />

      {/* Logo-inspired geometric glass document shapes */}
      <div
        className="absolute left-8 top-20 w-16 h-20 border border-white/20 rounded-2xl bg-white/[0.06] pointer-events-none hidden xl:block shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] animate-apple-float"
        aria-hidden="true"
      >
        <div className="absolute left-0 top-4 bottom-0 w-1.5 bg-[#1260F5]/80 rounded-bl-2xl" />
        <div className="absolute top-0 right-0 w-5 h-5 bg-[#0B2A50]/85 border-b border-l border-white/25 rounded-bl-lg" />
        <div className="p-2.5 pl-3.5 space-y-1.5 mt-4">
          <div className="w-8 h-1 bg-white/30 rounded" />
          <div className="w-10 h-1 bg-white/15 rounded" />
        </div>
      </div>

      <div
        className="absolute right-12 bottom-16 w-20 h-24 border border-white/20 rounded-2xl bg-white/[0.06] pointer-events-none hidden xl:block shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] animate-apple-float [animation-delay:2.6s]"
        aria-hidden="true"
      >
        <div className="absolute left-0 top-5 bottom-0 w-1.5 bg-[#1260F5]/80 rounded-bl-2xl" />
        <div className="absolute top-0 right-0 w-6 h-6 bg-[#0B2A50]/85 border-b border-l border-white/25 rounded-bl-lg" />
        <div className="p-3 pl-4 space-y-1.5 mt-5">
          <div className="w-10 h-1 bg-royal-400/50 rounded" />
          <div className="w-12 h-1 bg-white/20 rounded" />
          <div className="w-8 h-1 bg-white/15 rounded" />
        </div>
      </div>

      {/* Architectural D-inspired rings */}
      <div
        className="absolute -right-28 -top-28 w-[560px] h-[560px] border border-royal-400/15 rounded-full pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -right-14 -top-14 w-[400px] h-[400px] border border-royal-400/15 rounded-full pointer-events-none"
        aria-hidden="true"
      />

      <Container className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-12 lg:gap-10 items-center">
        <div className="flex flex-col items-start">
          {/* Eyebrow frosted pill */}
          <div className="hero-enter-1 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.09] border border-white/20 mb-5 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.24)]">
            <span className="w-1.5 h-1.5 rounded-full bg-royal-400" />
            <p className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-royal-300">
              {hero.eyebrow}
            </p>
          </div>

          <h1 className="hero-enter-2 font-heading text-3xl sm:text-5xl lg:text-[56px] font-extrabold text-white leading-[1.1] tracking-[-0.035em] mb-5">
            {hero.headline}
            <span className="logo-text-gradient inline-block">
              {hero.headlineHighlight}
            </span>
          </h1>

          <p className="hero-enter-3 text-sm sm:text-base text-blue-100/80 leading-relaxed max-w-xl mb-8 font-normal">
            {hero.description}
          </p>

          <div className="hero-enter-4 flex flex-col sm:flex-row gap-3.5 w-full sm:w-auto mb-10">
            <a
              href={hero.primaryAction.href}
              className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 min-h-[48px] rounded-full bg-gradient-to-r from-[#1260F5] via-[#0757E8] to-[#1260F5] text-white font-extrabold text-sm border border-royal-400/50 shadow-[0_2px_6px_rgba(7,17,31,0.2),inset_0_1px_0_rgba(255,255,255,0.38),0_10px_28px_rgba(18,96,245,0.45)] hover:shadow-[0_14px_36px_rgba(18,96,245,0.58),inset_0_1px_0_rgba(255,255,255,0.5)] btn-shine w-full sm:w-auto select-none tracking-tight"
            >
              {hero.primaryAction.label} <ArrowRight size={17} className="transition-transform duration-200 group-hover:translate-x-1" />
            </a>
            <a
              href={hero.secondaryAction.href}
              className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-full bg-white/[0.10] hover:bg-white/[0.16] text-white font-extrabold text-sm border border-white/25 hover:border-white/40 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.26)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985] transition-all duration-200 w-full sm:w-auto select-none tracking-tight"
            >
              {hero.secondaryAction.label} <ChevronRight size={17} className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
          </div>

          <div className="hero-enter-4 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 text-xs text-blue-100/80">
            {hero.assurances.map((assurance) => (
              <span key={assurance} className="inline-flex items-center gap-2">
                <span className="w-4 h-4 rounded-full bg-royal-500/35 text-royal-300 grid place-items-center flex-shrink-0 border border-royal-400/40">
                  <Check size={11} strokeWidth={2.5} />
                </span>
                <span className="font-medium">{assurance}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="hero-enter-5 w-full flex justify-center lg:justify-end relative">
          {/* Floating Apple Glass Chips */}
          <div
            className="absolute -top-4 -left-3 sm:-left-6 z-20 hidden sm:flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#092342]/80 backdrop-blur-md border border-white/25 text-white text-[11px] font-bold shadow-[0_12px_28px_rgba(4,10,22,0.45),inset_0_1px_0_rgba(255,255,255,0.28)] animate-apple-float"
            aria-hidden="true"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-beacon absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
            </span>
            <span className="text-royal-300">ISO-Ready Architecture</span>
          </div>

          <div
            className="absolute -bottom-4 -right-2 sm:-right-5 z-20 hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#092342]/80 backdrop-blur-md border border-white/25 text-white text-[11px] font-bold shadow-[0_12px_28px_rgba(4,10,22,0.45),inset_0_1px_0_rgba(255,255,255,0.28)] animate-apple-float [animation-delay:2.2s]"
            aria-hidden="true"
          >
            <span className="w-4 h-4 rounded-full bg-royal-500/40 text-royal-300 grid place-items-center">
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
