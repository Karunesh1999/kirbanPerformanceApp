import React from 'react';

interface PriceDisplayProps {
  price: number;
  originalPrice?: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const PriceDisplay: React.FC<PriceDisplayProps> = ({
  price,
  originalPrice,
  size = 'md',
  className = '',
}) => {
  const formatted = `$${price.toFixed(2)}`;
  const hasDiscount = originalPrice !== undefined && originalPrice > price;

  const textSize =
    size === 'sm'
      ? 'text-sm'
      : size === 'lg'
        ? 'text-2xl'
        : 'text-base';

  return (
    <div className={`flex items-baseline gap-2 ${className}`}>
      <span className={`font-bold text-[#202124] tabular-nums ${textSize}`}>
        {formatted}
      </span>
      {hasDiscount && (
        <span className="text-xs text-[#707070] line-through tabular-nums">
          ${originalPrice.toFixed(2)}
        </span>
      )}
    </div>
  );
};
