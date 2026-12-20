import React from 'react';

interface StampProps {
  label: string;
  variant?: 'red' | 'green' | 'gold';
  className?: string;
}

const VARIANT_CLASSES: Record<NonNullable<StampProps['variant']>, string> = {
  red: 'border-[#9E2A2B] text-[#9E2A2B]',
  green: 'border-[#1F6B45] text-[#1F6B45]',
  gold: 'border-[#8C651E] text-[#8C651E]',
};

export const Stamp: React.FC<StampProps> = ({ label, variant = 'red', className = '' }) => {
  return (
    <span
      className={`animate-stamp font-typewriter inline-block select-none rounded-[2px] border-2 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.18em] outline outline-1 outline-offset-2 ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {label}
    </span>
  );
};
