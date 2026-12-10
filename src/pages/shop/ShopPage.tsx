import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { LayoutGrid, List, SlidersHorizontal, X } from 'lucide-react';
import { MainLayout } from '../../components/layout/MainLayout';
import { SearchBar } from '../../components/common/SearchBar';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../components/ui/select';
import { ProductGrid } from '../../components/product/ProductGrid';
import { CATEGORIES } from '../../data/categories';
import { VEHICLE_MAKES } from '../../data/vehicles';
import { PRODUCTS } from '../../data/products';
import type { VehicleMakeId } from '../../types';

type SortOption = 'featured' | 'newest' | 'price_asc' | 'price_desc';

export const ShopPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const makeParam = searchParams.get('make') as VehicleMakeId | null;
  const categoryParam = searchParams.get('category');

  const [showFilters, setShowFilters] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedMake, setSelectedMake] = useState<'all' | VehicleMakeId>(makeParam ?? 'all');
  const [selectedCategory, setSelectedCategory] = useState<string>(categoryParam ?? 'all');
  const [onlyNew, setOnlyNew] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');

  useEffect(() => {
    setSelectedMake(makeParam ?? 'all');
  }, [makeParam]);

  useEffect(() => {
    setSelectedCategory(categoryParam ?? 'all');
  }, [categoryParam]);

  const hasActiveFilterOptions =
    selectedMake !== 'all' ||
    selectedCategory !== 'all' ||
    onlyNew ||
    sortBy !== 'featured';

  const hasActiveFilters = query.trim() !== '' || hasActiveFilterOptions;

  const resetFilters = () => {
    setQuery('');
    setSelectedMake('all');
    setSelectedCategory('all');
    setOnlyNew(false);
    setSortBy('featured');
  };

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = PRODUCTS.filter((p) => {
      if (selectedMake !== 'all' && !p.makeTags.includes(selectedMake)) {
        return false;
      }
      if (selectedCategory !== 'all' && p.categorySlug !== selectedCategory) {
        return false;
      }
      if (onlyNew && !p.isNewArrival) {
        return false;
      }
      if (q) {
        const matchesName = p.name.toLowerCase().includes(q);
        const matchesPart = (p.partNumber ?? '').toLowerCase().includes(q);
        const matchesCat = p.categoryName.toLowerCase().includes(q);
        const matchesCompat = p.compatibility.some(
          (c) =>
            c.make.toLowerCase().includes(q) ||
            c.model.toLowerCase().includes(q) ||
            c.years.toLowerCase().includes(q)
        );
        if (!matchesName && !matchesPart && !matchesCat && !matchesCompat) {
          return false;
        }
      }
      return true;
    });

    if (sortBy === 'newest') {
      return [...list].sort((a, b) => Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival)));
    }
    if (sortBy === 'price_asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price_desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [query, selectedMake, selectedCategory, onlyNew, sortBy]);

  return (
    <MainLayout title="Shop Parts">
      <div className="space-y-4 px-3.5 pt-3 pb-6">
        <h1 className="text-lg font-extrabold tracking-tight text-[#202124]">
          Shop Parts
        </h1>
        <div className="flex items-center gap-2">
          <div className="flex-1">
            <SearchBar
              value={query}
              onChange={setQuery}
              placeholder="Search by keyword, part #, or vehicle..."
            />
          </div>
          <button
            type="button"
            onClick={() => setShowFilters((prev) => !prev)}
            aria-label="Toggle filters"
            aria-expanded={showFilters}
            className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors ${
              showFilters || hasActiveFilterOptions
                ? 'border-[#C9232D] bg-[#C9232D]/10 text-[#C9232D]'
                : 'border-[#E7E7E7] bg-white text-[#444444] hover:border-[#C9232D]/40'
            }`}
          >
            <SlidersHorizontal className="h-4 w-4" />
            {hasActiveFilterOptions && (
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#C9232D]" />
            )}
          </button>
        </div>

        {/* Filters (toggled by filter icon) */}
        {showFilters && (
          <div className="space-y-2.5 rounded-2xl border border-[#E7E7E7] bg-white p-3">
          {/* Make Pills */}
          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
            <button
              type="button"
              onClick={() => setSelectedMake('all')}
              className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                selectedMake === 'all'
                  ? 'bg-[#C9232D] text-white'
                  : 'bg-[#F4F4F4] text-[#444444] hover:bg-[#EAEAEA]'
              }`}
            >
              All Makes
            </button>
            {VEHICLE_MAKES.map((make) => (
              <button
                key={make.id}
                type="button"
                onClick={() => setSelectedMake(make.slug as VehicleMakeId)}
                className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                  selectedMake === make.slug
                    ? 'bg-[#C9232D] text-white'
                    : 'bg-[#F4F4F4] text-[#444444] hover:bg-[#EAEAEA]'
                }`}
              >
                {make.name}
              </button>
            ))}
          </div>

          {/* Category Select + Quick Filters */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="min-w-[160px] flex-1">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger aria-label="Filter by category">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {CATEGORIES.map((cat) => (
                    <SelectItem key={cat.id} value={cat.slug}>
                      {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <button
              type="button"
              onClick={() => setOnlyNew((prev) => !prev)}
              className={`h-9 shrink-0 rounded-xl border px-3 text-xs font-semibold transition-colors ${
                onlyNew
                  ? 'border-[#C9232D] bg-[#C9232D]/10 text-[#C9232D]'
                  : 'border-[#E7E7E7] bg-[#FAFAFA] text-[#444444] hover:bg-[#F0F0F0]'
              }`}
            >
              New Only
            </button>

            <div className="min-w-[140px]">
              <Select value={sortBy} onValueChange={(val) => setSortBy(val as SortOption)}>
                <SelectTrigger aria-label="Sort products">
                  <SelectValue placeholder="Featured" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Featured</SelectItem>
                  <SelectItem value="newest">Newest</SelectItem>
                  <SelectItem value="price_asc">Price: Low to High</SelectItem>
                  <SelectItem value="price_desc">Price: High to Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          </div>
        )}

        {/* Results Header */}
        <div className="flex items-center justify-between px-0.5">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#555555]">
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#C9232D]" />
              <span>
                {filteredProducts.length} {filteredProducts.length === 1 ? 'part' : 'parts'} found
              </span>
            </div>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="flex items-center gap-1 text-xs font-semibold text-[#C9232D] hover:underline"
              >
                <X className="h-3.5 w-3.5" />
                Clear
              </button>
            )}
          </div>

          <div className="inline-flex items-center rounded-xl border border-[#E7E7E7] bg-white p-0.5">
            <button
              type="button"
              onClick={() => setLayout('grid')}
              aria-label="Grid view"
              className={`rounded-lg p-1.5 transition-colors ${
                layout === 'grid'
                  ? 'bg-[#C9232D] text-white'
                  : 'text-[#707070] hover:text-[#202124]'
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setLayout('list')}
              aria-label="List view"
              className={`rounded-lg p-1.5 transition-colors ${
                layout === 'list'
                  ? 'bg-[#C9232D] text-white'
                  : 'text-[#707070] hover:text-[#202124]'
              }`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Product Grid / List */}
        {filteredProducts.length > 0 ? (
          <ProductGrid products={filteredProducts} layout={layout} />
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-[#E7E7E7] bg-white px-4 py-10 text-center">
            <p className="text-sm font-bold text-[#202124]">No matching parts found</p>
            <p className="mt-1 text-xs text-[#707070]">
              Try adjusting your search keyword, make, or category filter.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-xl bg-[#C9232D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#a81c24]"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>
    </MainLayout>
  );
};
