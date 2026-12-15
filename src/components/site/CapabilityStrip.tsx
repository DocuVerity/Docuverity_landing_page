import React from 'react';
import { Layers3, FileSearch, Network, Settings2 } from 'lucide-react';
import { Container } from '../layout/Container';
import { capabilityStrip } from '../../content';

const stripIcons = [Layers3, FileSearch, Network, Settings2];

export const CapabilityStrip: React.FC = () => {
  return (
    <section
      className="bg-white/45 backdrop-blur-[18px] saturate-[1.8] border-b border-white/80 py-7 shadow-[0_8px_32px_rgba(9,35,66,0.05),inset_0_1px_0_rgba(255,255,255,0.9)] relative z-10"
      aria-label="Platform flexibility"
    >
      <Container>
        <div className="reveal-group grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 divide-y lg:divide-y-0 lg:divide-x divide-white/70">
          {capabilityStrip.map((item, idx) => {
            const Icon = stripIcons[idx];
            return (
              <div
                key={item.title}
                className={`flex items-center gap-3.5 pt-4 lg:pt-0 ${
                  idx > 0 ? 'lg:pl-6' : ''
                } group stagger-${idx + 1} ${idx < 2 ? 'reveal-left' : 'reveal-right'}`}
              >
                <span className="w-11 h-11 rounded-[14px] bg-white/85 border border-white shadow-[0_4px_14px_rgba(18,96,245,0.10),inset_0_1px_0_#ffffff] grid place-items-center text-royal-600 flex-shrink-0 group-hover:scale-108 group-hover:text-white group-hover:bg-gradient-to-br group-hover:from-[#1260F5] group-hover:to-[#0757E8] transition-all duration-200">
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
