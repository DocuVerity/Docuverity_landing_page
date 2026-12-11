import React from 'react';
import { Container } from './Container';
import { footer } from '../../content';
import { BrandLogo } from '../ui/BrandLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="relative ambient-apple-navy text-white border-t border-white/15 pt-16 pb-12 overflow-hidden">
      {/* Top specular highlight */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-royal-400/70 to-transparent" />

      {/* Subtle background grid pattern */}
      <div className="absolute inset-0 dot-grid opacity-25 pointer-events-none" aria-hidden="true" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pb-12 border-b border-white/10">
          <div>
            <a
              href="#home"
              className="inline-block mb-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-royal-400 rounded-full transition-transform duration-200 hover:scale-[1.02]"
              aria-label="DocuVerity home"
            >
              <BrandLogo variant="on-navy" height={38} />
            </a>
            <p className="text-xs text-blue-100/75 leading-relaxed max-w-sm mt-2">
              {footer.summary}
            </p>
          </div>

          <div className="flex flex-col gap-2.5 md:items-end">
            <span className="text-[11px] font-bold uppercase tracking-wider text-royal-300/70 mb-1">
              Navigation
            </span>
            {footer.links.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-xs text-blue-100/80 hover:text-white transition-all py-0.5 hover:translate-x-0.5 transform duration-200"
              >
                {label}
              </a>
            ))}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-blue-200/60 text-center sm:text-left">
          <span>© {new Date().getFullYear()} {footer.brand}</span>
          <span>{footer.bottomCopy}</span>
        </div>
      </Container>
    </footer>
  );
};
