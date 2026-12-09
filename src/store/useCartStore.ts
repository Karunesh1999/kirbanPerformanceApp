import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, Coupon, Product } from '../types';

const DEMO_COUPONS: Coupon[] = [
  {
    code: 'TURBO6',
    description: 'Demo promotional code (10% off subtotal)',
    discountPercent: 10,
  },
  {
    code: 'KIRBAN5',
    description: 'Demo loyalty code (5% off subtotal)',
    discountPercent: 5,
  },
];

interface CartState {
  items: CartItem[];
  appliedCoupon: Coupon | null;
  couponError: string | null;
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  getTotalCount: () => number;
  getSubtotal: () => number;
  getDiscountAmount: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      appliedCoupon: null,
      couponError: null,

      addItem: (product, quantity = 1) => {
        set((state) => {
          const existing = state.items.find((i) => i.product.id === product.id);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.product.id === product.id
                  ? { ...i, quantity: Math.min(99, i.quantity + quantity) }
                  : i
              ),
            };
          }
          return {
            items: [...state.items, { product, quantity: Math.max(1, quantity) }],
          };
        });
      },

      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter((i) => i.product.id !== productId),
        }));
      },

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }
        set((state) => ({
          items: state.items.map((i) =>
            i.product.id === productId
              ? { ...i, quantity: Math.min(99, quantity) }
              : i
          ),
        }));
      },

      clearCart: () => set({ items: [], appliedCoupon: null, couponError: null }),

      applyCoupon: (rawCode) => {
        const normalized = rawCode.trim().toUpperCase();
        if (!normalized) {
          set({ couponError: 'Please enter a coupon code.' });
          return false;
        }
        const match = DEMO_COUPONS.find((c) => c.code === normalized);
        if (!match) {
          set({
            couponError:
              'Code not recognized. Try demo code TURBO6 or KIRBAN5 (live promo validation requires backend).',
          });
          return false;
        }
        set({ appliedCoupon: match, couponError: null });
        return true;
      },

      removeCoupon: () => set({ appliedCoupon: null, couponError: null }),

      getTotalCount: () =>
        get().items.reduce((sum, item) => sum + item.quantity, 0),

      getSubtotal: () =>
        get().items.reduce(
          (sum, item) => sum + item.product.price * item.quantity,
          0
        ),

      getDiscountAmount: () => {
        const subtotal = get().getSubtotal();
        const coupon = get().appliedCoupon;
        if (!coupon) return 0;
        return Number(((subtotal * coupon.discountPercent) / 100).toFixed(2));
      },
    }),
    {
      name: 'kirban_cart_storage',
      partialize: (state) => ({
        items: state.items,
        appliedCoupon: state.appliedCoupon,
      }),
    }
  )
);
