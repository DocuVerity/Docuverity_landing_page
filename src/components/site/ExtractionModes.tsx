import React from 'react';
import { ScanText, Layers3, CheckCircle2 } from 'lucide-react';
import { Container } from '../layout/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Card } from '../ui/Card';
import { extraction } from '../../content';

export const ExtractionModes: React.FC = () => {
  return (
    <section id="extraction" className="py-16 sm:py-24 bg-[#F8FAFD] border-b border-line">
      <Container>
        <SectionHeading
          eyebrow={extraction.heading.eyebrow}
          title={extraction.heading.title}
          description={extraction.heading.description}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {extraction.modes.map((mode) => {
            const isOcr = mode.tag === 'OCR';
            const Icon = isOcr ? ScanText : Layers3;

            return (
              <Card key={mode.tag} hoverable className="p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="w-12 h-12 rounded-[10px] bg-soft border border-line text-brand-mid grid place-items-center">
                      <Icon size={24} strokeWidth={1.8} />
                    </span>
                    <span className="px-2.5 py-1 rounded-[6px] text-xs font-heading font-extrabold bg-soft text-brand-mid border border-line">
                      {mode.tag}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-extrabold text-ink mb-1">
                    {mode.title}
                  </h3>
                  <p className="text-xs font-semibold text-brand-mid mb-3">
                    {mode.subtitle}
                  </p>
                  <p className="text-muted text-[13px] leading-relaxed mb-6">
                    {mode.description}
                  </p>
                </div>

                <ul className="space-y-2.5 border-t border-line/60 pt-5 text-xs text-ink">
                  {mode.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <CheckCircle2 size={16} className="text-brand-mid flex-shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
