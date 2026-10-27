import React from 'react';
import { ShieldCheck } from 'lucide-react';

export default function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <ShieldCheck size={22} strokeWidth={1.9} />
    </span>
  );
}

