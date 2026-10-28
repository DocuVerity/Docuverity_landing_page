import React from 'react';
import { CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';

export interface StatusBadgeProps {
  status: 'valid' | 'revoked' | 'invalid';
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className = '' }) => {
  const configs = {
    valid: {
      bg: 'bg-success-pale text-[#166534] border-[#BBF7D0]',
      icon: CheckCircle2,
      label: 'Valid',
    },
    revoked: {
      bg: 'bg-warning-pale text-warning border-[#FDE68A]',
      icon: AlertTriangle,
      label: 'Revoked',
    },
    invalid: {
      bg: 'bg-danger-pale text-danger border-[#FECDD3]',
      icon: XCircle,
      label: 'Invalid',
    },
  };

  const current = configs[status];
  const Icon = current.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold border ${current.bg} ${className}`}
    >
      <Icon size={13} strokeWidth={2.2} />
      <span>{current.label}</span>
    </span>
  );
};
