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
  // If variant is 'on-navy', place on a clean white pill/card as requested, or render with light text
  if (variant === 'on-navy') {
    return (
      <div className={`inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-white/95 border border-white/20 shadow-sm ${className}`}>
        <img
          src="/logo.svg"
          alt="DocuVerity"
          style={{ height: `${height - 8}px`, width: 'auto' }}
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
