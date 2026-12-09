import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Clock, SlidersHorizontal, TrendingUp, X } from 'lucide-react';
import { MainLayout } from '../../components/layout/MainLayout';
import { SearchBar } from '../../components/common/SearchBar';
import { ProductGrid } from '../../components/product/ProductGrid';
import { SortSelector } from '../../components/product/SortSelector';
import { FilterDrawer, type FilterState } from '../../components/product/FilterDrawer';
import { EmptyState, LoadingSkeleton } from '../../components/common/StateViews';
import { useSearchStore } from '../../store/useSearchStore';
import { catalogService, type ProductFilterOptions } from '../../services/catalogService';
import { PRODUCTS } from '../../data/products';

const POPULAR_SEARCHES = [
  'Grand National',
  'GNX Fender Flares',
  'ZDDPlus',
  'Intercooler Hose',
  '6796',
  'VDO Gauge',
  'G-Body Coil Springs',
];

export const SearchPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const initialQ = searchParams.get('q') ?? '';
  const [query, setQuery] = useState(initialQ);
  const [submittedQuery, setSubmittedQuery] = useState(initialQ);
  const [sortBy, setSortBy] = useState<NonNullable<ProductFilterOptions['sortBy']>>('featured');
  const [filterOpen, setFilterOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>({ productType: 'all' });

  const {
    recentSearches,
    addSearchTerm,
    removeSearchTerm,
    clearSearchHistory,
  } = useSearchStore();

  const executeSearch = (term: string) => {
    const clean = term.trim();
    setQuery(clean);
    setSubmittedQuery(clean);
    if (clean) {
      addSearchTerm(clean);
      setSearchParams({ q: clean });
      navigate(`/search/results?q=${encodeURIComponent(clean)}`, { replace: true });
    } else {
      setSearchParams({});
    }
  };

  const suggestions =
    query.trim().length >= 2 && !submittedQuery
      ? PRODUCTS.filter(
          (p) =>
            p.name.toLowerCase().includes(query.toLowerCase()) ||
            (p.partNumber && p.partNumber.toLowerCase().includes(query.toLowerCase()))
        ).slice(0, 5)
      : [];

  const { data: results = [], isLoading } = useQuery({
    queryKey: ['search-results', submittedQuery, filters, sortBy],
    queryFn: () =>
      catalogService.getProducts({
        query: submittedQuery,
        make: filters.make,
        productType: filters.productType,
        maxPrice: filters.maxPrice,
        sortBy,
      }),
    enabled: Boolean(submittedQuery),
  });

  return (
    <MainLayout title="Search Parts" showBack showSearchIcon={false}>
      <div className="space-y-5 px-3.5 pt-3">
        <SearchBar
          value={query}
          onChange={(val) => {
            setQuery(val);
            if (!val.trim()) setSubmittedQuery('');
          }}
          onSubmit={() => executeSearch(query)}
          autoFocus={!submittedQuery}
          placeholder="Part name, keyword, or part # (e.g. 6796)..."
        />

        {/* Instant Suggestions */}
        {suggestions.length > 0 && (
          <div className="rounded-2xl border border-[#E7E7E7] bg-white divide-y divide-[#E7E7E7]">
            {suggestions.map((item) => (
              <Link
                key={item.id}
                to={`/product/${item.slug}`}
                className="flex items-center justify-between px-3.5 py-2.5 text-xs hover:bg-[#F8F8F8]"
              >
                <span className="truncate font-medium text-[#202124]">
                  {item.name}
                </span>
                {item.partNumber && (
                  <span className="ml-2 shrink-0 text-[11px] text-[#707070]">
                    #{item.partNumber}
                  </span>
                )}
              </Link>
            ))}
          </div>
        )}

        {/* Search Landing (no submitted query) */}
        {!submittedQuery ? (
          <div className="space-y-6">
            {recentSearches.length > 0 && (
              <section>
                <div className="mb-2.5 flex items-center justify-between">
                  <h2 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#707070]">
                    <Clock className="h-3.5 w-3.5" />
                    Recent Searches
                  </h2>
                  <button
                    type="button"
                    onClick={clearSearchHistory}
                    className="text-xs font-semibold text-[#C9232D]"
                  >
                    Clear All
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {recentSearches.map((term) => (
                    <div
                      key={term}
                      className="inline-flex items-center gap-1 rounded-xl border border-[#E7E7E7] bg-white pl-3 pr-1.5 py-1.5"
                    >
                      <button
                        type="button"
                        onClick={() => executeSearch(term)}
                        className="text-xs font-medium text-[#202124]"
                      >
                        {term}
                      </button>
                      <button
                        type="button"
                        onClick={() => removeSearchTerm(term)}
                        aria-label={`Remove ${term}`}
                        className="rounded-full p-0.5 text-[#707070] hover:bg-[#F8F8F8]"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section>
              <h2 className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#707070]">
                <TrendingUp className="h-3.5 w-3.5" />
                Popular Searches
              </h2>
              <div className="flex flex-wrap gap-2">
                {POPULAR_SEARCHES.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => executeSearch(term)}
                    className="rounded-xl border border-[#E7E7E7] bg-white px-3 py-1.5 text-xs font-semibold text-[#202124] hover:border-[#C9232D] hover:text-[#C9232D]"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </section>
          </div>
        ) : (
          <div className="space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setFilterOpen(true)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#E7E7E7] bg-white px-3 text-xs font-semibold text-[#202124]"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  Filter
                </button>
                <SortSelector value={sortBy} onChange={setSortBy} />
              </div>
              <span className="text-xs font-medium text-[#707070]">
                {results.length} {results.length === 1 ? 'result' : 'results'}
              </span>
            </div>

            {isLoading ? (
              <LoadingSkeleton />
            ) : results.length === 0 ? (
              <EmptyState
                title={`No results for "${submittedQuery}"`}
                description="Try searching by part number (e.g. 6796, 6905, 7176) or vehicle term like Grand National or G-Body."
                actionLabel="Clear Search"
                onAction={() => {
                  setQuery('');
                  setSubmittedQuery('');
                  setSearchParams({});
                }}
              />
            ) : (
              <ProductGrid products={results} />
            )}
          </div>
        )}
      </div>

      <FilterDrawer
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        filters={filters}
        onApply={setFilters}
        onReset={() => setFilters({ productType: 'all' })}
      />
    </MainLayout>
  );
};
