import Link from "next/link";

export default function OrdersPage() {
  return (
    <div className="space-y-4">
      <div className="border-b border-zinc-200 pb-4">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
          My Orders
        </h1>
        <p className="mt-1 text-sm text-zinc-600">
          View your order history, track delivery status, cancel eligible
          orders, or request returns.
        </p>
      </div>

      <div className="rounded border border-dashed border-zinc-300 p-8 text-center">
        <p className="text-sm text-zinc-600">
          Your orders list will be displayed here once authentication and
          orders are connected.
        </p>
        <Link
          href="/products"
          className="mt-4 inline-block rounded bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
        >
          Browse Products
        </Link>
      </div>
    </div>
  );
}

