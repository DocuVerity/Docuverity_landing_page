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
    'inline-flex items-center justify-center gap-2 font-bold transition-all duration-200 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-royal-500 focus-visible:ring-offset-2 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer';

  const sizeClasses = {
    sm: 'text-xs px-3.5 py-1.5 min-h-[36px]',
    md: 'text-[13px] px-5 py-2.5 min-h-[42px]',
    lg: 'text-sm px-6 py-3 min-h-[48px]',
  };

  const variantClasses = {
    primary:
      'bg-gradient-to-r from-royal-600 via-royal-500 to-royal-600 bg-[length:200%_auto] text-white hover:shadow-[0_8px_24px_rgba(37,99,235,0.35)] hover:-translate-y-0.5 active:translate-y-0 btn-shine',
    secondary:
      'bg-soft text-ink border border-line hover:border-royal-400 hover:bg-white hover:text-royal-600 shadow-sm',
    quiet:
      'bg-transparent text-ink border border-line hover:bg-soft hover:border-royal-400/60',
    danger:
      'bg-danger text-white hover:bg-[#991B1B] shadow-sm',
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
