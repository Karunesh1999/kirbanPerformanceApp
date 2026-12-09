import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { LayoutGrid, List, SlidersHorizontal } from 'lucide-react';
import { MainLayout } from '../../components/layout/MainLayout';
import { ProductGrid } from '../../components/product/ProductGrid';
import { FilterDrawer, type FilterState } from '../../components/product/FilterDrawer';
import { SortSelector } from '../../components/product/SortSelector';
import { EmptyState, LoadingSkeleton } from '../../components/common/StateViews';
import { CATEGORIES } from '../../data/categories';
import { VEHICLE_MAKES } from '../../data/vehicles';
import { catalogService, type ProductFilterOptions } from '../../services/catalogService';
import type { VehicleMakeId } from '../../types';

export const ProductListingPage: React.FC = () => {
  const { slug, make } = useParams<{ slug?: string; make?: string }>();
  const navigate = useNavigate();

  const [layout, setLayout] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState<NonNullable<ProductFilterOptions['sortBy']>>('featured');
  const [filterOpen, setFilterOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    make: make as VehicleMakeId | undefined,
    productType: 'all',
    maxPrice: undefined,
  });

  React.useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      make: make as VehicleMakeId | undefined,
    }));
  }, [make]);

  const category = CATEGORIES.find((c) => c.slug === slug);
  const makeObj = VEHICLE_MAKES.find((m) => m.slug === make);
  const pageTitle = category?.name ?? (makeObj ? `${makeObj.name} Parts` : 'Products');

  const { data: products = [], isLoading } = useQuery({
    queryKey: ['products', slug, filters, sortBy],
    queryFn: () =>
      catalogService.getProducts({
        categorySlug: slug,
        make: filters.make,
        productType: filters.productType,
        maxPrice: filters.maxPrice,
        sortBy,
      }),
  });

  const activeFilterCount =
    (filters.make && !make ? 1 : 0) +
    (filters.productType !== 'all' ? 1 : 0) +
    (filters.maxPrice !== undefined ? 1 : 0);

  return (
    <MainLayout title={pageTitle} showBack>
      <div className="space-y-3.5 px-3.5 pt-3">
        {category?.description && (
          <p className="text-xs leading-relaxed text-[#707070]">
            {category.description}
          </p>
        )}

        {/* Toolbar */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setFilterOpen(true)}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#E7E7E7] bg-white px-3 text-xs font-semibold text-[#202124] hover:border-[#C9232D]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Filter
              {activeFilterCount > 0 && (
                <span className="flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#C9232D] px-1 text-[10px] text-white">
                  {activeFilterCount}
                </span>
              )}
            </button>
            <SortSelector value={sortBy} onChange={setSortBy} />
          </div>

          <div className="flex items-center gap-1 rounded-xl border border-[#E7E7E7] bg-white p-0.5">
            <button
              type="button"
              onClick={() => setLayout('grid')}
              aria-label="Grid view"
              className={`rounded-lg p-1.5 ${
                layout === 'grid'
                  ? 'bg-[#C9232D] text-white'
                  : 'text-[#707070]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setLayout('list')}
              aria-label="List view"
              className={`rounded-lg p-1.5 ${
                layout === 'list'
                  ? 'bg-[#C9232D] text-white'
                  : 'text-[#707070]'
              }`}
            >
              <List className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <p className="text-xs font-medium text-[#707070]">
          {products.length} {products.length === 1 ? 'part' : 'parts'} found
        </p>

        {isLoading ? (
          <LoadingSkeleton />
        ) : products.length === 0 ? (
          <EmptyState
            title="No Matching Parts"
            description="No products in this selection match your current filters. Try clearing filters or browsing all categories."
            actionLabel="Browse All Categories"
            onAction={() => navigate('/shop/categories')}
          />
        ) : (
          <ProductGrid products={products} layout={layout} />
        )}
      </div>

      <FilterDrawer
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        filters={filters}
        onApply={setFilters}
        hideMakeFilter={Boolean(make)}
        onReset={() =>
          setFilters({
            make: make as VehicleMakeId | undefined,
            productType: 'all',
            maxPrice: undefined,
          })
        }
      />
    </MainLayout>
  );
};
