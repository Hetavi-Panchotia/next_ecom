export default function ProductsPage() {
  return (
    <div className="space-y-4">
      <div className="border-b border-zinc-200 pb-4">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
          Products
        </h1>
        <p className="mt-1 text-sm text-zinc-600">
          Browse all available products. Search, filters, sorting, and
          pagination will load from the catalog next.
        </p>
      </div>

      <div className="rounded border border-dashed border-zinc-300 p-8 text-center text-sm text-zinc-500">
        Product catalog grid will be rendered here.
      </div>
    </div>
  );
}

