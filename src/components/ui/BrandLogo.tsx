import React from 'react';

export interface BrandLogoProps {
  className?: string;
  variant?: 'light' | 'dark' | 'on-navy';
  height?: number;
}

const LOGO_ASPECT_RATIO = 855 / 245;

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  variant = 'light',
  height = 40,
}) => {
  if (variant === 'on-navy') {
    const imgHeight = height - 6;
    const imgWidth = Math.round(imgHeight * LOGO_ASPECT_RATIO);
    return (
      <div className={`inline-flex items-center px-3.5 py-1.5 rounded-full bg-white border border-white/20 shadow-sm ${className}`}>
        <img
          src="/logo.svg"
          alt="DocuVerity"
          width={imgWidth}
          height={imgHeight}
          decoding="async"
          style={{ height: `${imgHeight}px`, width: 'auto' }}
          className="block"
        />
      </div>
    );
  }

  const imgWidth = Math.round(height * LOGO_ASPECT_RATIO);
  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <img
        src="/logo.svg"
        alt="DocuVerity"
        width={imgWidth}
        height={height}
        decoding="async"
        style={{ height: `${height}px`, width: 'auto' }}
        className="block"
      />
    </div>
  );
};
