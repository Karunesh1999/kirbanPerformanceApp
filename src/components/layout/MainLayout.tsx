import React, { useState } from 'react';
import { AppHeader } from '../navigation/AppHeader';
import { BottomNavigation } from '../navigation/BottomNavigation';
import { SideMenu } from '../navigation/SideMenu';

interface MainLayoutProps {
  children: React.ReactNode;
  title?: string;
  showBack?: boolean;
  hideBottomNav?: boolean;
  hideHeader?: boolean;
  showSearchIcon?: boolean;
  showWishlistIcon?: boolean;
  showCartIcon?: boolean;
}

export const MainLayout: React.FC<MainLayoutProps> = ({
  children,
  title,
  showBack = false,
  hideBottomNav = false,
  hideHeader = false,
  showSearchIcon = true,
  showWishlistIcon = true,
  showCartIcon = true,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8F8F8] text-[#202124]">
      {!hideHeader && (
        <AppHeader
          title={title}
          showBack={showBack}
          onMenuOpen={() => setMenuOpen(true)}
          showSearchIcon={showSearchIcon}
          showWishlistIcon={showWishlistIcon}
          showCartIcon={showCartIcon}
        />
      )}

      <SideMenu open={menuOpen} onClose={() => setMenuOpen(false)} />

      <main
        className={`mx-auto w-full max-w-3xl ${
          hideBottomNav ? 'pb-8' : 'pb-24'
        }`}
      >
        {children}
      </main>

      {!hideBottomNav && <BottomNavigation />}
    </div>
  );
};
