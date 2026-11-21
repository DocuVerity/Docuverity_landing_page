import React from 'react';
import { Layers3, FileSearch, Network, Settings2 } from 'lucide-react';
import { Container } from '../layout/Container';
import { capabilityStrip } from '../../content';

const stripIcons = [Layers3, FileSearch, Network, Settings2];

export const CapabilityStrip: React.FC = () => {
  return (
    <section className="bg-gradient-to-b from-white to-soft border-b border-line py-8" aria-label="Platform flexibility">
      <Container>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 divide-y lg:divide-y-0 lg:divide-x divide-line">
          {capabilityStrip.map((item, idx) => {
            const Icon = stripIcons[idx];
            return (
              <div
                key={item.title}
                className={`flex items-center gap-3.5 pt-4 lg:pt-0 ${
                  idx > 0 ? 'lg:pl-6' : ''
                } group`}
              >
                <span className="w-11 h-11 rounded-[12px] bg-white border border-line shadow-sm grid place-items-center text-royal-600 flex-shrink-0 group-hover:border-royal-400 group-hover:scale-105 transition-all">
                  <Icon size={20} strokeWidth={2} />
                </span>
                <div className="flex flex-col">
                  <strong className="text-xs sm:text-[13px] font-bold text-ink leading-tight group-hover:text-royal-600 transition-colors">
                    {item.title}
                  </strong>
                  <small className="text-[11px] text-muted mt-0.5">
                    {item.subtitle}
                  </small>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
