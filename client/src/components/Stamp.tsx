import React from 'react';

interface StampProps {
  label: string;
  variant?: 'red' | 'green' | 'gold';
  className?: string;
}

const VARIANT_CLASSES: Record<NonNullable<StampProps['variant']>, string> = {
  red: 'border-[#B91C1C] text-[#B91C1C]',
  green: 'border-[#15803D] text-[#15803D]',
  gold: 'border-[#9A7B16] text-[#9A7B16]',
};

export const Stamp: React.FC<StampProps> = ({ label, variant = 'red', className = '' }) => {
  return (
    <span
      className={`animate-stamp inline-block select-none rounded border-2 px-2.5 py-0.5 font-mono-code text-xs font-bold uppercase tracking-widest outline outline-1 outline-offset-2 ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {label}
    </span>
  );
};
