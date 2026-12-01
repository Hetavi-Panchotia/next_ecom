import Link from "next/link";

export default function NewProductPage() {
  return (
    <div className="space-y-4">
      <Link
        href="/admin/products"
        className="inline-block text-sm text-zinc-600 hover:text-zinc-900"
      >
        &larr; Back to Products
      </Link>

      <div className="border-b border-zinc-200 pb-4">
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-900">
          Add Product
        </h2>
        <p className="mt-1 text-sm text-zinc-600">
          Create a new product with variants, stock, and image URLs.
        </p>
      </div>

      <div className="rounded border border-dashed border-zinc-300 p-8 text-center text-sm text-zinc-500">
        Add product form (React Hook Form + Zod) will be implemented here.
      </div>
    </div>
  );
}

