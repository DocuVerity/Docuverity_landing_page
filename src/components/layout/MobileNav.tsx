import React, { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { NavItem } from '../../content';

export interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  navigation: NavItem[];
}

export const MobileNav: React.FC<MobileNavProps> = ({ isOpen, onClose, navigation }) => {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 top-[68px] sm:top-[74px] bg-navy-950/60 backdrop-blur-md z-40 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />
      <nav
        ref={navRef}
        className="fixed top-[68px] sm:top-[74px] left-0 right-0 bg-white/95 backdrop-blur-xl border-b border-line shadow-[0_20px_48px_rgba(10,31,68,0.16)] z-50 p-6 flex flex-col gap-2 animate-fade-in-up"
        aria-label="Mobile Navigation"
      >
        <div className="flex flex-col divide-y divide-line/60">
          {navigation.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={onClose}
              className="flex items-center justify-between min-h-[50px] px-3 text-[16px] font-bold text-ink hover:text-royal-600 hover:bg-soft rounded-lg transition-all"
            >
              <span>{label}</span>
              <span className="text-muted/40 font-mono text-xs">→</span>
            </a>
          ))}
        </div>
        <a
          href="#contact"
          onClick={onClose}
          className="mt-4 flex items-center justify-center gap-2 min-h-[48px] w-full rounded-full bg-gradient-to-r from-royal-600 via-royal-500 to-royal-600 text-white font-bold text-[15px] hover:shadow-button transition-all btn-shine"
        >
          Talk to our team <ArrowUpRight size={17} />
        </a>
      </nav>
    </>
  );
};
