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
      className={`max-w-[740px] ${
        isCenter ? 'mx-auto text-center' : 'text-left'
      } mb-12 sm:mb-16 ${className}`}
    >
      <div className={`inline-flex items-center gap-2 mb-3.5 ${isCenter ? 'justify-center' : ''}`}>
        <span
          className={`font-heading text-[11px] font-extrabold uppercase tracking-[0.14em] px-3 py-1 rounded-full border ${
            dark
              ? 'bg-royal-500/15 text-royal-300 border-royal-400/25'
              : 'bg-royal-50 text-royal-600 border-royal-200'
          }`}
        >
          {eyebrow}
        </span>
      </div>

      <h2
        className={`font-heading text-2xl sm:text-3xl lg:text-[38px] font-extrabold leading-[1.18] tracking-[-0.03em] m-0 ${
          dark ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </h2>

      <p
        className={`text-sm sm:text-base leading-relaxed mt-4 max-w-[660px] ${
          isCenter ? 'mx-auto' : ''
        } ${dark ? 'text-blue-100/70' : 'text-muted'}`}
      >
        {description}
      </p>
    </div>
  );
};
