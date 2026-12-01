export interface ProductVariant {
  name: string;
  options: string[];
}

export interface ProductItem {
  _id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  subCategory: string;
  brand: string;
  images: string[];
  variants: ProductVariant[];
  rating: number;
  numReviews: number;
  isActive: boolean;
  isFeatured?: boolean;
  createdAt?: string;
}

export type ProductSortOption =
  | "newest"
  | "price-asc"
  | "price-desc"
  | "rating";

export interface ProductQueryFilters {
  search?: string;
  category?: string;
  subCategory?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: ProductSortOption;
  page?: number;
  limit?: number;
}

export interface ProductQueryResult {
  products: ProductItem[];
  total: number;
  page: number;
  totalPages: number;
}
