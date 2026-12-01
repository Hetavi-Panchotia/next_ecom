import Link from "next/link";

export default function CartPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-10 sm:px-6">
      <div className="border-b border-zinc-200 pb-4">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
          Shopping Cart
        </h1>
        <p className="mt-1 text-sm text-zinc-600">
          Review your selected items before proceeding to Cash on Delivery
          checkout.
        </p>
      </div>

      <div className="rounded border border-dashed border-zinc-300 p-8 text-center">
        <p className="text-sm text-zinc-600">
          Cart state with Zustand and localStorage will be wired up here.
        </p>
        <Link
          href="/products"
          className="mt-4 inline-block rounded bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}

