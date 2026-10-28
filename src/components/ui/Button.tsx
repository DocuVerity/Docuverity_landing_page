import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'quiet' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  as?: 'button' | 'a';
  href?: string;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) => {
  const base =
    'inline-flex items-center justify-center gap-2 font-bold transition-all duration-150 rounded-[8px] focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer';

  const sizeClasses = {
    sm: 'text-xs px-3 py-1.5 min-h-[36px]',
    md: 'text-[13px] px-4 py-2 min-h-[42px]',
    lg: 'text-sm px-5 py-2.5 min-h-[46px]',
  };

  const variantClasses = {
    primary:
      'bg-accent text-white hover:bg-[#1D4ED8] shadow-button hover:shadow-[0_10px_24px_rgba(37,99,235,0.30)]',
    secondary:
      'bg-soft text-ink border border-line hover:border-brand-mid hover:bg-white',
    quiet:
      'bg-transparent text-ink border border-line hover:bg-soft hover:border-brand-mid',
    danger:
      'bg-danger text-white hover:bg-[#991B1B]',
  };

  return (
    <button
      className={`${base} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
