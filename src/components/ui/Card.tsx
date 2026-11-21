import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
  foldedCorner?: boolean;
}

export const Card: React.FC<CardProps> = ({
  hoverable = false,
  foldedCorner = false,
  className = '',
  children,
  ...props
}) => {
  return (
    <div
      className={`relative bg-white border border-line rounded-card shadow-card transition-all duration-300 ${
        hoverable
          ? 'hover:-translate-y-1 hover:border-royal-400/40 hover:shadow-card-hover'
          : ''
      } ${foldedCorner ? 'folded-corner' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
