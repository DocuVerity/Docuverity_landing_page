import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from './Container';
import { footer } from '../../content';
import { BrandLogo } from '../ui/BrandLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-navy-950 text-white border-t border-navy-800 pt-16 pb-12 overflow-hidden">
      {/* Top gradient hairline */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-royal-500/60 to-transparent" />

      {/* Subtle background grid pattern */}
      <div className="absolute inset-0 dot-grid opacity-30 pointer-events-none" aria-hidden="true" />

      {/* Subtle ambient glow */}
      <div
        className="absolute bottom-0 right-1/4 w-96 h-96 bg-royal-600/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-white/10">
          <div>
            <a
              href="#home"
              className="inline-block mb-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-royal-400 rounded-full"
              aria-label="DocuVerity home"
            >
              <BrandLogo variant="on-navy" height={38} />
            </a>
            <p className="text-xs text-blue-100/70 leading-relaxed max-w-sm mt-2">
              {footer.summary}
            </p>
          </div>

          <div className="flex flex-col gap-2.5 md:items-center">
            <span className="text-[11px] font-bold uppercase tracking-wider text-royal-300/60 mb-1">
              Navigation
            </span>
            {footer.links.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-xs text-blue-100/80 hover:text-white transition-colors py-0.5 hover:translate-x-0.5 transform duration-150"
              >
                {label}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-2.5 md:items-end">
            <span className="text-[11px] font-bold uppercase tracking-wider text-royal-300/60 mb-1">
              Access
            </span>
            <Link
              to="/login"
              className="text-xs text-blue-100/80 hover:text-white transition-colors py-0.5 hover:translate-x-0.5 transform duration-150"
            >
              Login
            </Link>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-blue-200/50 text-center sm:text-left">
          <span>© {new Date().getFullYear()} {footer.brand}</span>
          <span>{footer.bottomCopy}</span>
        </div>
      </Container>
    </footer>
  );
};
