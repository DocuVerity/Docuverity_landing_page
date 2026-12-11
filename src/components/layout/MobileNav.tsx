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
        className="fixed inset-0 top-[70px] bg-navy-950/50 backdrop-blur-md z-40 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />
      <nav
        ref={navRef}
        className="fixed top-[78px] left-3 right-3 rounded-[24px] apple-glass-nav z-50 p-5 flex flex-col gap-2 animate-fade-in-up"
        aria-label="Mobile Navigation"
      >
        <div className="flex flex-col gap-1">
          {navigation.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={onClose}
              className="flex items-center justify-between min-h-[48px] px-4 text-[15px] font-bold text-ink hover:text-royal-600 hover:bg-white/80 rounded-2xl transition-all"
            >
              <span>{label}</span>
              <span className="text-muted/50 font-mono text-xs">→</span>
            </a>
          ))}
        </div>
        <a
          href="#contact"
          onClick={onClose}
          className="mt-2 flex items-center justify-center gap-2 min-h-[48px] w-full rounded-full bg-gradient-to-r from-[#1260F5] via-[#0757E8] to-[#1260F5] text-white font-bold text-[15px] shadow-[0_6px_20px_rgba(18,96,245,0.35),inset_0_1px_0_rgba(255,255,255,0.3)] btn-shine"
        >
          Talk to our team <ArrowUpRight size={17} />
        </a>
      </nav>
    </>
  );
};
