import Link from "next/link";

export default async function AdminOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="space-y-4">
      <Link
        href="/admin/orders"
        className="inline-block text-sm text-zinc-600 hover:text-zinc-900"
      >
        &larr; Back to Orders
      </Link>

      <div className="rounded border border-zinc-200 p-6">
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-900">
          Admin Order Details
        </h2>
        <p className="mt-2 text-sm text-zinc-600">
          Managing order ID:{" "}
          <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-zinc-800">
            {id}
          </code>
        </p>
      </div>
    </div>
  );
}

