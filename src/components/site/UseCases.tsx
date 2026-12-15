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
    <section id="use-cases" className="py-16 sm:py-24 bg-white/20 border-b border-white/60 relative">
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
                className={`reveal p-6 sm:p-7 flex flex-col items-start group stagger-${idx + 1} ${
                  idx < 2 ? 'reveal-left' : 'reveal-right'
                }`}
              >
                <div className="w-12 h-12 rounded-[14px] bg-white/85 border border-white text-royal-600 grid place-items-center mb-5 shadow-[0_6px_18px_rgba(18,96,245,0.10),inset_0_1px_0_#ffffff] group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-[#1260F5] group-hover:to-[#0757E8] group-hover:text-white transition-all duration-300">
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

        <div className="reveal flex justify-center">
          <a
            href={useCases.cta.href}
            className="group inline-flex items-center gap-2 px-7 py-3.5 min-h-[48px] rounded-full bg-gradient-to-r from-[#1260F5] via-[#0757E8] to-[#1260F5] text-white font-bold text-sm border border-royal-400/50 shadow-[0_6px_20px_rgba(18,96,245,0.34),inset_0_1px_0_rgba(255,255,255,0.34)] hover:shadow-[0_12px_32px_rgba(18,96,245,0.45)] btn-shine"
          >
            {useCases.cta.label} <ArrowUpRight size={17} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </Container>
    </section>
  );
};
