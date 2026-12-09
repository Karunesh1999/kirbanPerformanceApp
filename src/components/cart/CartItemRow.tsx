import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import type { CartItem } from '../../types';
import { QuantitySelector } from '../common/QuantitySelector';
import { PriceDisplay } from '../common/PriceDisplay';

interface CartItemRowProps {
  item: CartItem;
  onUpdateQty: (qty: number) => void;
  onRemove: () => void;
}

export const CartItemRow: React.FC<CartItemRowProps> = ({
  item,
  onUpdateQty,
  onRemove,
}) => {
  const { product, quantity } = item;

  return (
    <div className="flex gap-3 rounded-2xl border border-[#E7E7E7] bg-white p-3">
      <Link
        to={`/product/${product.slug}`}
        className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#F8F8F8] p-2"
      >
        {product.images[0] ? (
          <img
            src={product.images[0]}
            alt={product.name}
            className="h-full w-full object-contain"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-[10px] text-[#707070]">
            No Image
          </div>
        )}
      </Link>

      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            {product.partNumber && (
              <p className="text-[11px] font-medium text-[#707070]">
                Part #{product.partNumber}
              </p>
            )}
            <Link
              to={`/product/${product.slug}`}
              className="line-clamp-2 text-sm font-semibold leading-snug text-[#202124] hover:text-[#C9232D]"
            >
              {product.name}
            </Link>
          </div>
          <button
            type="button"
            onClick={onRemove}
            aria-label={`Remove ${product.name}`}
            className="rounded-lg p-1.5 text-[#707070] hover:bg-[#F8F8F8] hover:text-[#C9232D]"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-2">
          <QuantitySelector
            compact
            value={quantity}
            onChange={onUpdateQty}
          />
          <PriceDisplay
            price={Number((product.price * quantity).toFixed(2))}
            size="sm"
          />
        </div>
      </div>
    </div>
  );
};
