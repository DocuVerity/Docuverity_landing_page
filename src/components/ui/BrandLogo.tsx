import React from 'react';

export interface BrandLogoProps {
  className?: string;
  variant?: 'light' | 'dark' | 'on-navy';
  height?: number;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  variant = 'light',
  height = 40,
}) => {
  // If variant is 'on-navy', place on a clean white pill/card so it stays legible on dark backgrounds
  if (variant === 'on-navy') {
    return (
      <div className={`inline-flex items-center px-3.5 py-1.5 rounded-full bg-white border border-white/20 shadow-sm ${className}`}>
        <img
          src="/logo.svg"
          alt="DocuVerity"
          style={{ height: `${height - 6}px`, width: 'auto' }}
          className="block"
        />
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <img
        src="/logo.svg"
        alt="DocuVerity"
        style={{ height: `${height}px`, width: 'auto' }}
        className="block"
      />
    </div>
  );
};
