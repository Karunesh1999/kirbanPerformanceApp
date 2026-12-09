import React from 'react';
import { ArrowUpDown } from 'lucide-react';
import type { ProductFilterOptions } from '../../services/catalogService';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';

interface SortSelectorProps {
  value: NonNullable<ProductFilterOptions['sortBy']>;
  onChange: (next: NonNullable<ProductFilterOptions['sortBy']>) => void;
}

export const SortSelector: React.FC<SortSelectorProps> = ({ value, onChange }) => {
  return (
    <div className="inline-flex items-center">
      <Select
        value={value}
        onValueChange={(val) =>
          onChange(val as NonNullable<ProductFilterOptions['sortBy']>)
        }
      >
        <SelectTrigger
          aria-label="Sort products"
          className="h-9 bg-white pl-2.5 pr-2.5 text-xs font-semibold"
        >
          <span className="flex items-center gap-1.5">
            <ArrowUpDown className="h-3.5 w-3.5 shrink-0 text-[#707070]" />
            <SelectValue placeholder="Sort: Featured" />
          </span>
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="featured">Sort: Featured</SelectItem>
          <SelectItem value="price_asc">Price: Low to High</SelectItem>
          <SelectItem value="price_desc">Price: High to Low</SelectItem>
          <SelectItem value="name_asc">Name: A to Z</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};
