import type { ProductItem } from "@/types/product";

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

export function slugifyValue(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Temporary frontend sample data until MongoDB models & product service are wired.
export const sampleProducts: ProductItem[] = [
  {
    _id: "prod-1",
    name: "Wireless Over-Ear Headphones",
    description:
      "Comfortable over-ear wireless headphones with 30-hour battery life and clear voice calls.",
    price: 2499,
    stock: 18,
    category: "Electronics",
    subCategory: "Audio",
    brand: "SoundCore",
    images: [],
    variants: [{ name: "Color", options: ["Black", "Silver"] }],
    rating: 4.6,
    numReviews: 24,
    isActive: true,
    isFeatured: true,
    createdAt: "2026-11-28T10:00:00.000Z",
  },
  {
    _id: "prod-2",
    name: "Classic Cotton Crewneck T-Shirt",
    description:
      "Breathable 100% combed cotton t-shirt suitable for everyday wear.",
    price: 599,
    stock: 42,
    category: "Clothing",
    subCategory: "Men",
    brand: "BasicWear",
    images: [],
    variants: [
      { name: "Size", options: ["S", "M", "L", "XL"] },
      { name: "Color", options: ["White", "Navy", "Charcoal"] },
    ],
    rating: 4.4,
    numReviews: 19,
    isActive: true,
    isFeatured: true,
    createdAt: "2026-11-27T10:00:00.000Z",
  },
  {
    _id: "prod-3",
    name: "Stainless Steel Electric Kettle",
    description:
      "1.5L fast-boil electric kettle with auto shut-off and cool-touch handle.",
    price: 1299,
    stock: 12,
    category: "Home & Kitchen",
    subCategory: "Appliances",
    brand: "HomeCraft",
    images: [],
    variants: [{ name: "Capacity", options: ["1.5L"] }],
    rating: 4.5,
    numReviews: 15,
    isActive: true,
    isFeatured: true,
    createdAt: "2026-11-26T10:00:00.000Z",
  },
  {
    _id: "prod-4",
    name: "Everyday Laptop Backpack",
    description:
      "Water-resistant 22L backpack with padded 15-inch laptop compartment.",
    price: 1699,
    stock: 9,
    category: "Accessories",
    subCategory: "Bags",
    brand: "UrbanCarry",
    images: [],
    variants: [{ name: "Color", options: ["Slate", "Black"] }],
    rating: 4.7,
    numReviews: 31,
    isActive: true,
    isFeatured: true,
    createdAt: "2026-11-25T10:00:00.000Z",
  },
  {
    _id: "prod-5",
    name: "Mechanical Compact Keyboard",
    description:
      "75% tactile mechanical keyboard with detachable USB-C cable.",
    price: 3499,
    stock: 7,
    category: "Electronics",
    subCategory: "Accessories",
    brand: "KeyWorks",
    images: [],
    variants: [{ name: "Switch", options: ["Brown", "Red"] }],
    rating: 4.8,
    numReviews: 11,
    isActive: true,
    isFeatured: false,
    createdAt: "2026-12-01T08:00:00.000Z",
  },
  {
    _id: "prod-6",
    name: "Minimalist Analog Wristwatch",
    description:
      "Clean dial everyday watch with leather strap and stainless steel case.",
    price: 1999,
    stock: 4,
    category: "Accessories",
    subCategory: "Watches",
    brand: "TimeLine",
    images: [],
    variants: [{ name: "Strap", options: ["Brown Leather", "Black Leather"] }],
    rating: 4.3,
    numReviews: 8,
    isActive: true,
    isFeatured: false,
    createdAt: "2026-11-30T14:00:00.000Z",
  },
  {
    _id: "prod-7",
    name: "Ceramic Pour-Over Coffee Set",
    description:
      "Hand-glazed ceramic dripper and matching carafe for home brewing.",
    price: 1149,
    stock: 0,
    category: "Home & Kitchen",
    subCategory: "Cookware",
    brand: "BrewEase",
    images: [],
    variants: [{ name: "Color", options: ["Matte White", "Sand"] }],
    rating: 4.2,
    numReviews: 6,
    isActive: true,
    isFeatured: false,
    createdAt: "2026-11-29T12:00:00.000Z",
  },
  {
    _id: "prod-8",
    name: "Lightweight Running Sneakers",
    description:
      "Cushioned breathable mesh sneakers built for daily walks and runs.",
    price: 2799,
    stock: 15,
    category: "Clothing",
    subCategory: "Footwear",
    brand: "StrideFit",
    images: [],
    variants: [{ name: "Size", options: ["7", "8", "9", "10"] }],
    rating: 4.5,
    numReviews: 14,
    isActive: true,
    isFeatured: false,
    createdAt: "2026-11-29T09:00:00.000Z",
  },
];

export const storeCategories = [
  {
    name: "Electronics",
    slug: "electronics",
    description: "Headphones, keyboards, and everyday tech.",
  },
  {
    name: "Clothing",
    slug: "clothing",
    description: "Comfortable apparel and footwear.",
  },
  {
    name: "Home & Kitchen",
    slug: "home-kitchen",
    description: "Practical appliances and kitchenware.",
  },
  {
    name: "Accessories",
    slug: "accessories",
    description: "Backpacks, watches, and daily carry items.",
  },
];

export function getSampleFilterOptions() {
  const activeProducts = sampleProducts.filter((product) => product.isActive);
  const categories = Array.from(
    new Set(activeProducts.map((product) => product.category))
  ).sort();
  const subCategories = Array.from(
    new Set(activeProducts.map((product) => product.subCategory))
  ).sort();
  const brands = Array.from(
    new Set(activeProducts.map((product) => product.brand))
  ).sort();

  return { categories, subCategories, brands };
}

export function querySampleProducts(
  filters: ProductQueryFilters
): ProductQueryResult {
  const search = filters.search?.trim().toLowerCase() ?? "";
  const category = filters.category ? slugifyValue(filters.category) : "";
  const subCategory = filters.subCategory
    ? slugifyValue(filters.subCategory)
    : "";
  const brand = filters.brand ? slugifyValue(filters.brand) : "";
  const minPrice =
    typeof filters.minPrice === "number" && !Number.isNaN(filters.minPrice)
      ? filters.minPrice
      : undefined;
  const maxPrice =
    typeof filters.maxPrice === "number" && !Number.isNaN(filters.maxPrice)
      ? filters.maxPrice
      : undefined;

  const filtered = sampleProducts.filter((product) => {
    if (!product.isActive) return false;

    if (search) {
      const haystack = `${product.name} ${product.description} ${product.brand} ${product.category} ${product.subCategory}`.toLowerCase();
      if (!haystack.includes(search)) return false;
    }

    if (category && slugifyValue(product.category) !== category) {
      return false;
    }

    if (subCategory && slugifyValue(product.subCategory) !== subCategory) {
      return false;
    }

    if (brand && slugifyValue(product.brand) !== brand) {
      return false;
    }

    if (minPrice !== undefined && product.price < minPrice) {
      return false;
    }

    if (maxPrice !== undefined && product.price > maxPrice) {
      return false;
    }

    return true;
  });

  const sorted = [...filtered];
  switch (filters.sort) {
    case "price-asc":
      sorted.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      sorted.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      sorted.sort((a, b) => b.rating - a.rating);
      break;
    case "newest":
    default:
      sorted.sort((a, b) =>
        (b.createdAt ?? "").localeCompare(a.createdAt ?? "")
      );
      break;
  }

  const limit = filters.limit && filters.limit > 0 ? filters.limit : 6;
  const total = sorted.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const requestedPage = filters.page && filters.page > 0 ? filters.page : 1;
  const page = Math.min(requestedPage, totalPages);
  const start = (page - 1) * limit;

  return {
    products: sorted.slice(start, start + limit),
    total,
    page,
    totalPages,
  };
}

export function getSampleProductById(id: string): ProductItem | undefined {
  return sampleProducts.find(
    (product) => product._id === id && product.isActive
  );
}

export function getRelatedSampleProducts(
  product: ProductItem,
  limit = 3
): ProductItem[] {
  const sameCategory = sampleProducts.filter(
    (item) =>
      item.isActive &&
      item._id !== product._id &&
      item.category === product.category
  );

  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }

  const others = sampleProducts.filter(
    (item) =>
      item.isActive &&
      item._id !== product._id &&
      item.category !== product.category
  );

  return [...sameCategory, ...others].slice(0, limit);
}
