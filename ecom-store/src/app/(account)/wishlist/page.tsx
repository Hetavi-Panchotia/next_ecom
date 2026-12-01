import Link from "next/link";

export default function WishlistPage() {
  return (
    <div className="space-y-4">
      <div className="border-b border-zinc-200 pb-4">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
          Wishlist
        </h1>
        <p className="mt-1 text-sm text-zinc-600">
          Saved products you want to review or purchase later.
        </p>
      </div>

      <div className="rounded border border-dashed border-zinc-300 p-8 text-center">
        <p className="text-sm text-zinc-600">
          Wishlist items stored with Zustand will be displayed here.
        </p>
        <Link
          href="/products"
          className="mt-4 inline-block rounded bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
        >
          Explore Products
        </Link>
      </div>
    </div>
  );
}

