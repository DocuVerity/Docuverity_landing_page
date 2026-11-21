import React from 'react';
import {
  FileText,
  ScanText,
  BadgeCheck,
  CheckCircle2,
  SlidersHorizontal,
  ChevronRight,
} from 'lucide-react';
import { workflowPanel } from '../../content';

const stageIcons = [FileText, ScanText, BadgeCheck];

export const WorkflowPanel: React.FC = () => {
  return (
    <div
      className="bg-white/95 backdrop-blur-xl rounded-[18px] border border-white/60 shadow-[0_24px_64px_rgba(6,14,36,0.35),0_0_0_1px_rgba(255,255,255,0.15)] overflow-hidden w-full max-w-[480px] mx-auto text-ink transition-transform duration-300 hover:scale-[1.01] hover:shadow-[0_32px_72px_rgba(6,14,36,0.45)]"
      aria-label="Claim verification workflow overview"
    >
      {/* Top Header */}
      <div className="p-5 sm:p-6 bg-gradient-to-b from-[#F8FAFD] to-white border-b border-line flex items-start justify-between gap-3">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-royal-600 block mb-1">
            {workflowPanel.kicker}
          </span>
          <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink leading-tight m-0">
            {workflowPanel.heading}
          </h2>
        </div>
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold bg-royal-50 text-royal-600 border border-royal-200/80 shadow-xs flex-shrink-0">
          <span className="relative flex h-2 w-2">
            <span className="animate-beacon absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          {workflowPanel.status}
        </span>
      </div>

      {/* Stages Body */}
      <div className="p-5 sm:p-6 bg-white">
        <div className="flex flex-col gap-3.5 relative">
          {/* Vertical connecting line */}
          <div
            className="absolute left-[21px] top-6 bottom-6 w-[2px] bg-gradient-to-b from-royal-400 via-royal-500 to-royal-300 z-0"
            aria-hidden="true"
          />

          {workflowPanel.stages.map((stage, idx) => {
            const Icon = stageIcons[idx];
            const pulseClass =
              idx === 0
                ? 'animate-stage-pulse-1'
                : idx === 1
                ? 'animate-stage-pulse-2'
                : 'animate-stage-pulse-3';

            return (
              <div
                key={stage.title}
                className={`relative z-10 flex items-center justify-between gap-3 p-3.5 rounded-[12px] bg-soft/70 border border-line/80 hover:border-royal-300 hover:bg-soft hover:shadow-card transition-all duration-300 group cursor-default ${pulseClass}`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-[10px] bg-white border border-line grid place-items-center text-royal-600 shadow-sm flex-shrink-0 group-hover:scale-105 group-hover:border-royal-400 group-hover:shadow-[0_4px_12px_rgba(37,99,235,0.2)] transition-all">
                    <Icon size={19} strokeWidth={2} />
                  </span>
                  <div className="flex flex-col">
                    <strong className="text-[13px] font-bold text-ink leading-snug group-hover:text-royal-600 transition-colors">
                      {stage.title}
                    </strong>
                    <small className="text-[11px] text-muted">
                      {stage.detail}
                    </small>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-emerald-600 flex-shrink-0 group-hover:scale-110 transition-transform">
                  <CheckCircle2 size={19} strokeWidth={2.2} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 py-3.5 bg-gradient-to-b from-white to-[#F8FAFD] border-t border-line flex items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2.5 text-muted">
          <span className="w-7 h-7 rounded-full bg-royal-50 text-royal-600 grid place-items-center flex-shrink-0">
            <SlidersHorizontal size={14} strokeWidth={2.2} />
          </span>
          <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2">
            <strong className="text-ink font-bold">{workflowPanel.footerTitle}</strong>
            <span className="hidden sm:inline text-line">•</span>
            <span className="text-[11px] text-muted">{workflowPanel.footerDetail}</span>
          </div>
        </div>
        <ChevronRight size={16} className="text-muted/60 flex-shrink-0" />
      </div>
    </div>
  );
};
