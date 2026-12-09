import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Address, Order, UserProfile } from '../types';

interface AuthState {
  user: UserProfile | null;
  addresses: Address[];
  orders: Order[];
  isAuthenticated: boolean;
  loginDemo: (email: string, firstName?: string, lastName?: string) => void;
  registerDemo: (profile: Omit<UserProfile, 'id' | 'isDemo'>) => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  logout: () => void;
  addAddress: (address: Omit<Address, 'id'>) => void;
  updateAddress: (id: string, updates: Partial<Address>) => void;
  removeAddress: (id: string) => void;
  addOrderRecord: (order: Order) => void;
}

const DEFAULT_DEMO_ADDRESSES: Address[] = [
  {
    id: 'addr-demo-1',
    label: 'Home Garage (Demo)',
    fullName: 'Alex Mercer',
    street: '9000 Ogden Ave, Apt 2B',
    city: 'Brookfield',
    state: 'IL',
    zip: '60513',
    country: 'United States',
    phone: '215-555-0142',
    isDefault: true,
  },
];

const DEFAULT_DEMO_ORDERS: Order[] = [
  {
    id: 'ord-demo-1001',
    orderNumber: 'KP-DEMO-8701',
    date: '2026-11-18',
    status: 'demo_record',
    items: [
      {
        productId: 'p445',
        name: 'ZDDPlus 4 Ounce Bottle',
        partNumber: 'ZDDP-4OZ',
        price: 12.95,
        quantity: 2,
      },
      {
        productId: 'p128',
        name: 'Vacuum Block with Gasket',
        partNumber: '6796',
        price: 44.95,
        quantity: 1,
      },
    ],
    subtotal: 70.85,
    discount: 0,
    shippingCost: null,
    shippingMethod: 'USPS Priority Mail (Demo Record)',
    total: 70.85,
    shippingAddress: DEFAULT_DEMO_ADDRESSES[0],
    notes: 'Demonstration order record — live order history requires backend integration.',
  },
];

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      addresses: DEFAULT_DEMO_ADDRESSES,
      orders: DEFAULT_DEMO_ORDERS,
      isAuthenticated: false,

      loginDemo: (email, firstName = 'Kirban', lastName = 'Enthusiast') => {
        set({
          isAuthenticated: true,
          user: {
            id: 'demo-user-1',
            firstName,
            lastName,
            email,
            phone: '215-555-0199',
            isDemo: true,
          },
        });
      },

      registerDemo: (profile) => {
        set({
          isAuthenticated: true,
          user: {
            id: `demo-${Date.now()}`,
            ...profile,
            isDemo: true,
          },
        });
      },

      updateProfile: (updates) => {
        const current = get().user;
        if (!current) return;
        set({ user: { ...current, ...updates } });
      },

      logout: () => set({ isAuthenticated: false, user: null }),

      addAddress: (address) => {
        const id = `addr-${Date.now()}`;
        set((state) => {
          const base = address.isDefault
            ? state.addresses.map((a) => ({ ...a, isDefault: false }))
            : state.addresses;
          return { addresses: [...base, { ...address, id }] };
        });
      },

      updateAddress: (id, updates) => {
        set((state) => ({
          addresses: state.addresses.map((a) => {
            if (a.id === id) return { ...a, ...updates };
            if (updates.isDefault) return { ...a, isDefault: false };
            return a;
          }),
        }));
      },

      removeAddress: (id) => {
        set((state) => ({
          addresses: state.addresses.filter((a) => a.id !== id),
        }));
      },

      addOrderRecord: (order) => {
        set((state) => ({
          orders: [order, ...state.orders],
        }));
      },
    }),
    {
      name: 'kirban_auth_storage',
    }
  )
);
