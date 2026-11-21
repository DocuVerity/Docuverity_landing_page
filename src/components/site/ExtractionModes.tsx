import React from 'react';
import { ScanText, Layers3, CheckCircle2 } from 'lucide-react';
import { Container } from '../layout/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Card } from '../ui/Card';
import { extraction } from '../../content';

export const ExtractionModes: React.FC = () => {
  return (
    <section id="extraction" className="py-16 sm:py-24 bg-white border-b border-line">
      <Container>
        <SectionHeading
          eyebrow={extraction.heading.eyebrow}
          title={extraction.heading.title}
          description={extraction.heading.description}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {extraction.modes.map((mode, idx) => {
            const isOcr = mode.tag === 'OCR';
            const Icon = isOcr ? ScanText : Layers3;

            return (
              <Card
                key={mode.tag}
                hoverable
                foldedCorner
                className={`p-7 sm:p-9 flex flex-col justify-between group border border-line hover:border-royal-400/40 startup-card stagger-${idx + 1}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="w-13 h-13 rounded-[12px] bg-gradient-to-br from-royal-50 via-soft to-royal-100 border border-royal-200/60 text-royal-600 grid place-items-center shadow-sm group-hover:scale-110 group-hover:rotate-1 group-hover:border-royal-400 group-hover:shadow-[0_8px_20px_rgba(37,99,235,0.2)] transition-all">
                      <Icon size={24} strokeWidth={2} />
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-heading font-extrabold bg-royal-50 text-royal-600 border border-royal-200 group-hover:bg-royal-500 group-hover:text-white transition-colors">
                      {mode.tag}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-ink mb-1.5 group-hover:text-royal-600 transition-colors">
                    {mode.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] font-semibold text-royal-600 mb-3.5">
                    {mode.subtitle}
                  </p>
                  <p className="text-muted text-[13px] sm:text-sm leading-relaxed mb-6 font-normal">
                    {mode.description}
                  </p>
                </div>

                <ul className="space-y-3 border-t border-line/70 pt-6 text-xs sm:text-[13px] text-ink font-medium">
                  {mode.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <CheckCircle2 size={16} className="text-royal-500 flex-shrink-0 mt-0.5" />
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
