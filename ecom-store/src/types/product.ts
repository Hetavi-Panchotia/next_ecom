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

