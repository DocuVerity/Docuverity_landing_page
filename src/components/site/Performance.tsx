import React from 'react';
import {
  Gauge,
  CheckCircle2,
  Files,
  Cpu,
  Clock,
  Repeat,
  ShieldCheck,
  TrendingUp,
  Minus,
} from 'lucide-react';
import { Container } from '../layout/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { performance } from '../../content';

const rowIcons = [Files, Cpu, Clock, Repeat, ShieldCheck, TrendingUp];

// Decorative relative comparison widths for visual meter (manual vs DocuVerity efficiency)
const rowMeterWidths: Array<{ manual: string; software: string }> = [
  { manual: '36%', software: '96%' },
  { manual: '34%', software: '94%' },
  { manual: '38%', software: '100%' },
  { manual: '48%', software: '96%' },
  { manual: '82%', software: '94%' },
  { manual: '44%', software: '96%' },
];

export const Performance: React.FC = () => {
  return (
    <section
      id="performance"
      className="py-16 sm:py-24 ambient-apple-navy text-white relative overflow-hidden"
    >
      {/* Subtle architectural dot grid */}
      <div className="absolute inset-0 dot-grid opacity-25 pointer-events-none" aria-hidden="true" />

      <Container className="relative z-10">
        <SectionHeading
          eyebrow={performance.heading.eyebrow}
          title={performance.heading.title}
          description={performance.heading.description}
          dark
        />

        {/* Desktop Interactive Apple Glass Matrix (>= 768px) */}
        <div className="hidden md:block rounded-[28px] apple-glass-dark p-5 lg:p-7 mb-8">
          {/* Column Headers */}
          <div className="grid grid-cols-[1.05fr_0.9fr_1.15fr] gap-4 px-4 pb-5 mb-3 border-b border-white/15 items-center">
            <div className="flex items-center gap-2.5 text-xs font-heading font-extrabold uppercase tracking-[0.12em] text-blue-200/75">
              <span className="w-7 h-7 rounded-lg bg-white/[0.08] border border-white/15 grid place-items-center text-royal-300">
                <Gauge size={14} />
              </span>
              <span>{performance.columns[0]}</span>
            </div>

            <div className="px-3 text-xs font-heading font-extrabold uppercase tracking-[0.12em] text-blue-200/60">
              {performance.columns[1]}
            </div>

            <div className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-[#1260F5]/30 via-[#0757E8]/25 to-[#1260F5]/20 border border-royal-400/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_6px_20px_rgba(18,96,245,0.22)] flex items-center gap-2.5 text-xs font-heading font-extrabold text-white">
              {/* Mini DocuVerity D-mark from logo */}
              <span className="w-6 h-6 rounded-md bg-white grid place-items-center p-1 flex-shrink-0 shadow-xs">
                <svg viewBox="20 0 224 240" className="w-full h-full" aria-hidden="true">
                  <path d="M39 78 Q39 66 51 66 H119 V230 H51 Q39 230 39 218 Z" fill="#1260F5" />
                  <path d="M76 22 Q76 10 88 10 H151 C195 10 225 40 225 83 V151 H111 Q76 151 76 116 Z" fill="#0B2A50" />
                  <path d="M76 22 L76 116 Q76 151 111 151 H177 L76 22 Z" fill="#FFFFFF" />
                  <path d="M177 151 H225 V83 C225 113 204 137 177 151 Z" fill="#071F3B" />
                </svg>
              </span>
              <span className="truncate">{performance.columns[2]}</span>
              <span className="ml-auto relative flex h-2 w-2 flex-shrink-0">
                <span className="animate-beacon absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
              </span>
            </div>
          </div>

          {/* Interactive Glass Comparison Strips */}
          <div className="space-y-3">
            {performance.comparisonRows.map(([measure, manual, software], idx) => {
              const Icon = rowIcons[idx] || Gauge;
              const meters = rowMeterWidths[idx] || { manual: '45%', software: '95%' };

              return (
                <div
                  key={measure}
                  className="grid grid-cols-[1.05fr_0.9fr_1.15fr] gap-4 items-center p-3.5 lg:px-4 rounded-[18px] bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] hover:border-white/20 transition-all duration-300 group hover:-translate-y-0.5"
                >
                  {/* Measure Column */}
                  <div className={`flex items-center gap-3.5 pr-2 stagger-${idx + 1} reveal-left`}>
                    <span className="w-10 h-10 rounded-[12px] bg-white/[0.08] border border-white/15 text-royal-300 grid place-items-center flex-shrink-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] group-hover:bg-gradient-to-br group-hover:from-[#1260F5] group-hover:to-[#0757E8] group-hover:text-white group-hover:border-royal-400/60 group-hover:scale-105 transition-all duration-200">
                      <Icon size={18} strokeWidth={2} />
                    </span>
                    <span className="font-heading text-sm font-bold text-white leading-snug">
                      {measure}
                    </span>
                  </div>

                  {/* Manual Verification Column */}
                  <div className={`px-3 py-2 flex flex-col gap-2 stagger-${idx + 1} reveal-left`}>
                    <div className="flex items-start gap-2 text-[13px] text-blue-100/65 font-medium leading-snug">
                      <Minus size={14} className="text-blue-200/40 flex-shrink-0 mt-0.5" />
                      <span>{manual}</span>
                    </div>
                    {/* Subtle visual baseline bar */}
                    <div className="h-1.5 w-full max-w-[160px] rounded-full bg-white/[0.07] overflow-hidden" aria-hidden="true">
                      <div
                        className="h-full rounded-full bg-blue-200/25 perf-bar-fill"
                        style={{ width: meters.manual }}
                      />
                    </div>
                  </div>

                  {/* DocuVerity Highlighted Liquid Glass Column */}
                  <div className={`p-3.5 rounded-[14px] bg-gradient-to-r from-[#1260F5]/20 via-[#0B2A50]/50 to-[#0757E8]/20 border border-royal-400/35 group-hover:border-royal-400/65 group-hover:from-[#1260F5]/30 group-hover:to-[#0757E8]/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] transition-all duration-200 flex flex-col gap-2 stagger-${idx + 1} reveal-right`}>
                    <div className="flex items-start gap-2.5 text-[13px] font-bold text-white leading-snug">
                      <CheckCircle2
                        size={16}
                        className="text-royal-300 flex-shrink-0 mt-0.5 group-hover:text-emerald-400 transition-colors"
                      />
                      <span>{software}</span>
                    </div>
                    {/* Vibrant visual comparison bar */}
                    <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden" aria-hidden="true">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#1260F5] via-[#4B89FA] to-[#93BAFD] perf-bar-fill"
                        style={{ width: meters.software }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile & Small Tablet Stacked Liquid Glass Cards (< 768px) */}
        <div className="md:hidden flex flex-col gap-4 mb-8">
          {performance.comparisonRows.map(([measure, manual, software], idx) => {
            const Icon = rowIcons[idx] || Gauge;
            const meters = rowMeterWidths[idx] || { manual: '45%', software: '95%' };

            return (
              <div
                key={measure}
                className={`p-5 rounded-[22px] apple-glass-dark stagger-${idx + 1} ${
                  idx % 2 === 0 ? 'reveal-left' : 'reveal-right'
                }`}
              >
                <div className="flex items-center gap-3 mb-4 pb-3 border-b border-white/15">
                  <span className="w-9 h-9 rounded-[11px] bg-white/10 border border-white/20 text-royal-300 grid place-items-center flex-shrink-0">
                    <Icon size={17} />
                  </span>
                  <h4 className="font-heading text-sm font-bold text-white m-0 leading-snug">
                    {measure}
                  </h4>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="p-3 rounded-[14px] bg-white/[0.04] border border-white/10">
                    <span className="text-blue-200/55 block text-[10px] font-bold uppercase tracking-wider mb-1">
                      {performance.columns[1]}
                    </span>
                    <span className="text-blue-100/80 font-medium block mb-2">{manual}</span>
                    <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden" aria-hidden="true">
                      <div
                        className="h-full rounded-full bg-blue-200/30 perf-bar-fill"
                        style={{ width: meters.manual }}
                      />
                    </div>
                  </div>

                  <div className="p-3.5 rounded-[14px] bg-gradient-to-r from-[#1260F5]/25 to-[#0757E8]/20 border border-royal-400/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
                    <span className="text-royal-300 block text-[10px] font-bold uppercase tracking-wider mb-1">
                      {performance.columns[2]}
                    </span>
                    <div className="flex items-start gap-2 mb-2">
                      <CheckCircle2 size={14} className="text-royal-300 flex-shrink-0 mt-0.5" />
                      <span className="text-white font-bold leading-snug">{software}</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden" aria-hidden="true">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#1260F5] via-[#4B89FA] to-[#93BAFD] perf-bar-fill"
                        style={{ width: meters.software }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tested Results Note */}
        <div className="p-5 sm:p-6 apple-glass-dark rounded-[22px] flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-royal-500/25 text-royal-300 grid place-items-center flex-shrink-0 border border-royal-400/35 mt-0.5">
            <Gauge size={20} aria-hidden="true" />
          </div>
          <p className="text-xs sm:text-[13px] text-blue-100/80 leading-relaxed m-0">
            <strong className="text-white font-bold">Based on tested operating results. </strong>
            {performance.note.replace('Based on tested operating results. ', '')}
          </p>
        </div>
      </Container>
    </section>
  );
};
