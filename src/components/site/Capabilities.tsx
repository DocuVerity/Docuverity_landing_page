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
    <section id="capabilities" className="py-16 sm:py-24 bg-white">
      <Container>
        <SectionHeading
          eyebrow={capabilities.heading.eyebrow}
          title={capabilities.heading.title}
          description={capabilities.heading.description}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {capabilities.items.map((item, idx) => {
            const Icon = capabilityIcons[idx];
            return (
              <Card key={item.title} hoverable className="p-6 sm:p-7 flex flex-col items-start">
                <span className="w-11 h-11 rounded-[10px] bg-soft border border-line text-brand-mid grid place-items-center mb-5">
                  <Icon size={22} strokeWidth={1.8} />
                </span>
                <h3 className="font-heading text-base font-extrabold text-ink tracking-tight mb-2">
                  {item.title}
                </h3>
                <p className="text-muted text-[13px] leading-relaxed">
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
