"use client";

import { useRouter, useSearchParams } from "next/navigation";

export default function ProductSearchSort() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentSearch = searchParams.get("search") ?? "";
  const currentSort = searchParams.get("sort") ?? "newest";

  const pushUpdatedParams = (updates: Record<string, string | null>) => {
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

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const term = String(formData.get("search") ?? "").trim();
    pushUpdatedParams({ search: term || null });
  };

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <form onSubmit={handleSearchSubmit} className="flex flex-1 gap-2">
        <label htmlFor="product-search" className="sr-only">
          Search products
        </label>
        <input
          key={currentSearch}
          id="product-search"
          name="search"
          type="search"
          defaultValue={currentSearch}
          placeholder="Search products by name, brand, or category..."
          className="w-full max-w-md rounded border border-zinc-300 px-3 py-2 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none"
        />
        <button
          type="submit"
          className="rounded bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
        >
          Search
        </button>
      </form>

      <div className="flex items-center gap-2">
        <label htmlFor="product-sort" className="text-sm text-zinc-600">
          Sort:
        </label>
        <select
          id="product-sort"
          value={currentSort}
          onChange={(e) => pushUpdatedParams({ sort: e.target.value })}
          className="rounded border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900"
        >
          <option value="newest">Newest</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>
    </div>
  );
}
