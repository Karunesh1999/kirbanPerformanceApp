import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, Menu, Search, ShoppingBag } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';

interface AppHeaderProps {
  title?: string;
  showBack?: boolean;
  onMenuOpen?: () => void;
  showSearchIcon?: boolean;
  showWishlistIcon?: boolean;
  showCartIcon?: boolean;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  title,
  showBack = false,
  onMenuOpen,
  showSearchIcon = true,
  showWishlistIcon = true,
  showCartIcon = true,
}) => {
  const navigate = useNavigate();
  const cartCount = useCartStore((s) => s.getTotalCount());

  return (
    <header className="sticky top-0 z-30 border-b border-[#E7E7E7] bg-white">
      <div className="mx-auto flex h-14 max-w-3xl items-center justify-between gap-2 px-3">
        <div className="flex min-w-0 items-center gap-2">
          {showBack ? (
            <button
              type="button"
              onClick={() => navigate(-1)}
              aria-label="Go back"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#202124] hover:bg-[#F8F8F8]"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onMenuOpen}
              aria-label="Open menu"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#202124] hover:bg-[#F8F8F8]"
            >
              <Menu className="h-5 w-5" />
            </button>
          )}

          {title ? (
            <h1 className="truncate text-base font-bold tracking-tight text-[#202124]">
              {title}
            </h1>
          ) : (
            <Link to="/" className="flex items-center gap-2">
              <img
                src="/assets/logo/kirban-logo-mobile.png"
                alt="Kirban Performance"
                className="h-8 w-auto object-contain"
              />
            </Link>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1">
          {showSearchIcon && (
            <Link
              to="/search"
              aria-label="Search parts"
              className="flex h-10 w-10 items-center justify-center rounded-xl text-[#202124] hover:bg-[#F8F8F8]"
            >
              <Search className="h-5 w-5" />
            </Link>
          )}
          {showWishlistIcon && (
            <Link
              to="/wishlist"
              aria-label="Wishlist"
              className="flex h-10 w-10 items-center justify-center rounded-xl text-[#202124] hover:bg-[#F8F8F8]"
            >
              <Heart className="h-5 w-5" />
            </Link>
          )}
          {showCartIcon && (
            <Link
              to="/cart"
              aria-label="Shopping cart"
              className="relative flex h-10 w-10 items-center justify-center rounded-xl text-[#202124] hover:bg-[#F8F8F8]"
            >
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute right-1.5 top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#C9232D] px-1 text-[10px] font-bold text-white tabular-nums">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};
