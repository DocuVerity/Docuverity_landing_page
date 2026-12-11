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
      className="glass-panel-light rounded-[20px] overflow-hidden w-full max-w-[480px] mx-auto text-ink transition-transform duration-300 hover:scale-[1.01]"
      aria-label="Claim verification workflow overview"
    >
      {/* Top Header */}
      <div className="p-5 sm:p-6 bg-white/60 border-b border-white/80 flex items-start justify-between gap-3">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-royal-600 block mb-1">
            {workflowPanel.kicker}
          </span>
          <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink leading-tight m-0">
            {workflowPanel.heading}
          </h2>
        </div>
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold bg-royal-50/90 text-royal-600 border border-royal-200/80 shadow-xs flex-shrink-0">
          <span className="relative flex h-2 w-2">
            <span className="animate-beacon absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          {workflowPanel.status}
        </span>
      </div>

      {/* Stages Body */}
      <div className="p-5 sm:p-6 bg-white/35">
        <div className="flex flex-col gap-3.5 relative">
          {/* Vertical connecting line */}
          <div
            className="absolute left-[21px] top-6 bottom-6 w-[2px] bg-gradient-to-b from-royal-500 via-royal-400 to-royal-300 z-0"
            aria-hidden="true"
          />

          {workflowPanel.stages.map((stage, idx) => {
            const Icon = stageIcons[idx];

            return (
              <div
                key={stage.title}
                className="relative z-10 flex items-center justify-between gap-3 p-3.5 rounded-[14px] bg-white/80 border border-white shadow-[0_2px_12px_rgba(9,35,66,0.05),inset_0_1px_0_rgba(255,255,255,1)] hover:border-royal-300 hover:bg-white transition-colors duration-200 group cursor-default"
              >
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-[10px] bg-gradient-to-br from-royal-50 to-white border border-royal-100 grid place-items-center text-royal-600 shadow-xs flex-shrink-0 group-hover:scale-105 group-hover:border-royal-400 transition-transform duration-200">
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
                <div className="flex items-center gap-1 text-emerald-600 flex-shrink-0 group-hover:scale-110 transition-transform duration-200">
                  <CheckCircle2 size={19} strokeWidth={2.2} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 py-3.5 bg-white/60 border-t border-white/80 flex items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2.5 text-muted">
          <span className="w-7 h-7 rounded-full bg-royal-50 text-royal-600 grid place-items-center flex-shrink-0 border border-royal-100">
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
