import Link from "next/link";
import { Suspense } from "react";
import Pagination from "@/components/store/Pagination";
import ProductCard from "@/components/store/ProductCard";
import ProductSearchSort from "@/components/store/ProductSearchSort";
import {
  type ProductSortOption,
  querySampleProducts,
} from "@/lib/sample-products";

export const revalidate = 60;

function getSingleParam(
  value: string | string[] | undefined
): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function ProductsResults({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const search = getSingleParam(searchParams.search);
  const category = getSingleParam(searchParams.category);
  const subCategory = getSingleParam(searchParams.subCategory);
  const brand = getSingleParam(searchParams.brand);
  const sort = getSingleParam(searchParams.sort) as
    | ProductSortOption
    | undefined;

  const rawMin = getSingleParam(searchParams.minPrice);
  const rawMax = getSingleParam(searchParams.maxPrice);
  const rawPage = getSingleParam(searchParams.page);

  const minPrice = rawMin ? Number(rawMin) : undefined;
  const maxPrice = rawMax ? Number(rawMax) : undefined;
  const page = rawPage ? Number(rawPage) : 1;

  const result = querySampleProducts({
    search,
    category,
    subCategory,
    brand,
    minPrice,
    maxPrice,
    sort,
    page,
    limit: 6,
  });

  return (
    <div className="space-y-6">
      <p className="text-sm text-zinc-600">
        Showing <span className="font-medium text-zinc-900">{result.products.length}</span>{" "}
        of <span className="font-medium text-zinc-900">{result.total}</span>{" "}
        products
      </p>

      {result.products.length === 0 ? (
        <div className="rounded border border-dashed border-zinc-300 p-8 text-center">
          <p className="text-sm text-zinc-600">
            No products matched your current search or filter criteria.
          </p>
          <Link
            href="/products"
            className="mt-4 inline-block rounded bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
          >
            Reset Filters
          </Link>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {result.products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>

          <Pagination
            currentPage={result.page}
            totalPages={result.totalPages}
            basePath="/products"
            searchParams={searchParams}
          />
        </>
      )}
    </div>
  );
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolvedSearchParams = await searchParams;

  return (
    <div className="space-y-6">
      <div className="border-b border-zinc-200 pb-4">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
          Products
        </h1>
        <p className="mt-1 text-sm text-zinc-600">
          Browse, search, filter, and sort available products.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="h-10 rounded border border-zinc-200 bg-zinc-50" />
        }
      >
        <ProductSearchSort />
      </Suspense>

      <Suspense
        fallback={
          <div className="rounded border border-zinc-200 p-8 text-center text-sm text-zinc-500">
            Loading products...
          </div>
        }
      >
        <ProductsResults searchParams={resolvedSearchParams} />
      </Suspense>
    </div>
  );
}
