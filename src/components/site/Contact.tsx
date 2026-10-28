import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Container } from '../layout/Container';
import { contact } from '../../content';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-16 sm:py-24 bg-soft border-t border-line">
      <Container>
        <div className="bg-brand-deep text-white rounded-[16px] p-8 sm:p-12 lg:p-14 flex flex-col md:flex-row md:items-center justify-between gap-8 shadow-card-hover relative overflow-hidden">
          {/* Subtle glow */}
          <div
            className="absolute top-0 right-0 w-80 h-80 bg-accent/20 rounded-full blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-xl">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.12em] text-[#93C5FD] mb-2.5">
              {contact.eyebrow}
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-white leading-tight mb-3">
              {contact.heading}
            </h2>
            <p className="text-xs sm:text-sm text-blue-100/80 leading-relaxed">
              {contact.description}
            </p>
          </div>

          <div className="relative z-10 flex-shrink-0 w-full md:w-auto">
            <a
              href={contact.mailto}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] rounded-[8px] bg-accent text-white font-bold text-sm hover:bg-[#1D4ED8] transition-colors shadow-button w-full md:w-auto"
            >
              {contact.buttonText} <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
};
