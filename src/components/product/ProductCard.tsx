import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Check } from 'lucide-react';
import type { Product } from '../../types';
import { useWishlistStore } from '../../store/useWishlistStore';
import { useCartStore } from '../../store/useCartStore';
import { PriceDisplay } from '../common/PriceDisplay';

interface ProductCardProps {
  product: Product;
  layout?: 'grid' | 'list';
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  layout = 'grid',
}) => {
  const isWishlisted = useWishlistStore((s) => s.isInWishlist(product.id));
  const toggleWishlist = useWishlistStore((s) => s.toggleWishlist);
  const addItem = useCartStore((s) => s.addItem);
  const [justAdded, setJustAdded] = React.useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  if (layout === 'list') {
    return (
      <Link
        to={`/product/${product.slug}`}
        className="flex gap-3 rounded-2xl border border-[#E7E7E7] bg-white p-3 transition-colors hover:border-[#C9232D]/30"
      >
        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-[#F8F8F8] p-2">
          {product.images[0] ? (
            <img
              src={product.images[0]}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-contain"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-[10px] text-[#707070]">
              No Image
            </div>
          )}
        </div>
        <div className="flex min-w-0 flex-1 flex-col justify-between">
          <div>
            {product.partNumber && (
              <p className="text-[11px] font-medium text-[#707070]">
                Part #{product.partNumber}
              </p>
            )}
            <h3 className="mt-0.5 line-clamp-2 text-sm font-semibold leading-snug text-[#202124]">
              {product.name}
            </h3>
          </div>
          <div className="mt-2 flex items-center justify-between gap-2">
            <PriceDisplay
              price={product.price}
              originalPrice={product.originalPrice}
              size="sm"
            />
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleWishlist}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E7E7E7] text-[#707070] hover:text-[#C9232D]"
              >
                <Heart
                  className={`h-4 w-4 transition-transform ${
                    isWishlisted ? 'scale-110 fill-[#C9232D] text-[#C9232D]' : ''
                  }`}
                />
              </button>
              <button
                type="button"
                onClick={handleQuickAdd}
                aria-label="Add to cart"
                className={`flex h-8 items-center gap-1 rounded-lg px-2.5 text-xs font-semibold text-white transition-colors ${
                  justAdded ? 'bg-[#27834A]' : 'bg-[#C9232D] hover:bg-[#A91C25]'
                }`}
              >
                {justAdded ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Added
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-3.5 w-3.5" />
                    Add
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/product/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#E7E7E7] bg-white transition-colors hover:border-[#C9232D]/35"
    >
      <div className="relative aspect-square w-full overflow-hidden bg-white p-3">
        {product.images[0] ? (
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center rounded-xl bg-[#F8F8F8] text-xs text-[#707070]">
            Image Unavailable
          </div>
        )}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full border border-[#E7E7E7] bg-white/95 text-[#707070] shadow-xs transition-transform active:scale-90"
        >
          <Heart
            className={`h-4 w-4 ${
              isWishlisted ? 'fill-[#C9232D] text-[#C9232D]' : ''
            }`}
          />
        </button>
        {product.isNewArrival && (
          <span className="absolute left-2.5 top-2.5 rounded-md bg-[#202124] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
            New
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between border-t border-[#E7E7E7]/70 p-3">
        <div>
          {product.partNumber && (
            <p className="text-[11px] font-medium text-[#707070]">
              #{product.partNumber}
            </p>
          )}
          <h3 className="mt-0.5 line-clamp-2 text-xs font-semibold leading-snug text-[#202124] sm:text-sm">
            {product.name}
          </h3>
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-2">
          <PriceDisplay
            price={product.price}
            originalPrice={product.originalPrice}
            size="sm"
          />
          <button
            type="button"
            onClick={handleQuickAdd}
            aria-label="Add to cart"
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white transition-colors ${
              justAdded ? 'bg-[#27834A]' : 'bg-[#C9232D] hover:bg-[#A91C25]'
            }`}
          >
            {justAdded ? (
              <Check className="h-4 w-4" />
            ) : (
              <ShoppingBag className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </Link>
  );
};
