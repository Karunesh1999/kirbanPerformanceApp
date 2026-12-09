import React, { useState } from 'react';
import { MainLayout } from '../../components/layout/MainLayout';
import { CategoryCard } from '../../components/category/CategoryCard';
import { SearchBar } from '../../components/common/SearchBar';
import { CATEGORIES } from '../../data/categories';

export const CategoriesPage: React.FC = () => {
  const [filter, setFilter] = useState('');

  const filtered = CATEGORIES.filter(
    (c) =>
      c.name.toLowerCase().includes(filter.toLowerCase()) ||
      c.description.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <MainLayout title="All Categories" showBack>
      <div className="space-y-4 px-3.5 pt-3">
        <SearchBar
          value={filter}
          onChange={setFilter}
          placeholder="Filter categories..."
        />
        <p className="text-xs font-medium text-[#707070]">
          Showing {filtered.length} official Kirban Performance categories
        </p>
        <div className="space-y-2.5">
          {filtered.map((cat) => (
            <CategoryCard key={cat.id} category={cat} variant="compact" />
          ))}
        </div>
      </div>
    </MainLayout>
  );
};
