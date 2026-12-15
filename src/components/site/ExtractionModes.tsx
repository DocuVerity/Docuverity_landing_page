import React from 'react';
import { ScanText, Layers3, CheckCircle2 } from 'lucide-react';
import { Container } from '../layout/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Card } from '../ui/Card';
import { extraction } from '../../content';

export const ExtractionModes: React.FC = () => {
  return (
    <section id="extraction" className="py-16 sm:py-24 border-b border-white/60 relative">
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
                className={`reveal p-7 sm:p-9 flex flex-col justify-between group stagger-${idx + 1} ${
                  idx === 0 ? 'reveal-left' : 'reveal-right'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="w-13 h-13 rounded-[14px] bg-white/85 border border-white text-royal-600 grid place-items-center shadow-[0_6px_18px_rgba(18,96,245,0.10),inset_0_1px_0_#ffffff] group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-[#1260F5] group-hover:to-[#0757E8] group-hover:text-white transition-all duration-300">
                      <Icon size={24} strokeWidth={2} />
                    </span>
                    <span className="px-3.5 py-1 rounded-full text-xs font-heading font-extrabold bg-white/85 text-royal-600 border border-white shadow-xs group-hover:bg-royal-500 group-hover:text-white transition-colors duration-200">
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

                <ul className="space-y-3 border-t border-white/80 pt-6 text-xs sm:text-[13px] text-ink font-medium">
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
