import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from './Container';
import { footer } from '../../content';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-deep text-white border-t border-white/10 pt-16 pb-12">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-white/10">
          <div>
            <a href="#home" className="inline-flex items-center gap-2.5 mb-4" aria-label="DocuVerity home">
              <span className="w-10 h-10 bg-brand text-white rounded-[10px] grid place-items-center">
                <ShieldCheck size={22} strokeWidth={1.9} />
              </span>
              <span className="flex flex-col">
                <strong className="font-heading text-[17px] font-extrabold text-white tracking-[0.02em]">
                  {footer.brand}
                </strong>
                <small className="text-[10px] font-semibold text-blue-200/60 tracking-[0.015em]">
                  {footer.brandTagline}
                </small>
              </span>
            </a>
            <p className="text-xs text-blue-100/70 leading-relaxed max-w-sm">
              {footer.summary}
            </p>
          </div>

          <div className="flex flex-col gap-2.5 md:items-center">
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-200/50 mb-1">
              Navigation
            </span>
            {footer.links.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-xs text-blue-100/80 hover:text-white transition-colors"
              >
                {label}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-2.5 md:items-end">
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-200/50 mb-1">
              Access
            </span>
            <Link
              to="/login"
              className="text-xs text-blue-100/80 hover:text-white transition-colors"
            >
              Login
            </Link>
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
