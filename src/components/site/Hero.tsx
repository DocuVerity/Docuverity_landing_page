import React from 'react';
import { ArrowRight, ChevronRight, Check } from 'lucide-react';
import { Container } from '../layout/Container';
import { WorkflowPanel } from './WorkflowPanel';
import { hero } from '../../content';

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative bg-brand-deep text-white py-16 sm:py-24 lg:py-28 overflow-hidden"
    >
      {/* Soft blue radial glow */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/15 rounded-full blur-3xl pointer-events-none -mr-48 -mt-48"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand/30 rounded-full blur-3xl pointer-events-none -ml-40 -mb-40"
        aria-hidden="true"
      />

      {/* Decorative concentric rings */}
      <div
        className="absolute -right-24 -top-24 w-[540px] h-[540px] border border-white/5 rounded-full pointer-events-none animate-drift"
        aria-hidden="true"
      />
      <div
        className="absolute -right-12 -top-12 w-[380px] h-[380px] border border-white/5 rounded-full pointer-events-none animate-drift-reverse"
        aria-hidden="true"
      />

      <Container className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-8 items-center">
        <div className="flex flex-col items-start">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.12em] text-[#93C5FD] mb-3">
            {hero.eyebrow}
          </p>

          <h1 className="font-heading text-3xl sm:text-5xl lg:text-[54px] font-extrabold text-white leading-[1.12] tracking-[-0.035em] mb-5">
            {hero.headline}
            <span className="text-[#60A5FA]">{hero.headlineHighlight}</span>
          </h1>

          <p className="text-sm sm:text-base text-blue-100/80 leading-relaxed max-w-xl mb-8">
            {hero.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto mb-10">
            <a
              href={hero.primaryAction.href}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] rounded-[8px] bg-accent text-white font-bold text-sm hover:bg-[#1D4ED8] transition-colors shadow-button w-full sm:w-auto"
            >
              {hero.primaryAction.label} <ArrowRight size={17} />
            </a>
            <a
              href={hero.secondaryAction.href}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] rounded-[8px] bg-white/10 hover:bg-white/15 text-white font-bold text-sm border border-white/20 transition-colors w-full sm:w-auto"
            >
              {hero.secondaryAction.label} <ChevronRight size={17} />
            </a>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 text-xs text-blue-100/70">
            {hero.assurances.map((assurance) => (
              <span key={assurance} className="inline-flex items-center gap-2">
                <span className="w-4 h-4 rounded-full bg-accent/30 text-accent-pale grid place-items-center flex-shrink-0">
                  <Check size={11} strokeWidth={2.5} />
                </span>
                <span>{assurance}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="w-full flex justify-center lg:justify-end">
          <WorkflowPanel />
        </div>
      </Container>
    </section>
  );
};
