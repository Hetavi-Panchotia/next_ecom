import Link from "next/link";
import ProductCard from "@/components/store/ProductCard";
import { sampleProducts, storeCategories } from "@/lib/sample-products";

export const revalidate = 60;

export default function HomePage() {
  const featuredProducts = sampleProducts
    .filter((product) => product.isActive && product.isFeatured)
    .slice(0, 4);

  const newArrivals = [...sampleProducts]
    .filter((product) => product.isActive)
    .sort((a, b) => (b.createdAt ?? "").localeCompare(a.createdAt ?? ""))
    .slice(0, 4);

  return (
    <div className="mx-auto w-full max-w-6xl space-y-12 px-4 py-10 sm:px-6">
      <section className="rounded border border-zinc-200 bg-zinc-50 px-6 py-12 sm:px-10">
        <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
          Cash on Delivery Storefront
        </p>
        <h1 className="mt-2 max-w-2xl text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
          Simple, everyday products delivered to your door.
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-base">
          Browse electronics, clothing, home essentials, and accessories. Order
          easily with Cash on Delivery and track every step from your account.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/products"
            className="rounded bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-800"
          >
            Shop Products
          </Link>
          <Link
            href="/categories"
            className="rounded border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-700 hover:bg-zinc-100"
          >
            Browse Categories
          </Link>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between border-b border-zinc-200 pb-3">
          <h2 className="text-xl font-semibold tracking-tight text-zinc-900">
            Categories
          </h2>
          <Link
            href="/categories"
            className="text-sm font-medium text-zinc-600 hover:text-zinc-900"
          >
            All Categories &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {storeCategories.map((category) => (
            <Link
              key={category.slug}
              href={`/categories/${category.slug}`}
              className="rounded border border-zinc-200 bg-white p-5 hover:border-zinc-400"
            >
              <h3 className="text-base font-semibold text-zinc-900">
                {category.name}
              </h3>
              <p className="mt-1 text-xs text-zinc-600">
                {category.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between border-b border-zinc-200 pb-3">
          <h2 className="text-xl font-semibold tracking-tight text-zinc-900">
            Featured Products
          </h2>
          <Link
            href="/products"
            className="text-sm font-medium text-zinc-600 hover:text-zinc-900"
          >
            View All &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between border-b border-zinc-200 pb-3">
          <h2 className="text-xl font-semibold tracking-tight text-zinc-900">
            New Arrivals
          </h2>
          <Link
            href="/products?sort=newest"
            className="text-sm font-medium text-zinc-600 hover:text-zinc-900"
          >
            See Latest &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {newArrivals.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
