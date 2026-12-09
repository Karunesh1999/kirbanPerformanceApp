# Kirban Performance — Mobile-First E-Commerce Application

A complete, mobile-first React + TypeScript + Tailwind CSS automotive e-commerce application built around the official **Kirban Performance** catalog, brand heritage, and customer service policies (`https://www.kirbanperformance.com/`).

## Technology Stack

- **Framework:** React 19 + Vite + TypeScript
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) with `Inter` typography
- **Routing:** `react-router-dom`
- **State & Persistence:** `zustand` (`localStorage` persistence for Cart, Wishlist, Selected Vehicle, Demo Auth/Orders, and Search History)
- **Data Fetching:** `@tanstack/react-query` + service layer (`src/services/catalogService.ts`)
- **Forms & Validation:** `react-hook-form` + `zod` (`@hookform/resolvers`)
- **Icons:** `lucide-react`

## Implemented Screens & Features

- **Home (`/`)**: Brand header, search entry, hero promotional carousel, Shop by Vehicle, Shop by Category, Featured Parts, New Arrivals, Popular Sections, Buick Grand National & T-Type showcase, Accessories & ZDDPlus, Kirban Inner Circle articles, Company Heritage, and Customer Support links.
- **Shop & Categories (`/shop`, `/shop/categories`, `/shop/category/:slug`, `/shop/make/:make`)**: All 22 official Kirban Performance categories, Shop by Make (Buick, Chevrolet, Pontiac, Oldsmobile, Ford), recently viewed parts, grid/list toggle, sort selector, and filter drawer.
- **Vehicle Finder (`/vehicle-finder`, `/vehicle-finder/results`)**: 3-step Make → Model → Year selector with persisted vehicle summary, edit/clear controls, and compatible part filtering.
- **Search (`/search`, `/search/results`)**: Keyword and part-number search, instant suggestions, recent searches, popular searches, and filter/sort support.
- **Product Detail (`/product/:slug`)**: Multi-image gallery, part number, verified pricing, availability notice, description, specifications, vehicle compatibility, quantity selector, wishlist toggle, Add to Cart, Buy Now, shipping/warranty/installation info, related products, and sticky bottom purchase bar.
- **Wishlist (`/wishlist`) & Cart (`/cart`)**: Persisted wishlist with Move to Cart; live cart calculations, quantity controls, demo coupon validation (`TURBO6`, `KIRBAN5`), and transparent shipping/tax notes.
- **Checkout (`/checkout`, `/order-confirmation`)**: Multi-step validated checkout (Customer Info → Shipping Address → Shipping Method → Order Review → Payment Integration Placeholder).
- **Account & Orders (`/account`, `/login`, `/register`, `/forgot-password`, `/profile`, `/addresses`, `/orders`, `/orders/:id`)**: Demo authentication, profile editing, saved address book, and order record viewer.
- **Secondary Sections**: Cars for Sale (`/cars-for-sale`), Classified Ads (`/classifieds`), Catalogs & Tech Resources (`/resources`), Kirban Inner Circle (`/articles`), Dealer Locator (`/dealer-locator`), About (`/about`), Contact (`/contact`), Customer Support (`/support/*`), and FAQ (`/faq`).

## Features Requiring Backend Integration

1. **Live Catalog & Inventory Sync**: Real-time pricing, SKU stock counts, and full multi-thousand-item catalog pagination from Kirban Performance’s database.
2. **Payment Gateway Processing**: Live credit card / PayPal / Authorize.Net processing (currently a clearly marked placeholder).
3. **Live Shipping & Tax Calculation**: Real-time USPS / custom carrier rate calculation and destination sales tax.
4. **Authentication & Customer Accounts**: Server-backed login, registration, password reset emails, and persistent customer order history/tracking.
5. **Cars for Sale & Classified Submissions**: Live vehicle consignment inventory and user-submitted classified ads.
6. **Dealer Map Integration**: Interactive map SDK (e.g., Google Maps / Mapbox) for dealer search.

## Commands

```bash
npm install
npm run dev
npm run build
```
