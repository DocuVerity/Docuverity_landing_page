import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Container } from './Container';
import { MobileNav } from './MobileNav';
import { navigation } from '../../content';
import { BrandLogo } from '../ui/BrandLogo';

export const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-colors duration-200 ${
          scrolled
            ? 'glass-header shadow-[0_6px_28px_rgba(7,17,31,0.08)] border-b border-white/70'
            : 'bg-white/85 backdrop-blur-md border-b border-line/60'
        }`}
      >
        {/* Subtle top logo-gradient hairline */}
        <div className="h-[2px] w-full bg-gradient-to-r from-[#0B2A50] via-[#1260F5] to-[#0757E8]" />

        <Container className="h-[68px] sm:h-[74px] flex items-center justify-between gap-4">
          <a
            href="#home"
            className="flex items-center gap-2.5 flex-shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-royal-500 rounded-lg group"
            aria-label="DocuVerity home"
          >
            <BrandLogo height={40} />
          </a>

          <button
            type="button"
            className="sm:hidden w-10 h-10 grid place-items-center border border-line rounded-[10px] text-ink hover:bg-soft focus:outline-none focus:ring-2 focus:ring-royal-500 transition-colors"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <nav className="hidden sm:flex items-center gap-8 text-[13px] font-bold text-[#465571]" aria-label="Main navigation">
            {navigation.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="hover:text-royal-600 transition-colors py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-royal-500 rounded relative group"
              >
                {label}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-royal-500 transition-all duration-200 group-hover:w-full rounded-full" />
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="group hidden sm:inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] rounded-full bg-gradient-to-r from-royal-600 via-royal-500 to-royal-600 bg-[length:200%_auto] text-white text-[13px] font-bold border border-royal-400/40 shadow-[0_1px_2px_rgba(10,31,68,0.12),inset_0_1px_0_rgba(255,255,255,0.28),0_4px_16px_rgba(37,99,235,0.28)] hover:shadow-[0_8px_24px_rgba(37,99,235,0.45),inset_0_1px_0_rgba(255,255,255,0.4),0_0_0_1px_rgba(37,99,235,0.4)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985] transition-all btn-shine focus:outline-none focus-visible:ring-2 focus-visible:ring-royal-500 select-none tracking-tight"
          >
            Talk to our team <ArrowUpRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
