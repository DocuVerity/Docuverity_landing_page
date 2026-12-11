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
      className="apple-glass-dark rounded-[24px] w-full max-w-[480px] mx-auto text-white transition-transform duration-300 hover:scale-[1.012]"
      aria-label="Claim verification workflow overview"
    >
      {/* Top Header */}
      <div className="p-5 sm:p-6 bg-white/[0.05] border-b border-white/15 flex items-start justify-between gap-3">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-royal-300 block mb-1">
            {workflowPanel.kicker}
          </span>
          <h2 className="font-heading text-lg sm:text-xl font-extrabold text-white leading-tight m-0">
            {workflowPanel.heading}
          </h2>
        </div>
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold bg-white/10 text-royal-200 border border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] flex-shrink-0">
          <span className="relative flex h-2 w-2">
            <span className="animate-beacon absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
          </span>
          {workflowPanel.status}
        </span>
      </div>

      {/* Stages Body */}
      <div className="p-5 sm:p-6">
        <div className="flex flex-col gap-3.5 relative">
          {/* Vertical connecting line */}
          <div
            className="absolute left-[22px] top-6 bottom-6 w-[2px] bg-gradient-to-b from-royal-400 via-[#1260F5] to-royal-300/60 z-0"
            aria-hidden="true"
          />

          {workflowPanel.stages.map((stage, idx) => {
            const Icon = stageIcons[idx];

            return (
              <div
                key={stage.title}
                className="relative z-10 flex items-center justify-between gap-3 p-3.5 rounded-[16px] apple-glass-subtile group cursor-default"
              >
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-[12px] bg-gradient-to-br from-[#1260F5]/80 to-[#0B2A50]/90 border border-white/25 grid place-items-center text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] flex-shrink-0 group-hover:scale-105 transition-transform duration-200">
                    <Icon size={19} strokeWidth={2} />
                  </span>
                  <div className="flex flex-col">
                    <strong className="text-[13px] font-bold text-white leading-snug group-hover:text-royal-300 transition-colors">
                      {stage.title}
                    </strong>
                    <small className="text-[11px] text-blue-100/70">
                      {stage.detail}
                    </small>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-emerald-400 flex-shrink-0 group-hover:scale-110 transition-transform duration-200">
                  <CheckCircle2 size={19} strokeWidth={2.2} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 py-3.5 bg-white/[0.04] border-t border-white/15 flex items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2.5 text-blue-100/75">
          <span className="w-7 h-7 rounded-full bg-white/10 text-royal-300 grid place-items-center flex-shrink-0 border border-white/20">
            <SlidersHorizontal size={14} strokeWidth={2.2} />
          </span>
          <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2">
            <strong className="text-white font-bold">{workflowPanel.footerTitle}</strong>
            <span className="hidden sm:inline text-white/30">•</span>
            <span className="text-[11px] text-blue-100/70">{workflowPanel.footerDetail}</span>
          </div>
        </div>
        <ChevronRight size={16} className="text-white/50 flex-shrink-0" />
      </div>
    </div>
  );
};
