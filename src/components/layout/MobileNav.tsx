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
        className="fixed inset-0 top-[64px] bg-brand-deep/50 backdrop-blur-sm z-40"
        onClick={onClose}
        aria-hidden="true"
      />
      <nav
        ref={navRef}
        className="fixed top-[64px] left-0 right-0 bg-white border-b border-line shadow-card-hover z-50 p-5 flex flex-col gap-1 animate-fade-in-up"
        aria-label="Mobile Navigation"
      >
        {navigation.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            onClick={onClose}
            className="flex items-center justify-between min-h-[48px] px-3 text-[16px] font-bold text-ink border-b border-line/60 hover:text-brand-mid hover:bg-soft rounded-lg transition-colors"
          >
            {label}
          </a>
        ))}
        <a
          href="#contact"
          onClick={onClose}
          className="mt-4 flex items-center justify-center gap-2 min-h-[48px] w-full bg-brand text-white font-bold text-[15px] rounded-[8px] hover:bg-brand-mid transition-colors"
        >
          Talk to our team <ArrowUpRight size={17} />
        </a>
      </nav>
    </>
  );
};
