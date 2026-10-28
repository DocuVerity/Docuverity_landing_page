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
    <section id="workflow" className="py-16 sm:py-24 bg-[#F8FAFD] border-y border-line">
      <Container>
        <SectionHeading
          eyebrow={workflow.heading.eyebrow}
          title={workflow.heading.title}
          description={workflow.heading.description}
        />

        {/* Desktop: 5 in a row with connector line */}
        <div className="hidden lg:grid grid-cols-5 gap-6 relative">
          {workflow.steps.map((step, idx) => {
            const Icon = stepIcons[idx];
            return (
              <div key={step.number} className="flex flex-col">
                <div className="flex items-center gap-2 mb-4">
                  <span className="font-heading text-xs font-extrabold text-muted tracking-wider">
                    {step.number}
                  </span>
                  {idx < workflow.steps.length - 1 && (
                    <span className="h-[1px] flex-1 bg-line" aria-hidden="true" />
                  )}
                </div>
                <span className="w-12 h-12 rounded-[10px] bg-white border border-line text-brand-mid grid place-items-center mb-3.5 shadow-sm">
                  <Icon size={22} strokeWidth={1.8} />
                </span>
                <h3 className="font-heading text-sm font-extrabold text-ink leading-snug mb-2">
                  {step.title}
                </h3>
                <p className="text-muted text-xs leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Mobile & Tablet: Vertical timeline */}
        <div className="lg:hidden flex flex-col gap-6 relative">
          <div
            className="absolute left-[23px] top-6 bottom-6 w-[2px] bg-line z-0"
            aria-hidden="true"
          />

          {workflow.steps.map((step, idx) => {
            const Icon = stepIcons[idx];
            return (
              <div key={step.number} className="relative z-10 flex items-start gap-4">
                <div className="flex flex-col items-center flex-shrink-0">
                  <span className="w-12 h-12 rounded-[10px] bg-white border border-line text-brand-mid grid place-items-center shadow-sm">
                    <Icon size={22} strokeWidth={1.8} />
                  </span>
                  <span className="font-heading text-[10px] font-extrabold text-muted tracking-wider mt-1">
                    {step.number}
                  </span>
                </div>
                <div className="pt-1">
                  <h3 className="font-heading text-base font-extrabold text-ink leading-snug mb-1">
                    {step.title}
                  </h3>
                  <p className="text-muted text-[13px] leading-relaxed">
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
