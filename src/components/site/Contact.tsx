import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Container } from '../layout/Container';
import { contact } from '../../content';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-16 sm:py-24 bg-white relative">
      <Container>
        <div className="bg-gradient-to-br from-navy-950 via-navy-900 to-royal-600 text-white rounded-[20px] p-8 sm:p-12 lg:p-16 flex flex-col md:flex-row md:items-center justify-between gap-8 shadow-[0_24px_64px_rgba(10,31,68,0.25)] relative overflow-hidden">
          {/* Subtle aurora glow */}
          <div
            className="absolute -top-24 -right-24 w-96 h-96 bg-royal-400/25 rounded-full blur-[100px] pointer-events-none"
            aria-hidden="true"
          />

          {/* Decorative concentric rings */}
          <div
            className="absolute -right-20 -bottom-20 w-[380px] h-[380px] border border-white/10 rounded-full pointer-events-none animate-drift"
            aria-hidden="true"
          />
          <div
            className="absolute -right-8 -bottom-8 w-[260px] h-[260px] border border-white/10 rounded-full pointer-events-none animate-drift-reverse"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 mb-3.5 backdrop-blur-sm">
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
              className="group inline-flex items-center justify-center gap-2.5 px-8 py-4 min-h-[50px] rounded-full bg-white text-navy-950 font-extrabold text-sm border border-white/80 shadow-[0_2px_4px_rgba(0,0,0,0.1),inset_0_1px_0_#ffffff,0_8px_28px_rgba(255,255,255,0.3)] hover:bg-royal-50 hover:shadow-[0_12px_36px_rgba(255,255,255,0.45),0_0_0_1px_rgba(255,255,255,0.9)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985] transition-all btn-shine w-full md:w-auto select-none tracking-tight"
            >
              {contact.buttonText} <ArrowRight size={17} className="transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
};
