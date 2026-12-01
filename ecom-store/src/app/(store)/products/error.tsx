"use client";

export default function ProductsError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="rounded border border-red-200 bg-red-50 p-6 text-sm text-red-900">
      <h2 className="text-base font-semibold">Failed to load products</h2>
      <p className="mt-1 text-red-700">
        {error.message || "An unexpected error occurred while loading products."}
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-4 rounded bg-zinc-900 px-4 py-2 text-xs font-medium text-white hover:bg-zinc-800"
      >
        Try again
      </button>
    </div>
  );
}

