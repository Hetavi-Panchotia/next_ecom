"use client";

import { useRouter, useSearchParams } from "next/navigation";

interface ProductFiltersSidebarProps {
  categories: string[];
  subCategories: string[];
  brands: string[];
}

export default function ProductFiltersSidebar({
  categories,
  subCategories,
  brands,
}: ProductFiltersSidebarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const activeCategory = searchParams.get("category") ?? "";
  const activeSubCategory = searchParams.get("subCategory") ?? "";
  const activeBrand = searchParams.get("brand") ?? "";
  const currentMinPrice = searchParams.get("minPrice") ?? "";
  const currentMaxPrice = searchParams.get("maxPrice") ?? "";

  const updateParams = (updates: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString());

    for (const [key, value] of Object.entries(updates)) {
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    }

    params.set("page", "1");
    const query = params.toString();
    router.push(query ? `/products?${query}` : "/products");
  };

  const handlePriceSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const min = String(formData.get("minPrice") ?? "").trim();
    const max = String(formData.get("maxPrice") ?? "").trim();

    updateParams({
      minPrice: min || null,
      maxPrice: max || null,
    });
  };

  const hasFilters = Boolean(
    activeCategory ||
      activeSubCategory ||
      activeBrand ||
      currentMinPrice ||
      currentMaxPrice ||
      searchParams.get("search")
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-900">
          Filters
        </h2>
        {hasFilters && (
          <button
            type="button"
            onClick={() => router.push("/products")}
            className="text-xs font-medium text-zinc-600 underline hover:text-zinc-900"
          >
            Clear all
          </button>
        )}
      </div>

      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wide text-zinc-700">
          Category
        </h3>
        <ul className="mt-2 space-y-1 text-sm">
          <li>
            <button
              type="button"
              onClick={() => updateParams({ category: null })}
              className={`w-full rounded px-2 py-1 text-left ${
                !activeCategory
                  ? "bg-zinc-900 font-medium text-white"
                  : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
              }`}
            >
              All Categories
            </button>
          </li>
          {categories.map((category) => {
            const isSelected =
              activeCategory.toLowerCase() === category.toLowerCase();
            return (
              <li key={category}>
                <button
                  type="button"
                  onClick={() =>
                    updateParams({ category: isSelected ? null : category })
                  }
                  className={`w-full rounded px-2 py-1 text-left ${
                    isSelected
                      ? "bg-zinc-900 font-medium text-white"
                      : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
                  }`}
                >
                  {category}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wide text-zinc-700">
          Subcategory
        </h3>
        <select
          aria-label="Filter by subcategory"
          value={activeSubCategory}
          onChange={(e) =>
            updateParams({ subCategory: e.target.value || null })
          }
          className="mt-2 w-full rounded border border-zinc-300 bg-white px-2.5 py-1.5 text-sm text-zinc-800"
        >
          <option value="">All Subcategories</option>
          {subCategories.map((sub) => (
            <option key={sub} value={sub}>
              {sub}
            </option>
          ))}
        </select>
      </div>

      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wide text-zinc-700">
          Brand
        </h3>
        <select
          aria-label="Filter by brand"
          value={activeBrand}
          onChange={(e) => updateParams({ brand: e.target.value || null })}
          className="mt-2 w-full rounded border border-zinc-300 bg-white px-2.5 py-1.5 text-sm text-zinc-800"
        >
          <option value="">All Brands</option>
          {brands.map((brand) => (
            <option key={brand} value={brand}>
              {brand}
            </option>
          ))}
        </select>
      </div>

      <form onSubmit={handlePriceSubmit} className="space-y-2">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-zinc-700">
          Price Range (₹)
        </h3>
        <div className="flex items-center gap-2">
          <input
            key={`min-${currentMinPrice}`}
            name="minPrice"
            type="number"
            min={0}
            aria-label="Minimum price"
            placeholder="Min"
            defaultValue={currentMinPrice}
            className="w-full rounded border border-zinc-300 px-2.5 py-1.5 text-sm text-zinc-900"
          />
          <span className="text-zinc-400">-</span>
          <input
            key={`max-${currentMaxPrice}`}
            name="maxPrice"
            type="number"
            min={0}
            aria-label="Maximum price"
            placeholder="Max"
            defaultValue={currentMaxPrice}
            className="w-full rounded border border-zinc-300 px-2.5 py-1.5 text-sm text-zinc-900"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-800 hover:bg-zinc-50"
        >
          Apply Price
        </button>
      </form>
    </div>
  );
}
