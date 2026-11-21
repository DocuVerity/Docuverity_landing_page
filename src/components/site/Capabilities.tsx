import React from 'react';
import {
  FileSearch,
  ScanText,
  CloudCog,
  ShieldCheck,
  GitBranch,
  Settings2,
} from 'lucide-react';
import { Container } from '../layout/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Card } from '../ui/Card';
import { capabilities } from '../../content';

const capabilityIcons = [
  FileSearch,
  ScanText,
  CloudCog,
  ShieldCheck,
  GitBranch,
  Settings2,
];

export const Capabilities: React.FC = () => {
  return (
    <section id="capabilities" className="py-16 sm:py-24 bg-white relative">
      <Container>
        <SectionHeading
          eyebrow={capabilities.heading.eyebrow}
          title={capabilities.heading.title}
          description={capabilities.heading.description}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.items.map((item, idx) => {
            const Icon = capabilityIcons[idx];
            return (
              <Card
                key={item.title}
                hoverable
                foldedCorner
                className={`p-7 sm:p-8 flex flex-col items-start group border border-line hover:border-royal-400/40 startup-card stagger-${idx + 1}`}
              >
                {/* Gradient icon tile */}
                <div className="w-12 h-12 rounded-[12px] bg-gradient-to-br from-royal-50 via-soft to-royal-100 border border-royal-200/60 text-royal-600 grid place-items-center mb-6 shadow-sm group-hover:scale-110 group-hover:rotate-1 group-hover:from-royal-600 group-hover:to-royal-500 group-hover:text-white group-hover:shadow-[0_8px_20px_rgba(37,99,235,0.25)] transition-all duration-300">
                  <Icon size={22} strokeWidth={2} />
                </div>

                <h3 className="font-heading text-base sm:text-[17px] font-extrabold text-ink tracking-tight mb-2.5 group-hover:text-royal-600 transition-colors">
                  {item.title}
                </h3>

                <p className="text-muted text-[13px] sm:text-sm leading-relaxed font-normal">
                  {item.description}
                </p>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
