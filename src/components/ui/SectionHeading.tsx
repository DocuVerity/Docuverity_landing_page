import React from 'react';

export interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description: string;
  className?: string;
  align?: 'center' | 'left';
  dark?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  className = '',
  align = 'center',
  dark = false,
}) => {
  const isCenter = align === 'center';

  return (
    <div
      className={`reveal max-w-[740px] ${
        isCenter ? 'mx-auto text-center' : 'text-left'
      } mb-12 sm:mb-16 ${className}`}
    >
      <div className={`inline-flex items-center gap-2 mb-4 ${isCenter ? 'justify-center' : ''}`}>
        <span
          className={`font-heading text-[11px] font-extrabold uppercase tracking-[0.14em] px-4 py-1.5 rounded-full border backdrop-blur-md ${
            dark
              ? 'bg-white/[0.08] text-royal-300 border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]'
              : 'bg-white/70 text-royal-600 border-white shadow-[0_4px_14px_rgba(18,96,245,0.08),inset_0_1px_0_#ffffff]'
          }`}
        >
          {eyebrow}
        </span>
      </div>

      <h2
        className={`font-heading text-2xl sm:text-3xl lg:text-[40px] font-extrabold leading-[1.15] tracking-[-0.03em] m-0 ${
          dark ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </h2>

      <p
        className={`text-sm sm:text-base leading-relaxed mt-4 max-w-[660px] ${
          isCenter ? 'mx-auto' : ''
        } ${dark ? 'text-blue-100/75' : 'text-muted'}`}
      >
        {description}
      </p>
    </div>
  );
};
