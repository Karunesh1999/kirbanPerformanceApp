import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { HomePage } from '../pages/home/HomePage';
import { ShopPage } from '../pages/shop/ShopPage';
import { CategoriesPage } from '../pages/shop/CategoriesPage';
import { ProductListingPage } from '../pages/shop/ProductListingPage';
import { SearchPage } from '../pages/search/SearchPage';
import { VehicleFinderPage } from '../pages/vehicle/VehicleFinderPage';
import { VehicleResultsPage } from '../pages/vehicle/VehicleResultsPage';
import { ProductDetailPage } from '../pages/product/ProductDetailPage';
import { WishlistPage } from '../pages/wishlist/WishlistPage';
import { CartPage } from '../pages/cart/CartPage';
import { CheckoutPage, OrderConfirmationPage } from '../pages/checkout/CheckoutFlowPage';
import {
  AccountPage,
  AddressesPage,
  ForgotPasswordPage,
  LoginPage,
  ProfilePage,
  RegisterPage,
} from '../pages/account/AccountPage';
import { OrderDetailPage, OrdersListPage } from '../pages/orders/OrdersPages';
import {
  CarDetailPage,
  CarsForSalePage,
  ClassifiedDetailPage,
  ClassifiedsPage,
} from '../pages/classifieds/CarsAndClassifiedsPages';
import { ResourceDetailPage, ResourcesPage } from '../pages/resources/ResourcesPages';
import { ArticleDetailPage, ArticlesPage } from '../pages/articles/ArticlesPages';
import { DealerLocatorPage } from '../pages/dealer/DealerLocatorPage';
import {
  AboutPage,
  ContactPage,
  FaqPage,
  NotFoundPage,
  SupportDetailPage,
  SupportHubPage,
} from '../pages/support/SupportAndCompanyPages';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/shop" element={<ShopPage />} />
      <Route path="/shop/categories" element={<CategoriesPage />} />
      <Route path="/shop/category/:slug" element={<ProductListingPage />} />
      <Route path="/shop/make/:make" element={<ProductListingPage />} />

      <Route path="/search" element={<SearchPage />} />
      <Route path="/search/results" element={<SearchPage />} />

      <Route path="/vehicle-finder" element={<VehicleFinderPage />} />
      <Route path="/vehicle-finder/results" element={<VehicleResultsPage />} />

      <Route path="/product/:slug" element={<ProductDetailPage />} />
      <Route path="/wishlist" element={<WishlistPage />} />
      <Route path="/cart" element={<CartPage />} />

      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/checkout/address" element={<CheckoutPage />} />
      <Route path="/checkout/shipping" element={<CheckoutPage />} />
      <Route path="/checkout/review" element={<CheckoutPage />} />
      <Route path="/order-confirmation" element={<OrderConfirmationPage />} />

      <Route path="/account" element={<AccountPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/addresses" element={<AddressesPage />} />
      <Route path="/orders" element={<OrdersListPage />} />
      <Route path="/orders/:id" element={<OrderDetailPage />} />

      <Route path="/cars-for-sale" element={<CarsForSalePage />} />
      <Route path="/cars-for-sale/:id" element={<CarDetailPage />} />
      <Route path="/classifieds" element={<ClassifiedsPage />} />
      <Route path="/classifieds/:id" element={<ClassifiedDetailPage />} />

      <Route path="/resources" element={<ResourcesPage />} />
      <Route path="/resources/:id" element={<ResourceDetailPage />} />

      <Route path="/articles" element={<ArticlesPage />} />
      <Route path="/articles/:slug" element={<ArticleDetailPage />} />

      <Route path="/dealer-locator" element={<DealerLocatorPage />} />

      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/support" element={<SupportHubPage />} />
      <Route
        path="/support/shipping"
        element={<SupportDetailPage section="ordering" />}
      />
      <Route
        path="/support/returns"
        element={<SupportDetailPage section="warrantyReturns" />}
      />
      <Route
        path="/support/warranty"
        element={<SupportDetailPage section="warrantyReturns" />}
      />
      <Route
        path="/support/technical"
        element={<SupportDetailPage section="technicalSupport" />}
      />
      <Route
        path="/support/international"
        element={<SupportDetailPage section="international" />}
      />
      <Route path="/faq" element={<FaqPage />} />

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};
