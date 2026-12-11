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
      className={`rounded-[22px] apple-glass-light ${
        hoverable ? 'apple-glass-hover' : ''
      } ${foldedCorner ? 'folded-corner' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
