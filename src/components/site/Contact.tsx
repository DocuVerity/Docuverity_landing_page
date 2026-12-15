import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Container } from '../layout/Container';
import { contact } from '../../content';

export const Contact: React.FC = () => {
  return (
    <section id="contact" aria-label="Contact our team" className="py-16 sm:py-24 relative">
      <Container>
        <div
          className="reveal-group text-white rounded-[28px] p-8 sm:p-12 lg:p-16 flex flex-col md:flex-row md:items-center justify-between gap-8 border border-white/25 shadow-[0_24px_64px_rgba(7,17,31,0.28),inset_0_1px_1px_rgba(255,255,255,0.32)] backdrop-blur-[20px] saturate-[1.8] relative overflow-hidden"
          style={{
            background:
              'radial-gradient(circle 420px at 92% 18%, rgba(18, 96, 245, 0.78) 0%, rgba(18, 96, 245, 0.15) 55%, transparent 75%), linear-gradient(135deg, rgba(7, 17, 31, 0.94) 0%, rgba(9, 35, 66, 0.92) 55%, rgba(11, 42, 80, 0.90) 100%)',
          }}
        >
          {/* Subtle architectural rings */}
          <div
            className="absolute -right-20 -bottom-20 w-[380px] h-[380px] border border-white/15 rounded-full pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute -right-8 -bottom-8 w-[260px] h-[260px] border border-white/15 rounded-full pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-xl reveal-left stagger-1">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/25 mb-4 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]">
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

          <div className="relative z-10 flex-shrink-0 w-full md:w-auto reveal-right stagger-2">
            <a
              href={contact.mailto}
              className="group inline-flex items-center justify-center gap-2.5 px-8 py-4 min-h-[50px] rounded-full bg-white/95 text-navy-950 font-extrabold text-sm border border-white shadow-[0_4px_12px_rgba(0,0,0,0.12),inset_0_1px_0_#ffffff,0_10px_30px_rgba(255,255,255,0.28)] hover:bg-white hover:shadow-[0_14px_38px_rgba(255,255,255,0.45)] btn-shine w-full md:w-auto select-none tracking-tight"
            >
              {contact.buttonText} <ArrowRight size={17} className="transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
};
