import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ChevronRight,
  Phone,
  ShieldCheck,
  Truck,
  Award,
  Sparkles,
} from 'lucide-react';
import { MainLayout } from '../../components/layout/MainLayout';
import { SearchBar } from '../../components/common/SearchBar';
import { SectionHeader } from '../../components/common/SectionHeader';
import { VehicleSelector } from '../../components/vehicle/VehicleSelector';
import { ProductCard } from '../../components/product/ProductCard';
import { CategoryCard } from '../../components/category/CategoryCard';
import { CATEGORIES } from '../../data/categories';
import { PRODUCTS } from '../../data/products';
import { VEHICLE_MAKES } from '../../data/vehicles';
import { ARTICLES } from '../../data/articles';
import { COMPANY_INFO } from '../../data/company';

const HERO_SLIDES = [
  {
    image: '/assets/banners/hero-1.jpg',
    badge: 'Buick Grand National & Turbo-T',
    title: 'Precision Parts for Classic Turbo Regals',
    subtitle: 'Over 45 years servicing the collector car market.',
    ctaLabel: 'Shop Buick Parts',
    ctaTo: '/shop/make/buick',
  },
  {
    image: '/assets/banners/hero-2.webp',
    badge: 'G-Body Pro-Touring & Chassis',
    title: 'Suspension, Braces & Brake Upgrades',
    subtitle: 'Engineered for 1978–1987 GM G-Body coupes.',
    ctaLabel: 'Explore Suspension',
    ctaTo: '/shop/category/suspension-and-brake-parts',
  },
  {
    image: '/assets/banners/hero-3.jpg',
    badge: 'ZDDPlus™ & Maintenance',
    title: 'Protect Flat-Tappet Classic Engines',
    subtitle: 'Concentrated zinc & phosphorus oil additive.',
    ctaLabel: 'Shop ZDDPlus',
    ctaTo: '/shop/category/zddplus-oil-additive',
  },
];

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [heroIdx, setHeroIdx] = useState(0);

  const featuredCategories = CATEGORIES.filter((c) => c.featured).slice(0, 6);
  const featuredProducts = PRODUCTS.filter((p) => p.isFeatured);
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival);
  const buickParts = PRODUCTS.filter((p) => p.makeTags.includes('buick')).slice(0, 6);
  const merchAndAdditive = PRODUCTS.filter(
    (p) =>
      p.categorySlug === 'apparel-and-merchandise' ||
      p.categorySlug === 'zddplus-oil-additive'
  );
  const latestArticles = ARTICLES.slice(0, 3);
  const activeSlide = HERO_SLIDES[heroIdx];

  return (
    <MainLayout>
      <div className="space-y-6 px-3.5 pt-3">
        {/* Quick Search Entry */}
        <SearchBar
          value=""
          onChange={() => {}}
          readOnly
          onClick={() => navigate('/search')}
          placeholder="Search parts, #6796, Grand National, ZDDPlus..."
        />

        {/* 1. Promotional Hero Banner */}
        <section aria-label="Featured Promotions" className="relative overflow-hidden rounded-2xl border border-[#E7E7E7] bg-[#202124]">
          <div className="relative aspect-[16/9] w-full sm:aspect-[21/9]">
            <img
              src={activeSlide.image}
              alt={activeSlide.title}
              className="h-full w-full object-cover opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-4 text-white">
            </div>
          </div>
          <div className="flex items-center justify-center gap-1.5 bg-[#202124] py-2">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.title}
                type="button"
                aria-label={`Slide ${idx + 1}`}
                onClick={() => setHeroIdx(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  idx === heroIdx ? 'w-5 bg-[#C9232D]' : 'w-1.5 bg-white/40'
                }`}
              />
            ))}
          </div>
        </section>

        {/* 2. Shop by Vehicle */}
        <section>
          <SectionHeader
            title="Shop by Vehicle"           
            actionLabel="Vehicle Finder"
            actionTo="/vehicle-finder"
          />
          <VehicleSelector />
          <div className="no-scrollbar mt-2.5 flex gap-2 overflow-x-auto pb-1">
            {VEHICLE_MAKES.map((make) => (
              <Link
                key={make.id}
                to={`/shop/make/${make.slug}`}
                className="shrink-0 rounded-xl border border-[#E7E7E7] bg-white px-3.5 py-2 text-xs font-semibold text-[#202124] transition-colors hover:border-[#C9232D] hover:text-[#C9232D]"
              >
                {make.name}
              </Link>
            ))}
          </div>
        </section>

        {/* 3. Shop by Category */}
        <section>
          <SectionHeader
            title="Shop by Category"
           
            actionLabel="All Categories"
            actionTo="/shop/categories"
          />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {featuredCategories.map((cat) => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
        </section>

        {/* 4. Featured Products */}
        <section>
          <SectionHeader
            title="Featured Parts"
            
            actionLabel="Browse All"
            actionTo="/shop"
          />
          <div className="no-scrollbar flex gap-3 overflow-x-auto pb-1">
            {featuredProducts.map((product) => (
              <div key={product.id} className="w-[168px] shrink-0 sm:w-[190px]">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </section>

        {/* 5. New Arrivals */}
        <section>
          <SectionHeader
            title="New Arrivals"
           
            actionLabel="View All"
            actionTo="/shop"
          />
          <div className="no-scrollbar flex gap-3 overflow-x-auto pb-1">
            {newArrivals.map((product) => (
              <div key={product.id} className="w-[168px] shrink-0 sm:w-[190px]">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </section>

        {/* 6. Popular Sections */}
        <section>
          <SectionHeader title="Popular Sections" />
          <div className="grid grid-cols-2 gap-2.5">
            {[
              { title: 'Cars for Sale', sub: 'Collector Vehicles', to: '/cars-for-sale' },
              { title: 'Classified Ads', sub: 'Community Listings', to: '/classifieds' },
              { title: 'Catalogs & Tech', sub: 'Guides & Parts Lists', to: '/resources' },
              { title: 'Dealer Locator', sub: 'Sales & Support', to: '/dealer-locator' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="flex items-center justify-between rounded-2xl border border-[#E7E7E7] bg-white p-3.5 transition-colors hover:border-[#C9232D]/35"
              >
                <div>
                  <p className="text-sm font-bold text-[#202124]">{item.title}</p>
                  <p className="text-[11px] text-[#707070]">{item.sub}</p>
                </div>
                <ChevronRight className="h-4 w-4 text-[#C9232D]" />
              </Link>
            ))}
          </div>
        </section>

        {/* 7. Featured Buick & Grand National Parts */}
        <section>
          <SectionHeader
            title="Buick Grand National & T-Type"
            
            actionLabel="Shop Buick"
            actionTo="/shop/make/buick"
          />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {buickParts.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* 8. Accessories, Apparel & ZDDPlus */}
        <section>
          <SectionHeader
            title="Accessories & ZDDPlus™"
            
            actionLabel="View More"
            actionTo="/shop/category/apparel-and-merchandise"
          />
          <div className="no-scrollbar flex gap-3 overflow-x-auto pb-1">
            {merchAndAdditive.map((product) => (
              <div key={product.id} className="w-[168px] shrink-0 sm:w-[190px]">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </section>

        {/* 9. Latest Kirban Inner Circle Articles */}
        <section>
          <SectionHeader
            title="Kirban Inner Circle"
            
            actionLabel="All Articles"
            actionTo="/articles"
          />
          <div className="space-y-2.5">
            {latestArticles.map((article) => (
              <Link
                key={article.id}
                to={`/articles/${article.slug}`}
                className="flex gap-3 rounded-2xl border border-[#E7E7E7] bg-white p-3 transition-colors hover:border-[#C9232D]/35"
              >
                {article.image && (
                  <img
                    src={article.image}
                    alt={article.title}
                    loading="lazy"
                    className="h-20 w-24 shrink-0 rounded-xl object-cover"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#C9232D]">
                    {article.category}
                  </span>
                  <h3 className="mt-0.5 line-clamp-2 text-sm font-semibold leading-snug text-[#202124]">
                    {article.title}
                  </h3>
                  <p className="mt-1 line-clamp-1 text-xs text-[#707070]">
                    {article.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 10. Company Heritage */}
        {/* <section className="rounded-2xl border border-[#E7E7E7] bg-white p-4">
          <div className="flex items-center gap-2 text-[#C9232D]">
            <Award className="h-5 w-5" />
            <span className="text-xs font-bold uppercase tracking-wider">
              Est. Late 1970s
            </span>
          </div>
          <h2 className="mt-1.5 text-lg font-extrabold text-[#202124]">
            {COMPANY_INFO.tagline}
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-[#707070]">
            {COMPANY_INFO.heritageSummary[0]} {COMPANY_INFO.heritageSummary[1]}
          </p>
          <Link
            to="/about"
            className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#C9232D] hover:text-[#A91C25]"
          >
            Read Our Full Story
            <ChevronRight className="h-3.5 w-3.5" />
          </Link>
        </section> */}

        {/* 11. Customer Support & Shopping Info */}
        <section className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          <Link
            to="/support/shipping"
            className="flex items-center gap-3 rounded-2xl border border-[#E7E7E7] bg-white p-3.5"
          >
            <Truck className="h-5 w-5 shrink-0 text-[#C9232D]" />
            <div>
              <p className="text-xs font-bold text-[#202124]">Shipping & Delivery</p>
              <p className="text-[11px] text-[#707070]">USPS & custom carrier requests</p>
            </div>
          </Link>
          <Link
            to="/support/returns"
            className="flex items-center gap-3 rounded-2xl border border-[#E7E7E7] bg-white p-3.5"
          >
            <ShieldCheck className="h-5 w-5 shrink-0 text-[#C9232D]" />
            <div>
              <p className="text-xs font-bold text-[#202124]">Warranty & Returns</p>
              <p className="text-[11px] text-[#707070]">Authorization & OEM policies</p>
            </div>
          </Link>
          <Link
            to="/contact"
            className="flex items-center gap-3 rounded-2xl border border-[#E7E7E7] bg-white p-3.5"
          >
            <Phone className="h-5 w-5 shrink-0 text-[#C9232D]" />
            <div>
              <p className="text-xs font-bold text-[#202124]">{COMPANY_INFO.phone}</p>
              <p className="text-[11px] text-[#707070]">Mon–Fri, 9am–6pm CST</p>
            </div>
          </Link>
        </section>

        <div className="flex items-center justify-center gap-1.5 pb-2 text-[11px] text-[#707070]">
          <Sparkles className="h-3.5 w-3.5 text-[#C9232D]" />
          <span>Official catalog data from kirbanperformance.com</span>
        </div>
      </div>
    </MainLayout>
  );
};
