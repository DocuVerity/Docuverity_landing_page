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
    <section id="workflow" className="py-16 sm:py-24 border-y border-white/60 bg-white/20 relative overflow-hidden">
      <Container className="relative z-10">
        <SectionHeading
          eyebrow={workflow.heading.eyebrow}
          title={workflow.heading.title}
          description={workflow.heading.description}
        />

        {/* Desktop: 5 in a row with continuous animated connector line */}
        <div className="reveal-group hidden lg:grid grid-cols-5 gap-5 relative pt-4">
          {workflow.steps.map((step, idx) => {
            const Icon = stepIcons[idx];
            const sideClass = idx < 2 ? 'reveal-left' : idx > 2 ? 'reveal-right' : '';
            return (
              <div
                key={step.number}
                className={`flex flex-col p-5 rounded-[22px] apple-glass-light apple-glass-hover group stagger-${idx + 1} ${sideClass}`}
              >
                <div className="flex items-center gap-2 mb-4">
                  <span className="font-heading text-xs font-extrabold text-royal-600 bg-white/90 border border-white px-2.5 py-0.5 rounded-full shadow-xs tracking-wider group-hover:scale-105 transition-transform duration-200">
                    {step.number}
                  </span>
                  {idx < workflow.steps.length - 1 && (
                    <div className="h-[2px] flex-1 bg-royal-200/80 rounded-full relative overflow-hidden" aria-hidden="true">
                      <div className="pipeline-beam" />
                    </div>
                  )}
                </div>

                <div className="w-12 h-12 rounded-[14px] bg-white/85 border border-white text-royal-600 grid place-items-center mb-4 shadow-[0_6px_18px_rgba(18,96,245,0.10),inset_0_1px_0_#ffffff] group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-[#1260F5] group-hover:to-[#0757E8] group-hover:text-white transition-all duration-300">
                  <Icon size={22} strokeWidth={2} />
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
        <div className="lg:hidden flex flex-col gap-5 relative">
          <div
            className="absolute left-[31px] top-8 bottom-8 w-[2px] bg-gradient-to-b from-royal-500 via-royal-400 to-royal-300 z-0"
            aria-hidden="true"
          />

          {workflow.steps.map((step, idx) => {
            const Icon = stepIcons[idx];
            return (
              <div
                key={step.number}
                className={`reveal relative z-10 flex items-start gap-4 p-4 rounded-[20px] apple-glass-light group stagger-${idx + 1} ${
                  idx % 2 === 0 ? 'reveal-left' : 'reveal-right'
                }`}
              >
                <div className="flex flex-col items-center flex-shrink-0">
                  <span className="w-11 h-11 rounded-[13px] bg-white/90 border border-white text-royal-600 grid place-items-center shadow-xs">
                    <Icon size={20} strokeWidth={2} />
                  </span>
                  <span className="font-heading text-[10px] font-extrabold text-royal-600 tracking-wider mt-1.5 px-2 py-0.5 bg-white/90 rounded-full border border-white">
                    {step.number}
                  </span>
                </div>
                <div className="pt-0.5">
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
