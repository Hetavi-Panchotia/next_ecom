import Link from "next/link";

const sampleCategories = [
  { label: "All Products", href: "/products" },
  { label: "Electronics", href: "/categories/electronics" },
  { label: "Clothing", href: "/categories/clothing" },
  { label: "Home & Kitchen", href: "/categories/home-kitchen" },
  { label: "Accessories", href: "/categories/accessories" },
];

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8 sm:px-6 md:flex-row">
      <aside
        aria-label="Product filters"
        className="w-full shrink-0 space-y-6 border-b border-zinc-200 pb-6 md:w-60 md:border-b-0 md:border-r md:pb-0 md:pr-6"
      >
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-900">
            Categories
          </h2>
          <ul className="mt-3 space-y-2 text-sm">
            {sampleCategories.map((category) => (
              <li key={category.href}>
                <Link
                  href={category.href}
                  className="text-zinc-600 hover:text-zinc-900"
                >
                  {category.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-900">
            Subcategories
          </h2>
          <p className="mt-2 text-xs text-zinc-500">
            Subcategory filters will appear here once catalog data is connected.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-900">
            Brands
          </h2>
          <p className="mt-2 text-xs text-zinc-500">
            Brand filters will appear here once catalog data is connected.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-900">
            Price Range
          </h2>
          <p className="mt-2 text-xs text-zinc-500">
            Price range filtering will be added with the product catalog.
          </p>
        </div>
      </aside>

      <section className="min-w-0 flex-1">{children}</section>
    </div>
  );
}

