import React from 'react';
import { Minus, Plus } from 'lucide-react';

interface QuantitySelectorProps {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  compact?: boolean;
}

export const QuantitySelector: React.FC<QuantitySelectorProps> = ({
  value,
  onChange,
  min = 1,
  max = 99,
  compact = false,
}) => {
  const height = compact ? 'h-8' : 'h-10';
  const btnWidth = compact ? 'w-8' : 'w-10';

  return (
    <div
      className={`inline-flex items-center rounded-xl border border-[#E7E7E7] bg-white ${height}`}
    >
      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        className={`flex h-full items-center justify-center text-[#202124] transition-colors hover:text-[#C9232D] disabled:opacity-35 ${btnWidth}`}
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span className="min-w-[28px] text-center text-sm font-semibold text-[#202124] tabular-nums">
        {value}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        className={`flex h-full items-center justify-center text-[#202124] transition-colors hover:text-[#C9232D] disabled:opacity-35 ${btnWidth}`}
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
};
