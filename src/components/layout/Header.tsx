import React, { useState } from 'react';
import { ShieldCheck, Menu, X, ArrowUpRight } from 'lucide-react';
import { Container } from './Container';
import { MobileNav } from './MobileNav';
import { navigation } from '../../content';

export const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-line transition-all duration-200">
        <Container className="h-[64px] sm:h-[72px] flex items-center justify-between gap-4">
          <a href="#home" className="flex items-center gap-2.5 flex-shrink-0" aria-label="DocuVerity home">
            <span className="w-10 h-10 bg-brand text-white rounded-[10px] grid place-items-center">
              <ShieldCheck size={22} strokeWidth={1.9} />
            </span>
            <span className="flex flex-col">
              <strong className="font-heading text-[17px] font-extrabold text-ink leading-tight tracking-[0.02em]">
                DocuVerity
              </strong>
              <small className="text-[10px] font-semibold text-[#687385] tracking-[0.015em]">
                Automotive Verification Platform
              </small>
            </span>
          </a>

          <button
            type="button"
            className="sm:hidden w-10 h-10 grid place-items-center border border-line rounded-[8px] text-ink hover:bg-soft focus:outline-none focus:ring-2 focus:ring-accent"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <nav className="hidden sm:flex items-center gap-7 text-[13px] font-bold text-[#4f5b6e]">
            {navigation.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="hover:text-brand-mid transition-colors py-1 focus:outline-none focus:ring-2 focus:ring-accent rounded"
              >
                {label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 min-h-[40px] bg-brand text-white rounded-[8px] text-[13px] font-bold hover:bg-brand-mid transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-accent"
          >
            Talk to our team <ArrowUpRight size={15} />
          </a>
        </Container>
      </header>

      <MobileNav
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        navigation={navigation}
      />
    </>
  );
};
