import Link from "next/link";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="space-y-6">
      <Link
        href="/products"
        className="inline-block text-sm text-zinc-600 hover:text-zinc-900"
      >
        &larr; Back to Products
      </Link>

      <div className="rounded border border-zinc-200 p-6">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
          Product Details
        </h1>
        <p className="mt-2 text-sm text-zinc-600">
          Viewing product route for ID:{" "}
          <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-zinc-800">
            {id}
          </code>
        </p>
      </div>
    </div>
  );
}

