import Link from "next/link";

export default function ProductNotFound() {
  return (
    <div className="rounded border border-zinc-200 p-8 text-center">
      <h1 className="text-xl font-semibold text-zinc-900">
        Product Not Found
      </h1>
      <p className="mt-2 text-sm text-zinc-600">
        The product you are looking for does not exist or is no longer
        available.
      </p>
      <Link
        href="/products"
        className="mt-4 inline-block rounded bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
      >
        Browse Products
      </Link>
    </div>
  );
}

