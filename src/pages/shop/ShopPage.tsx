import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { MainLayout } from '../../components/layout/MainLayout';
import { SearchBar } from '../../components/common/SearchBar';
import { SectionHeader } from '../../components/common/SectionHeader';
import { CategoryCard } from '../../components/category/CategoryCard';
import { ProductCard } from '../../components/product/ProductCard';
import { VehicleSelector } from '../../components/vehicle/VehicleSelector';
import { CATEGORIES } from '../../data/categories';
import { VEHICLE_MAKES } from '../../data/vehicles';
import { PRODUCTS } from '../../data/products';
import { useSearchStore } from '../../store/useSearchStore';

export const ShopPage: React.FC = () => {
  const navigate = useNavigate();
  const recentlyViewedIds = useSearchStore((s) => s.recentlyViewedIds);

  const featuredCats = CATEGORIES.filter((c) => c.featured);
  const newProducts = PRODUCTS.filter((p) => p.isNewArrival);
  const recentlyViewed = recentlyViewedIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <MainLayout title="Shop Parts">
      <div className="space-y-6 px-3.5 pt-3">
        <SearchBar
          value=""
          onChange={() => {}}
          readOnly
          onClick={() => navigate('/search')}
          placeholder="Search by keyword or part # (e.g. 6796)..."
        />

        <VehicleSelector />

        {/* Shop by Make */}
        <section>
          <SectionHeader
            title="Shop by Make"
            subtitle="Select your classic muscle or collector make"
          />
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {VEHICLE_MAKES.map((make) => (
              <Link
                key={make.id}
                to={`/shop/make/${make.slug}`}
                className="flex items-center justify-between rounded-2xl border border-[#E7E7E7] bg-white p-3.5 transition-colors hover:border-[#C9232D]/40"
              >
                <div>
                  <p className="text-sm font-bold text-[#202124]">{make.name}</p>
                  <p className="text-[11px] text-[#707070]">
                    {make.models.length} {make.models.length === 1 ? 'model' : 'models'}
                  </p>
                </div>
                <ChevronRight className="h-4 w-4 text-[#C9232D]" />
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Categories */}
        <section>
          <SectionHeader
            title="Featured Categories"
            actionLabel="All 22 Categories"
            actionTo="/shop/categories"
          />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {featuredCats.map((cat) => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
        </section>

        {/* Recently Viewed */}
        {recentlyViewed.length > 0 && (
          <section>
            <SectionHeader title="Recently Viewed" />
            <div className="no-scrollbar flex gap-3 overflow-x-auto pb-1">
              {recentlyViewed.map((p) => (
                <div key={p.id} className="w-[165px] shrink-0">
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* New Products */}
        <section>
          <SectionHeader
            title="New Products"
            subtitle="Fresh additions to the Kirban catalog"
          />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {newProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </div>
    </MainLayout>
  );
};
