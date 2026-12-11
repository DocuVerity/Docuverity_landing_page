import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Container } from '../layout/Container';
import { contact } from '../../content';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-16 sm:py-24 relative">
      <Container>
        <div
          className="text-white rounded-[22px] p-8 sm:p-12 lg:p-16 flex flex-col md:flex-row md:items-center justify-between gap-8 border border-white/20 shadow-[0_24px_60px_rgba(7,17,31,0.28),inset_0_1px_0_rgba(255,255,255,0.25)] relative overflow-hidden"
          style={{
            background:
              'radial-gradient(ellipse 65% 80% at 95% 15%, rgba(18, 96, 245, 0.72) 0%, transparent 60%), linear-gradient(135deg, #07111F 0%, #092342 52%, #0B2A50 100%)',
          }}
        >
          {/* Subtle architectural rings (static for 60fps scroll) */}
          <div
            className="absolute -right-20 -bottom-20 w-[380px] h-[380px] border border-white/10 rounded-full pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute -right-8 -bottom-8 w-[260px] h-[260px] border border-white/10 rounded-full pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 mb-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-beacon absolute inline-flex h-full w-full rounded-full bg-royal-300 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-royal-300"></span>
              </span>
              <p className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-royal-200">
                {contact.eyebrow}
              </p>
            </div>

            <h2 className="font-heading text-2xl sm:text-3xl lg:text-[36px] font-extrabold text-white leading-tight mb-3.5 tracking-[-0.02em]">
              {contact.heading}
            </h2>

            <p className="text-xs sm:text-sm text-blue-100/80 leading-relaxed font-normal">
              {contact.description}
            </p>
          </div>

          <div className="relative z-10 flex-shrink-0 w-full md:w-auto">
            <a
              href={contact.mailto}
              className="group inline-flex items-center justify-center gap-2.5 px-8 py-4 min-h-[50px] rounded-full bg-white text-navy-950 font-extrabold text-sm border border-white/80 shadow-[0_2px_4px_rgba(0,0,0,0.1),inset_0_1px_0_#ffffff,0_8px_28px_rgba(255,255,255,0.3)] hover:bg-royal-50 hover:shadow-[0_12px_36px_rgba(255,255,255,0.45),0_0_0_1px_rgba(255,255,255,0.9)] btn-shine w-full md:w-auto select-none tracking-tight"
            >
              {contact.buttonText} <ArrowRight size={17} className="transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
};
