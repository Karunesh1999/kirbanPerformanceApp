import { PRODUCTS } from '../data/products';
import { CATEGORIES } from '../data/categories';
import { VEHICLE_MAKES } from '../data/vehicles';
import { ARTICLES } from '../data/articles';
import { CARS_FOR_SALE, CLASSIFIED_ADS, DEALERS, TECHNICAL_RESOURCES } from '../data/secondary';
import type { Product, SelectedVehicle, VehicleMakeId } from '../types';

export interface ProductFilterOptions {
  categorySlug?: string;
  make?: VehicleMakeId;
  vehicle?: SelectedVehicle | null;
  query?: string;
  minPrice?: number;
  maxPrice?: number;
  productType?: Product['productType'] | 'all';
  sortBy?: 'featured' | 'price_asc' | 'price_desc' | 'name_asc';
}

export const catalogService = {
  getProducts: async (filters: ProductFilterOptions = {}): Promise<Product[]> => {
    let list = [...PRODUCTS];

    if (filters.categorySlug) {
      list = list.filter((p) => p.categorySlug === filters.categorySlug);
    }

    if (filters.make) {
      list = list.filter((p) => p.makeTags.includes(filters.make!));
    }

    if (filters.vehicle) {
      const v = filters.vehicle;
      list = list.filter((p) => {
        if (!p.makeTags.includes(v.makeId)) return false;
        // Check if compatibility explicitly mentions the year or universal/range
        return p.compatibility.some((c) => {
          const rangeMatch = c.years.match(/(\d{4})\D+(\d{4})/);
          if (rangeMatch) {
            const start = Number(rangeMatch[1]);
            const end = Number(rangeMatch[2]);
            return v.year >= start && v.year <= end;
          }
          if (c.years.includes(String(v.year))) return true;
          return c.years === 'All' || c.years === 'Classic & Muscle Era';
        });
      });
    }

    if (filters.query && filters.query.trim()) {
      const q = filters.query.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.partNumber && p.partNumber.toLowerCase().includes(q)) ||
          p.categoryName.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.compatibility.some(
            (c) =>
              c.make.toLowerCase().includes(q) ||
              c.model.toLowerCase().includes(q) ||
              c.years.toLowerCase().includes(q)
          )
      );
    }

    if (filters.minPrice !== undefined) {
      list = list.filter((p) => p.price >= filters.minPrice!);
    }
    if (filters.maxPrice !== undefined) {
      list = list.filter((p) => p.price <= filters.maxPrice!);
    }

    if (filters.productType && filters.productType !== 'all') {
      list = list.filter((p) => p.productType === filters.productType);
    }

    switch (filters.sortBy) {
      case 'price_asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'name_asc':
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'featured':
      default:
        list.sort((a, b) => Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)));
        break;
    }

    return list;
  },

  getProductBySlug: async (slug: string): Promise<Product | undefined> => {
    return PRODUCTS.find((p) => p.slug === slug || p.id === slug);
  },

  getRelatedProducts: async (product: Product): Promise<Product[]> => {
    return PRODUCTS.filter(
      (p) => p.id !== product.id && (p.categorySlug === product.categorySlug || p.isFeatured)
    ).slice(0, 4);
  },

  getCategories: () => CATEGORIES,
  getVehicleMakes: () => VEHICLE_MAKES,
  getArticles: () => ARTICLES,
  getCarsForSale: () => CARS_FOR_SALE,
  getClassifieds: () => CLASSIFIED_ADS,
  getResources: () => TECHNICAL_RESOURCES,
  getDealers: () => DEALERS,
};
