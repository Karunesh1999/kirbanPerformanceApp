import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag, Tag, X } from 'lucide-react';
import { MainLayout } from '../../components/layout/MainLayout';
import { useCartStore } from '../../store/useCartStore';
import { CartItemRow } from '../../components/cart/CartItemRow';
import { EmptyState } from '../../components/common/StateViews';
import { PrimaryButton, SecondaryButton } from '../../components/common/Buttons';

export const CartPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    items,
    appliedCoupon,
    couponError,
    updateQuantity,
    removeItem,
    applyCoupon,
    removeCoupon,
    getSubtotal,
    getDiscountAmount,
  } = useCartStore();

  const [couponInput, setCouponInput] = useState('');

  const subtotal = getSubtotal();
  const discount = getDiscountAmount();
  const estimatedTotal = Math.max(0, subtotal - discount);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (applyCoupon(couponInput)) {
      setCouponInput('');
    }
  };

  return (
    <MainLayout title="Shopping Cart">
      <div className="space-y-4 px-3.5 pt-3">
        {items.length === 0 ? (
          <EmptyState
            icon={<ShoppingBag className="h-6 w-6" />}
            title="Your Cart is Empty"
            description="Add restoration or performance parts from the Kirban catalog to begin checkout."
            actionLabel="Continue Shopping"
            onAction={() => navigate('/shop')}
          />
        ) : (
          <>
            <div className="space-y-2.5">
              {items.map((item) => (
                <CartItemRow
                  key={item.product.id}
                  item={item}
                  onUpdateQty={(q) => updateQuantity(item.product.id, q)}
                  onRemove={() => removeItem(item.product.id)}
                />
              ))}
            </div>

            {/* Coupon Box */}
            <div className="rounded-2xl border border-[#E7E7E7] bg-white p-4">
              <p className="mb-2 flex items-center gap-1.5 text-xs font-bold text-[#202124]">
                <Tag className="h-3.5 w-3.5 text-[#C9232D]" />
                Promo / Coupon Code
              </p>
              {appliedCoupon ? (
                <div className="flex items-center justify-between rounded-xl bg-[#27834A]/10 px-3 py-2 text-xs">
                  <div>
                    <span className="font-bold text-[#27834A]">
                      {appliedCoupon.code}
                    </span>{' '}
                    <span className="text-[#202124]">
                      ({appliedCoupon.discountPercent}% off — {appliedCoupon.description})
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={removeCoupon}
                    aria-label="Remove coupon"
                    className="text-[#707070] hover:text-[#C9232D]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Enter code (demo: TURBO6)"
                    className="h-10 flex-1 rounded-xl border border-[#E7E7E7] px-3 text-sm text-[#202124] focus:border-[#C9232D] focus:outline-none"
                  />
                  <SecondaryButton size="sm" type="submit">
                    Apply
                  </SecondaryButton>
                </form>
              )}
              {couponError && (
                <p className="mt-1.5 text-xs text-[#C9232D]">{couponError}</p>
              )}
            </div>

            {/* Summary */}
            <div className="rounded-2xl border border-[#E7E7E7] bg-white p-4 space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-[#707070]">Subtotal</span>
                <span className="font-semibold text-[#202124] tabular-nums">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#27834A]">
                  <span>Discount ({appliedCoupon?.code})</span>
                  <span className="font-semibold tabular-nums">
                    -${discount.toFixed(2)}
                  </span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-[#707070]">Shipping</span>
                <span className="text-xs font-medium text-[#707070]">
                  Confirmed at checkout / USPS
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#707070]">Tax</span>
                <span className="text-xs font-medium text-[#707070]">
                  Calculated by destination
                </span>
              </div>
              <div className="flex justify-between border-t border-[#E7E7E7] pt-2.5 text-base font-extrabold text-[#202124]">
                <span>Estimated Total</span>
                <span className="tabular-nums">${estimatedTotal.toFixed(2)}</span>
              </div>
            </div>

            <div className="space-y-2.5 pt-1">
              <PrimaryButton
                fullWidth
                size="lg"
                onClick={() => navigate('/checkout')}
              >
                Proceed to Checkout
              </PrimaryButton>
              <SecondaryButton
                fullWidth
                onClick={() => navigate('/shop')}
              >
                Continue Shopping
              </SecondaryButton>
            </div>
          </>
        )}
      </div>
    </MainLayout>
  );
};
