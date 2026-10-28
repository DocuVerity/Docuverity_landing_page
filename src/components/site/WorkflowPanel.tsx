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
      className="bg-white rounded-[14px] border border-line shadow-[0_20px_50px_rgba(6,24,71,0.22)] overflow-hidden w-full max-w-[480px] mx-auto text-ink"
      aria-label="Claim verification workflow overview"
    >
      <div className="p-5 sm:p-6 bg-[#FAFBFD] border-b border-line flex items-start justify-between gap-3">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-brand-mid block mb-1">
            {workflowPanel.kicker}
          </span>
          <h2 className="font-heading text-lg sm:text-xl font-extrabold text-ink leading-tight m-0">
            {workflowPanel.heading}
          </h2>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-accent-pale text-accent border border-accent/20 flex-shrink-0">
          <span className="w-2 h-2 rounded-full bg-accent" />
          {workflowPanel.status}
        </span>
      </div>

      <div className="p-5 sm:p-6">
        <div className="flex flex-col gap-4 relative">
          <div
            className="absolute left-[19px] top-6 bottom-6 w-[2px] bg-line z-0"
            aria-hidden="true"
          />

          {workflowPanel.stages.map((stage, idx) => {
            const Icon = stageIcons[idx];
            return (
              <div
                key={stage.title}
                className="relative z-10 flex items-center justify-between gap-3 p-3 rounded-[10px] bg-soft border border-line/60"
              >
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-[8px] bg-white border border-line grid place-items-center text-brand flex-shrink-0">
                    <Icon size={19} strokeWidth={1.8} />
                  </span>
                  <div className="flex flex-col">
                    <strong className="text-[13px] font-bold text-ink leading-snug">
                      {stage.title}
                    </strong>
                    <small className="text-[11px] text-muted">
                      {stage.detail}
                    </small>
                  </div>
                </div>
                <CheckCircle2 size={19} className="text-success flex-shrink-0" />
              </div>
            );
          })}
        </div>
      </div>

      <div className="px-5 py-3.5 bg-[#FAFBFD] border-t border-line flex items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2.5 text-muted">
          <SlidersHorizontal size={16} className="text-brand-mid flex-shrink-0" />
          <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2">
            <strong className="text-ink font-bold">{workflowPanel.footerTitle}</strong>
            <span className="hidden sm:inline text-line">•</span>
            <span className="text-[11px]">{workflowPanel.footerDetail}</span>
          </div>
        </div>
        <ChevronRight size={16} className="text-muted flex-shrink-0" />
      </div>
    </div>
  );
};
