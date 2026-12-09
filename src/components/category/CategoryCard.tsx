import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Wrench } from 'lucide-react';
import type { Category } from '../../types';

interface CategoryCardProps {
  category: Category;
  variant?: 'compact' | 'tile';
}

export const CategoryCard: React.FC<CategoryCardProps> = ({
  category,
  variant = 'tile',
}) => {
  const target = category.routeOverride ?? `/shop/category/${category.slug}`;

  if (variant === 'compact') {
    return (
      <Link
        to={target}
        className="flex items-center justify-between gap-3 rounded-2xl border border-[#E7E7E7] bg-white p-3 transition-colors hover:border-[#C9232D]/35"
      >
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#F8F8F8]">
            {category.image ? (
              <img
                src={category.image}
                alt={category.name}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            ) : (
              <Wrench className="h-5 w-5 text-[#707070]" />
            )}
          </div>
          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold text-[#202124]">
              {category.name}
            </h3>
            <p className="mt-0.5 truncate text-xs text-[#707070]">
              {category.description}
            </p>
          </div>
        </div>
        <ChevronRight className="h-4 w-4 shrink-0 text-[#707070]" />
      </Link>
    );
  }

  return (
    <Link
      to={target}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#E7E7E7] bg-white transition-colors hover:border-[#C9232D]/35"
    >
      <div className="aspect-[16/10] w-full overflow-hidden bg-[#F8F8F8]">
        {category.image ? (
          <img
            src={category.image}
            alt={category.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-[#707070]">
            <Wrench className="h-7 w-7 opacity-40" />
          </div>
        )}
      </div>
      <div className="flex flex-1 items-center justify-between gap-2 p-3">
        <h3 className="line-clamp-2 text-xs font-semibold leading-snug text-[#202124] sm:text-sm">
          {category.name}
        </h3>
        <ChevronRight className="h-4 w-4 shrink-0 text-[#707070]" />
      </div>
    </Link>
  );
};
