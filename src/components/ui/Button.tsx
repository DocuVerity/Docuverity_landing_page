import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'quiet' | 'danger' | 'white';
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
    'group inline-flex items-center justify-center gap-2 font-bold select-none transition-all duration-200 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-royal-500 focus-visible:ring-offset-2 active:scale-[0.985] disabled:opacity-50 disabled:pointer-events-none cursor-pointer tracking-tight';

  const sizeClasses = {
    sm: 'text-xs px-3.5 py-1.5 min-h-[34px]',
    md: 'text-[13px] px-5 py-2.5 min-h-[42px]',
    lg: 'text-sm px-6 py-3.5 min-h-[48px]',
  };

  const variantClasses = {
    primary:
      'bg-gradient-to-r from-royal-600 via-royal-500 to-royal-600 bg-[length:200%_auto] text-white border border-royal-400/40 shadow-[0_1px_2px_rgba(10,31,68,0.12),inset_0_1px_0_rgba(255,255,255,0.28),0_4px_16px_rgba(37,99,235,0.28)] hover:shadow-[0_8px_24px_rgba(37,99,235,0.42),inset_0_1px_0_rgba(255,255,255,0.4),0_0_0_1px_rgba(37,99,235,0.4)] hover:-translate-y-0.5 active:translate-y-0 btn-shine',
    secondary:
      'bg-gradient-to-b from-white via-white to-[#F8FAFC] text-ink border border-[#D9E2EC] shadow-[0_1px_2px_rgba(10,31,68,0.05),inset_0_1px_0_rgba(255,255,255,1)] hover:border-royal-400/80 hover:bg-white hover:text-royal-600 hover:shadow-[0_6px_20px_rgba(37,99,235,0.12),inset_0_1px_0_rgba(255,255,255,1)] hover:-translate-y-0.5 active:translate-y-0 active:bg-[#F1F5F9]',
    quiet:
      'bg-transparent text-ink/85 border border-line/70 hover:border-royal-300 hover:bg-royal-50/70 hover:text-royal-600 shadow-xs hover:shadow-sm hover:-translate-y-0.5 active:translate-y-0',
    danger:
      'bg-gradient-to-b from-[#DC2626] to-[#B91C1C] text-white border border-red-500/40 shadow-[0_1px_2px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.25),0_4px_14px_rgba(220,38,38,0.25)] hover:shadow-[0_8px_24px_rgba(220,38,38,0.4),inset_0_1px_0_rgba(255,255,255,0.35)] hover:-translate-y-0.5 active:translate-y-0',
    white:
      'bg-white text-navy-950 font-extrabold border border-white/80 shadow-[0_2px_4px_rgba(0,0,0,0.1),inset_0_1px_0_#ffffff,0_8px_24px_rgba(255,255,255,0.25)] hover:bg-royal-50 hover:shadow-[0_10px_32px_rgba(255,255,255,0.4),0_0_0_1px_rgba(255,255,255,0.9)] hover:-translate-y-0.5 active:translate-y-0 btn-shine',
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
