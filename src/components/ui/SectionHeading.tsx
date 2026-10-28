import React from 'react';

export interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description: string;
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  className = '',
}) => {
  return (
    <div className={`max-w-[720px] mx-auto text-center mb-10 sm:mb-12 ${className}`}>
      <p className="font-heading text-xs font-bold uppercase tracking-[0.12em] text-brand-mid mb-3">
        {eyebrow}
      </p>
      <h2 className="font-heading text-2xl sm:text-[34px] font-extrabold text-ink leading-tight tracking-[-0.035em] m-0">
        {title}
      </h2>
      <p className="text-muted text-sm sm:text-[15px] leading-relaxed mt-3.5 max-w-[660px] mx-auto">
        {description}
      </p>
    </div>
  );
};
