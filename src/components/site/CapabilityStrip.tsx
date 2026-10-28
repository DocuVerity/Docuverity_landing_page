import React from 'react';
import { Layers3, FileSearch, Network, Settings2 } from 'lucide-react';
import { Container } from '../layout/Container';
import { capabilityStrip } from '../../content';

const stripIcons = [Layers3, FileSearch, Network, Settings2];

export const CapabilityStrip: React.FC = () => {
  return (
    <section className="bg-soft border-b border-line py-6" aria-label="Platform flexibility">
      <Container>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 divide-y lg:divide-y-0 lg:divide-x divide-line">
          {capabilityStrip.map((item, idx) => {
            const Icon = stripIcons[idx];
            return (
              <div
                key={item.title}
                className={`flex items-center gap-3 pt-3 lg:pt-0 ${
                  idx > 0 ? 'lg:pl-6' : ''
                }`}
              >
                <span className="w-10 h-10 rounded-[8px] bg-white border border-line grid place-items-center text-brand-mid flex-shrink-0">
                  <Icon size={20} strokeWidth={1.8} />
                </span>
                <div className="flex flex-col">
                  <strong className="text-xs sm:text-[13px] font-bold text-ink leading-tight">
                    {item.title}
                  </strong>
                  <small className="text-[11px] text-muted">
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
