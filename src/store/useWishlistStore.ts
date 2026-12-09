import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product } from '../types';

interface WishlistState {
  items: Product[];
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: string) => void;
  toggleWishlist: (product: Product) => boolean;
  isInWishlist: (productId: string) => boolean;
  clearWishlist: () => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],

      addToWishlist: (product) => {
        if (get().isInWishlist(product.id)) return;
        set((state) => ({ items: [product, ...state.items] }));
      },

      removeFromWishlist: (productId) => {
        set((state) => ({
          items: state.items.filter((p) => p.id !== productId),
        }));
      },

      toggleWishlist: (product) => {
        const exists = get().isInWishlist(product.id);
        if (exists) {
          get().removeFromWishlist(product.id);
          return false;
        }
        get().addToWishlist(product);
        return true;
      },

      isInWishlist: (productId) =>
        get().items.some((p) => p.id === productId),

      clearWishlist: () => set({ items: [] }),
    }),
    {
      name: 'kirban_wishlist_storage',
    }
  )
);
