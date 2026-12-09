import React from 'react';
import { NavLink } from 'react-router-dom';
import { Heart, Home, Search, ShoppingBag, User } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';
import { useWishlistStore } from '../../store/useWishlistStore';

export const BottomNavigation: React.FC = () => {
  const cartCount = useCartStore((s) => s.getTotalCount());
  const wishlistCount = useWishlistStore((s) => s.items.length);

  const navItems = [
    { to: '/', label: 'Home', icon: Home, end: true },
    { to: '/shop', label: 'Shop', icon: Search, end: false },
    {
      to: '/wishlist',
      label: 'Wishlist',
      icon: Heart,
      badge: wishlistCount > 0 ? wishlistCount : undefined,
      end: false,
    },
    {
      to: '/cart',
      label: 'Cart',
      icon: ShoppingBag,
      badge: cartCount > 0 ? cartCount : undefined,
      end: false,
    },
    { to: '/account', label: 'Account', icon: User, end: false },
  ];

  return (
    <nav
      aria-label="Primary Navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E7E7E7] bg-white/95 backdrop-blur-sm pb-safe"
    >
      <div className="mx-auto grid h-16 max-w-lg grid-cols-5">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors ${
                  isActive
                    ? 'text-[#C9232D]'
                    : 'text-[#707070] hover:text-[#202124]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span className="absolute top-0 h-0.5 w-8 rounded-b-full bg-[#C9232D]" />
                  )}
                  <div className="relative">
                    <Icon
                      className="h-5 w-5"
                      strokeWidth={isActive ? 2.25 : 1.85}
                    />
                    {item.badge !== undefined && (
                      <span className="absolute -right-2.5 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#C9232D] px-1 text-[10px] font-bold text-white tabular-nums">
                        {item.badge > 99 ? '99+' : item.badge}
                      </span>
                    )}
                  </div>
                  <span className={isActive ? 'font-semibold' : ''}>
                    {item.label}
                  </span>
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};
