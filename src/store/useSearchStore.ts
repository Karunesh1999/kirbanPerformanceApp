import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SearchState {
  recentSearches: string[];
  recentlyViewedIds: string[];
  addSearchTerm: (term: string) => void;
  removeSearchTerm: (term: string) => void;
  clearSearchHistory: () => void;
  addRecentlyViewed: (productId: string) => void;
}

export const useSearchStore = create<SearchState>()(
  persist(
    (set) => ({
      recentSearches: ['Grand National', 'ZDDPlus', '6796', 'GNX Fender Flares'],
      recentlyViewedIds: [],

      addSearchTerm: (term) => {
        const clean = term.trim();
        if (!clean) return;
        set((state) => ({
          recentSearches: [
            clean,
            ...state.recentSearches.filter(
              (t) => t.toLowerCase() !== clean.toLowerCase()
            ),
          ].slice(0, 8),
        }));
      },

      removeSearchTerm: (term) => {
        set((state) => ({
          recentSearches: state.recentSearches.filter((t) => t !== term),
        }));
      },

      clearSearchHistory: () => set({ recentSearches: [] }),

      addRecentlyViewed: (productId) => {
        set((state) => ({
          recentlyViewedIds: [
            productId,
            ...state.recentlyViewedIds.filter((id) => id !== productId),
          ].slice(0, 10),
        }));
      },
    }),
    {
      name: 'kirban_search_storage',
    }
  )
);
