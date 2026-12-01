import Link from "next/link";

export default async function OrderSuccessPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="space-y-6 rounded border border-zinc-200 p-6">
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-green-700">
          Order Placed
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-900">
          Thank you for your order
        </h1>
        <p className="mt-2 text-sm text-zinc-600">
          Order ID:{" "}
          <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-zinc-800">
            {id}
          </code>
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href={`/orders/${id}`}
          className="rounded bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
        >
          View Order
        </Link>
        <Link
          href="/products"
          className="rounded border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}

