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
    <section id="use-cases" className="py-16 sm:py-24 bg-white/30 border-b border-white/70 relative">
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
                className={`p-6 sm:p-7 flex flex-col items-start group stagger-${idx + 1}`}
              >
                <div className="w-12 h-12 rounded-[12px] bg-gradient-to-br from-white via-royal-50 to-royal-100/80 border border-white text-royal-600 grid place-items-center mb-5 shadow-[0_4px_14px_rgba(18,96,245,0.1),inset_0_1px_0_#ffffff] group-hover:scale-110 group-hover:from-[#1260F5] group-hover:to-[#0757E8] group-hover:text-white transition-all duration-200">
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
            className="group inline-flex items-center gap-2 px-7 py-3.5 min-h-[48px] rounded-full bg-gradient-to-r from-[#1260F5] via-[#0757E8] to-[#1260F5] text-white font-bold text-sm border border-royal-400/50 shadow-[0_4px_18px_rgba(18,96,245,0.32),inset_0_1px_0_rgba(255,255,255,0.3)] hover:shadow-[0_10px_28px_rgba(18,96,245,0.42)] btn-shine"
          >
            {useCases.cta.label} <ArrowUpRight size={17} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </Container>
    </section>
  );
};
