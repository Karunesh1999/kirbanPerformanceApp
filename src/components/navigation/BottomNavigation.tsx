import React from 'react';
import { NavLink } from 'react-router-dom';
import { Heart, Home, Search, User } from 'lucide-react';
import { useWishlistStore } from '../../store/useWishlistStore';

export const BottomNavigation: React.FC = () => {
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
    { to: '/account', label: 'Account', icon: User, end: false },
  ];

  return (
    <nav
      aria-label="Primary Navigation"
      className="pointer-events-none fixed inset-x-0 bottom-3 z-40 px-4 pb-safe"
    >
      <div className="pointer-events-auto mx-auto grid h-14 max-w-[260px] grid-cols-4 items-center rounded-full border border-[#E7E7E7]/80 bg-white/90 px-2 shadow-[0_8px_30px_rgb(0,0,0,0.12)] backdrop-blur-md">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              aria-label={item.label}
              className={({ isActive }) =>
                `relative mx-0.5 flex h-10 items-center justify-center rounded-full transition-all ${
                  isActive
                    ? 'bg-[#C9232D]/10 text-[#C9232D]'
                    : 'text-[#707070] hover:text-[#202124]'
                }`
              }
            >
              {({ isActive }) => (
                <>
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
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};
