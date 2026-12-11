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
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/72 backdrop-blur-[20px] saturate-[1.8] shadow-[0_10px_36px_rgba(7,17,31,0.09),inset_0_-1px_0_rgba(255,255,255,0.6)] border-b border-white/80'
            : 'bg-white/82 backdrop-blur-[18px] saturate-[1.8] border-b border-white/70'
        }`}
      >
        {/* Subtle top logo-gradient hairline */}
        <div className="h-[2px] w-full bg-gradient-to-r from-[#0B2A50] via-[#1260F5] to-[#0757E8]" />

        <Container className="h-[68px] sm:h-[74px] flex items-center justify-between gap-4">
          <a
            href="#home"
            className="flex items-center gap-2.5 flex-shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-royal-500 rounded-lg group transition-transform duration-200 hover:scale-[1.02]"
            aria-label="DocuVerity home"
          >
            <BrandLogo height={40} />
          </a>

          <button
            type="button"
            className="sm:hidden w-10 h-10 grid place-items-center bg-white/70 border border-white rounded-full text-ink shadow-xs hover:bg-white focus:outline-none focus:ring-2 focus:ring-royal-500 transition-all"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          {/* Apple-style frosted segmented glass navigation */}
          <nav
            className="hidden sm:flex items-center gap-1 p-1 rounded-full bg-royal-50/70 border border-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_2px_10px_rgba(9,35,66,0.04)] text-[13px] font-bold text-[#3F4F6B]"
            aria-label="Main navigation"
          >
            {navigation.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="px-4 py-1.5 rounded-full hover:bg-white hover:text-royal-600 hover:shadow-[0_2px_8px_rgba(18,96,245,0.12)] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-royal-500"
              >
                {label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="group hidden sm:inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] rounded-full bg-gradient-to-r from-[#1260F5] via-[#0757E8] to-[#1260F5] text-white text-[13px] font-bold border border-royal-400/50 shadow-[0_2px_4px_rgba(7,17,31,0.12),inset_0_1px_0_rgba(255,255,255,0.34),0_6px_18px_rgba(18,96,245,0.32)] hover:shadow-[0_10px_26px_rgba(18,96,245,0.45),inset_0_1px_0_rgba(255,255,255,0.45)] btn-shine focus:outline-none focus-visible:ring-2 focus-visible:ring-royal-500 select-none tracking-tight"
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
