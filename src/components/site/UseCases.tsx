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
    <section id="use-cases" className="py-16 sm:py-24 bg-white">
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
              <Card key={item.title} hoverable className="p-6 flex flex-col items-start">
                <span className="w-11 h-11 rounded-[10px] bg-soft border border-line text-brand-mid grid place-items-center mb-4">
                  <Icon size={22} strokeWidth={1.8} />
                </span>
                <h3 className="font-heading text-base font-extrabold text-ink mb-2">
                  {item.title}
                </h3>
                <p className="text-muted text-xs sm:text-[13px] leading-relaxed">
                  {item.description}
                </p>
              </Card>
            );
          })}
        </div>

        <div className="flex justify-center">
          <a
            href={useCases.cta.href}
            className="inline-flex items-center gap-2 px-6 py-3 min-h-[46px] rounded-[8px] bg-accent text-white font-bold text-sm hover:bg-[#1D4ED8] transition-colors shadow-button"
          >
            {useCases.cta.label} <ArrowUpRight size={17} />
          </a>
        </div>
      </Container>
    </section>
  );
};
