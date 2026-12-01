import mongoose, { type SortOrder } from "mongoose";
import { connectToDatabase } from "@/lib/mongodb";
import Product, { type IProduct } from "@/models/Product";
import type {
  ProductItem,
  ProductQueryFilters,
  ProductQueryResult,
  ProductSortOption,
} from "@/types/product";

export class InvalidProductIdError extends Error {
  constructor(message = "Invalid product ID") {
    super(message);
    this.name = "InvalidProductIdError";
  }
}

type LeanProduct = IProduct & { _id: mongoose.Types.ObjectId };

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function buildFlexibleMatchRegex(value: string): RegExp {
  const escaped = escapeRegex(value.trim()).replace(/-/g, "[\\s&-]+");
  return new RegExp(`^${escaped}$`, "i");
}

function serializeProduct(doc: LeanProduct): ProductItem {
  return {
    _id: doc._id.toString(),
    name: doc.name,
    description: doc.description,
    price: doc.price,
    stock: doc.stock,
    category: doc.category,
    subCategory: doc.subCategory,
    brand: doc.brand,
    images: doc.images ?? [],
    variants: (doc.variants ?? []).map((variant) => ({
      name: variant.name,
      options: variant.options ?? [],
    })),
    rating: doc.rating ?? 0,
    numReviews: doc.numReviews ?? 0,
    isActive: doc.isActive,
    isFeatured: doc.isFeatured ?? false,
    createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : undefined,
  };
}

function getSortCriteria(sort?: ProductSortOption): Record<string, SortOrder> {
  switch (sort) {
    case "price-asc":
      return { price: 1, createdAt: -1 };
    case "price-desc":
      return { price: -1, createdAt: -1 };
    case "rating":
      return { rating: -1, numReviews: -1, createdAt: -1 };
    case "newest":
    default:
      return { createdAt: -1 };
  }
}

/**
 * Fetches active storefront products from MongoDB with search, filtering, sorting, and pagination.
 */
export async function getPublicProducts(
  filters: ProductQueryFilters = {}
): Promise<ProductQueryResult> {
  await connectToDatabase();

  const query: Record<string, unknown> = { isActive: true };

  if (filters.search?.trim()) {
    const searchRegex = new RegExp(escapeRegex(filters.search.trim()), "i");
    query.$or = [
      { name: searchRegex },
      { description: searchRegex },
      { brand: searchRegex },
      { category: searchRegex },
      { subCategory: searchRegex },
    ];
  }

  if (filters.category?.trim()) {
    query.category = buildFlexibleMatchRegex(filters.category);
  }

  if (filters.subCategory?.trim()) {
    query.subCategory = buildFlexibleMatchRegex(filters.subCategory);
  }

  if (filters.brand?.trim()) {
    query.brand = buildFlexibleMatchRegex(filters.brand);
  }

  if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
    const priceFilter: Record<string, number> = {};
    if (filters.minPrice !== undefined) {
      priceFilter.$gte = filters.minPrice;
    }
    if (filters.maxPrice !== undefined) {
      priceFilter.$lte = filters.maxPrice;
    }
    query.price = priceFilter;
  }

  const limit = Math.min(Math.max(filters.limit ?? 12, 1), 50);
  const requestedPage = Math.max(filters.page ?? 1, 1);

  const total = await Product.countDocuments(query);
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const page = Math.min(requestedPage, totalPages);
  const skip = (page - 1) * limit;

  const docs = await Product.find(query)
    .sort(getSortCriteria(filters.sort))
    .skip(skip)
    .limit(limit)
    .lean<LeanProduct[]>();

  return {
    products: docs.map(serializeProduct),
    total,
    page,
    totalPages,
  };
}

/**
 * Fetches a single active product by its MongoDB ObjectId.
 */
export async function getPublicProductById(
  id: string
): Promise<ProductItem | null> {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new InvalidProductIdError();
  }

  await connectToDatabase();

  const doc = await Product.findOne({
    _id: id,
    isActive: true,
  }).lean<LeanProduct | null>();

  return doc ? serializeProduct(doc) : null;
}

/**
 * Returns distinct active categories, subcategories, and brands for storefront filters.
 */
export async function getPublicFilterOptions(): Promise<{
  categories: string[];
  subCategories: string[];
  brands: string[];
}> {
  await connectToDatabase();

  const [categories, subCategories, brands] = await Promise.all([
    Product.distinct("category", { isActive: true }),
    Product.distinct("subCategory", { isActive: true }),
    Product.distinct("brand", { isActive: true }),
  ]);

  return {
    categories: (categories as string[]).sort(),
    subCategories: (subCategories as string[]).sort(),
    brands: (brands as string[]).sort(),
  };
}

/**
 * Fetches featured active products for the storefront homepage.
 */
export async function getFeaturedPublicProducts(
  limit = 4
): Promise<ProductItem[]> {
  await connectToDatabase();

  const docs = await Product.find({ isActive: true, isFeatured: true })
    .sort({ createdAt: -1 })
    .limit(limit)
    .lean<LeanProduct[]>();

  return docs.map(serializeProduct);
}

/**
 * Fetches newest active products for the storefront homepage.
 */
export async function getNewArrivalPublicProducts(
  limit = 4
): Promise<ProductItem[]> {
  await connectToDatabase();

  const docs = await Product.find({ isActive: true })
    .sort({ createdAt: -1 })
    .limit(limit)
    .lean<LeanProduct[]>();

  return docs.map(serializeProduct);
}

