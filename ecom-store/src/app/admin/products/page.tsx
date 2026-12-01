import Link from "next/link";

export default function AdminProductsPage() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 pb-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-900">
            Manage Products
          </h2>
          <p className="mt-1 text-sm text-zinc-600">
            View, search, edit, or deactivate products in the catalog.
          </p>
        </div>

        <Link
          href="/admin/products/new"
          className="rounded bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
        >
          Add Product
        </Link>
      </div>

      <div className="rounded border border-dashed border-zinc-300 p-8 text-center text-sm text-zinc-500">
        Admin products table will be displayed here.
      </div>
    </div>
  );
}

