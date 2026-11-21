import React from 'react';
import {
  FileText,
  ScanText,
  BadgeCheck,
  GitBranch,
  ClipboardCheck,
} from 'lucide-react';
import { Container } from '../layout/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { workflow } from '../../content';

const stepIcons = [FileText, ScanText, BadgeCheck, GitBranch, ClipboardCheck];

export const Workflow: React.FC = () => {
  return (
    <section id="workflow" className="py-16 sm:py-24 bg-soft border-y border-line relative overflow-hidden">
      {/* Subtle background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[350px] bg-royal-400/10 rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <SectionHeading
          eyebrow={workflow.heading.eyebrow}
          title={workflow.heading.title}
          description={workflow.heading.description}
        />

        {/* Desktop: 5 in a row with continuous animated connector line */}
        <div className="hidden lg:grid grid-cols-5 gap-6 relative pt-4">
          {workflow.steps.map((step, idx) => {
            const Icon = stepIcons[idx];
            return (
              <div key={step.number} className={`flex flex-col group stagger-${idx + 1}`}>
                <div className="flex items-center gap-2 mb-4">
                  <span className="font-heading text-xs font-extrabold text-royal-600 bg-white border border-royal-200 px-2.5 py-0.5 rounded-full shadow-xs tracking-wider group-hover:scale-105 group-hover:border-royal-400 group-hover:bg-royal-50 transition-all">
                    {step.number}
                  </span>
                  {idx < workflow.steps.length - 1 && (
                    <div className="h-[2px] flex-1 bg-royal-200/80 rounded-full relative overflow-hidden" aria-hidden="true">
                      <div className="pipeline-beam" />
                    </div>
                  )}
                </div>

                <div className="w-13 h-13 rounded-[14px] bg-white border border-line text-royal-600 grid place-items-center mb-4 shadow-card group-hover:border-royal-400 group-hover:scale-110 group-hover:-translate-y-1 group-hover:shadow-[0_12px_28px_rgba(37,99,235,0.25)] transition-all duration-300">
                  <Icon size={24} strokeWidth={2} />
                </div>

                <h3 className="font-heading text-sm font-extrabold text-ink leading-snug mb-2 group-hover:text-royal-600 transition-colors">
                  {step.title}
                </h3>
                <p className="text-muted text-xs leading-relaxed font-normal">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Mobile & Tablet: Vertical timeline */}
        <div className="lg:hidden flex flex-col gap-6 relative">
          <div
            className="absolute left-[23px] top-6 bottom-6 w-[2px] bg-gradient-to-b from-royal-400 via-royal-500 to-royal-300 z-0"
            aria-hidden="true"
          />

          {workflow.steps.map((step, idx) => {
            const Icon = stepIcons[idx];
            return (
              <div key={step.number} className="relative z-10 flex items-start gap-4 group">
                <div className="flex flex-col items-center flex-shrink-0">
                  <span className="w-12 h-12 rounded-[12px] bg-white border border-line text-royal-600 grid place-items-center shadow-card group-hover:border-royal-400 transition-all">
                    <Icon size={22} strokeWidth={2} />
                  </span>
                  <span className="font-heading text-[10px] font-extrabold text-royal-600 tracking-wider mt-1.5 px-2 py-0.5 bg-royal-50 rounded-full border border-royal-200">
                    {step.number}
                  </span>
                </div>
                <div className="pt-1">
                  <h3 className="font-heading text-base font-extrabold text-ink leading-snug mb-1 group-hover:text-royal-600 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-muted text-[13px] leading-relaxed font-normal">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
