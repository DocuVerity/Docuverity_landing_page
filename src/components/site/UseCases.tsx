import React from 'react';
import {
  FileCheck2,
  ArrowDownRight,
  Building2,
  CircleDollarSign,
  ArrowUpRight,
} from 'lucide-react';
import { Container } from '../layout/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Card } from '../ui/Card';
import { useCases } from '../../content';

const useCaseIcons = [FileCheck2, ArrowDownRight, Building2, CircleDollarSign];

export const UseCases: React.FC = () => {
  return (
    <section id="use-cases" className="py-16 sm:py-24 bg-soft border-b border-line">
      <Container>
        <SectionHeading
          eyebrow={useCases.heading.eyebrow}
          title={useCases.heading.title}
          description={useCases.heading.description}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {useCases.items.map((item, idx) => {
            const Icon = useCaseIcons[idx];
            return (
              <Card
                key={item.title}
                hoverable
                foldedCorner
                className={`p-6 sm:p-7 flex flex-col items-start group border border-line hover:border-royal-400/40 startup-card stagger-${idx + 1}`}
              >
                <div className="w-12 h-12 rounded-[12px] bg-gradient-to-br from-white to-royal-50 border border-royal-200/70 text-royal-600 grid place-items-center mb-5 shadow-xs group-hover:scale-110 group-hover:rotate-1 group-hover:border-royal-400 group-hover:shadow-[0_8px_20px_rgba(37,99,235,0.2)] transition-all">
                  <Icon size={22} strokeWidth={2} />
                </div>
                <h3 className="font-heading text-base font-extrabold text-ink mb-2 group-hover:text-royal-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-muted text-xs sm:text-[13px] leading-relaxed font-normal">
                  {item.description}
                </p>
              </Card>
            );
          })}
        </div>

        <div className="flex justify-center">
          <a
            href={useCases.cta.href}
            className="inline-flex items-center gap-2 px-7 py-3.5 min-h-[48px] rounded-full bg-gradient-to-r from-royal-600 via-royal-500 to-royal-600 bg-[length:200%_auto] text-white font-bold text-sm hover:shadow-[0_8px_24px_rgba(37,99,235,0.35)] hover:-translate-y-0.5 active:translate-y-0 transition-all btn-shine"
          >
            {useCases.cta.label} <ArrowUpRight size={17} />
          </a>
        </div>
      </Container>
    </section>
  );
};
