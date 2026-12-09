import React from 'react';
import { ArrowUpDown } from 'lucide-react';
import type { ProductFilterOptions } from '../../services/catalogService';

interface SortSelectorProps {
  value: NonNullable<ProductFilterOptions['sortBy']>;
  onChange: (next: NonNullable<ProductFilterOptions['sortBy']>) => void;
}

export const SortSelector: React.FC<SortSelectorProps> = ({ value, onChange }) => {
  return (
    <div className="relative inline-flex items-center">
      <ArrowUpDown className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-[#707070]" />
      <select
        aria-label="Sort products"
        value={value}
        onChange={(e) =>
          onChange(e.target.value as NonNullable<ProductFilterOptions['sortBy']>)
        }
        className="h-9 appearance-none rounded-xl border border-[#E7E7E7] bg-white pl-8 pr-7 text-xs font-semibold text-[#202124] focus:border-[#C9232D] focus:outline-none"
      >
        <option value="featured">Sort: Featured</option>
        <option value="price_asc">Price: Low to High</option>
        <option value="price_desc">Price: High to Low</option>
        <option value="name_asc">Name: A to Z</option>
      </select>
    </div>
  );
};
