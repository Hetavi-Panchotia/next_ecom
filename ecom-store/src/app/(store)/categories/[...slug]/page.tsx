import Link from "next/link";
import Pagination from "@/components/store/Pagination";
import ProductCard from "@/components/store/ProductCard";
import { querySampleProducts } from "@/lib/sample-products";

export const revalidate = 60;

export default async function CategorySlugPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string[] }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;

  const categorySlug = slug[0];
  const subCategorySlug = slug[1];
  const rawPage = Array.isArray(resolvedSearchParams.page)
    ? resolvedSearchParams.page[0]
    : resolvedSearchParams.page;
  const page = rawPage ? Number(rawPage) : 1;

  const result = querySampleProducts({
    category: categorySlug,
    subCategory: subCategorySlug,
    page,
    limit: 6,
  });

  const formattedPath = slug
    .map((segment) => decodeURIComponent(segment).replace(/-/g, " "))
    .join(" / ");

  const basePath = `/categories/${slug.join("/")}`;

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-10 sm:px-6">
      <nav aria-label="Breadcrumb" className="text-sm text-zinc-500">
        <Link href="/categories" className="hover:text-zinc-900">
          Categories
        </Link>
        {slug.map((segment, index) => {
          const href = `/categories/${slug.slice(0, index + 1).join("/")}`;
          const label = decodeURIComponent(segment).replace(/-/g, " ");
          return (
            <span key={href}>
              {" / "}
              <Link href={href} className="capitalize hover:text-zinc-900">
                {label}
              </Link>
            </span>
          );
        })}
      </nav>

      <div className="border-b border-zinc-200 pb-4">
        <h1 className="text-2xl font-semibold capitalize tracking-tight text-zinc-900">
          {formattedPath}
        </h1>
        <p className="mt-1 text-sm text-zinc-600">
          {result.total} {result.total === 1 ? "product" : "products"} found
        </p>
      </div>

      {result.products.length === 0 ? (
        <div className="rounded border border-dashed border-zinc-300 p-8 text-center">
          <p className="text-sm text-zinc-600">
            No products found in this category yet.
          </p>
          <Link
            href="/products"
            className="mt-4 inline-block rounded bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
          >
            Browse All Products
          </Link>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {result.products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>

          <Pagination
            currentPage={result.page}
            totalPages={result.totalPages}
            basePath={basePath}
            searchParams={resolvedSearchParams}
          />
        </>
      )}
    </div>
  );
}
