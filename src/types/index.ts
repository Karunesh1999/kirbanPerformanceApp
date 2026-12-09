export type VehicleMakeId = 'buick' | 'chevrolet' | 'ford' | 'oldsmobile' | 'pontiac';

export interface VehicleMake {
  id: VehicleMakeId;
  name: string;
  slug: string;
  tagline: string;
  models: VehicleModel[];
}

export interface VehicleModel {
  id: string;
  name: string;
  years: number[];
  notes?: string;
}

export interface SelectedVehicle {
  makeId: VehicleMakeId;
  makeName: string;
  modelId: string;
  modelName: string;
  year: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image?: string;
  productCount?: number;
  featured?: boolean;
  isSpecialSection?: boolean;
  routeOverride?: string;
}

export interface ProductCompatibility {
  make: string;
  model: string;
  years: string;
  notes?: string;
}

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  partNumber?: string;
  price: number;
  originalPrice?: number;
  categorySlug: string;
  categoryName: string;
  makeTags: VehicleMakeId[];
  compatibility: ProductCompatibility[];
  images: string[];
  description: string;
  specifications: ProductSpecification[];
  availability: 'in_stock' | 'low_stock' | 'call_for_availability' | 'unverified';
  availabilityText: string;
  isFeatured?: boolean;
  isNewArrival?: boolean;
  productType: 'reproduction' | 'performance' | 'oem_nos' | 'book_media' | 'merchandise' | 'additive' | 'used';
  installationNotes?: string;
  warrantyNotes?: string;
  shippingNotes?: string;
  sourceUrl?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface UserProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  isDemo?: boolean;
}

export interface Address {
  id: string;
  label: string;
  fullName: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  phone: string;
  isDefault?: boolean;
}

export interface OrderItem {
  productId: string;
  name: string;
  partNumber?: string;
  price: number;
  quantity: number;
  image?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  date: string;
  status: 'pending_payment' | 'processing' | 'shipped' | 'delivered' | 'demo_record';
  items: OrderItem[];
  subtotal: number;
  discount: number;
  shippingCost: number | null;
  shippingMethod: string;
  total: number;
  shippingAddress: Address;
  trackingNumber?: string;
  notes?: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  date: string;
  category: string;
  author: string;
  excerpt: string;
  content: string[];
  image?: string;
  featured?: boolean;
  sourceUrl?: string;
}

export interface CarForSale {
  id: string;
  title: string;
  year: number;
  make: string;
  model: string;
  priceText: string;
  mileage?: string;
  location: string;
  description: string;
  details: { label: string; value: string }[];
  images: string[];
  status: string;
  isDemo?: boolean;
}

export interface ClassifiedAd {
  id: string;
  title: string;
  category: string;
  priceText: string;
  postedDate: string;
  location: string;
  description: string;
  contactInfo: string;
  isDemo?: boolean;
}

export interface TechnicalResource {
  id: string;
  title: string;
  type: 'catalog' | 'parts_list' | 'tech_guide' | 'instructions';
  category: string;
  summary: string;
  content: string[];
  applicableVehicles: string;
  downloadAvailable: boolean;
  sourceUrl?: string;
}

export interface Dealer {
  id: string;
  name: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  phone?: string;
  email?: string;
  website?: string;
  specialty: string;
  isInternational?: boolean;
  isDemo?: boolean;
}

export interface Coupon {
  code: string;
  description: string;
  discountPercent: number;
  minSubtotal?: number;
}
