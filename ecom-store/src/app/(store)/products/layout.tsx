import { Suspense } from "react";
import ProductFiltersSidebar from "@/components/store/ProductFiltersSidebar";
import { getSampleFilterOptions } from "@/lib/sample-products";

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { categories, subCategories, brands } = getSampleFilterOptions();

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8 sm:px-6 md:flex-row">
      <aside
        aria-label="Product filters"
        className="w-full shrink-0 border-b border-zinc-200 pb-6 md:w-60 md:border-b-0 md:border-r md:pb-0 md:pr-6"
      >
        <Suspense
          fallback={<p className="text-xs text-zinc-500">Loading filters...</p>}
        >
          <ProductFiltersSidebar
            categories={categories}
            subCategories={subCategories}
            brands={brands}
          />
        </Suspense>
      </aside>

      <section className="min-w-0 flex-1">{children}</section>
    </div>
  );
}
