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
    <section id="capabilities" className="py-16 sm:py-24 relative">
      <Container>
        <SectionHeading
          eyebrow={capabilities.heading.eyebrow}
          title={capabilities.heading.title}
          description={capabilities.heading.description}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.items.map((item, idx) => {
            const Icon = capabilityIcons[idx];
            const sideClass =
              idx % 3 === 0 ? 'reveal-left' : idx % 3 === 2 ? 'reveal-right' : '';
            return (
              <Card
                key={item.title}
                hoverable
                foldedCorner
                className={`reveal p-7 sm:p-8 flex flex-col items-start group stagger-${(idx % 3) + 1} ${sideClass}`}
              >
                {/* Frosted Apple glass icon tile */}
                <div className="w-12 h-12 rounded-[14px] bg-white/85 border border-white text-royal-600 grid place-items-center mb-6 shadow-[0_6px_18px_rgba(18,96,245,0.10),inset_0_1px_0_#ffffff] group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-[#1260F5] group-hover:to-[#0757E8] group-hover:text-white transition-all duration-300">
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
