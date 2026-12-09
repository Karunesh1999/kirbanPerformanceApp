import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { MainLayout } from '../../components/layout/MainLayout';
import { useWishlistStore } from '../../store/useWishlistStore';
import { useCartStore } from '../../store/useCartStore';
import { EmptyState } from '../../components/common/StateViews';
import { PriceDisplay } from '../../components/common/PriceDisplay';
import { PrimaryButton } from '../../components/common/Buttons';

export const WishlistPage: React.FC = () => {
  const navigate = useNavigate();
  const { items, removeFromWishlist } = useWishlistStore();
  const addItem = useCartStore((s) => s.addItem);

  const handleMoveToCart = (productId: string) => {
    const prod = items.find((i) => i.id === productId);
    if (!prod) return;
    addItem(prod, 1);
    removeFromWishlist(productId);
  };

  return (
    <MainLayout title="Wishlist">
      <div className="space-y-3 px-3.5 pt-3">
        {items.length === 0 ? (
          <EmptyState
            icon={<Heart className="h-6 w-6" />}
            title="Your Wishlist is Empty"
            description="Save Buick Grand National, G-Body, and muscle car parts here to easily revisit or move to your cart."
            actionLabel="Explore Parts"
            onAction={() => navigate('/shop')}
          />
        ) : (
          <>
            <p className="text-xs font-medium text-[#707070]">
              {items.length} saved {items.length === 1 ? 'item' : 'items'}
            </p>
            {items.map((product) => (
              <div
                key={product.id}
                className="flex gap-3 rounded-2xl border border-[#E7E7E7] bg-white p-3"
              >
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
                          #{product.partNumber}
                        </p>
                      )}
                      <Link
                        to={`/product/${product.slug}`}
                        className="line-clamp-2 text-sm font-semibold text-[#202124]"
                      >
                        {product.name}
                      </Link>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromWishlist(product.id)}
                      aria-label={`Remove ${product.name}`}
                      className="rounded-lg p-1.5 text-[#707070] hover:text-[#C9232D]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <PriceDisplay price={product.price} size="sm" />
                    <PrimaryButton
                      size="sm"
                      onClick={() => handleMoveToCart(product.id)}
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      Move to Cart
                    </PrimaryButton>
                  </div>
                </div>
              </div>
            ))}
          </>
        )}
      </div>
    </MainLayout>
  );
};
