export default function ProductDetailLoading() {
  return (
    <div className="space-y-4" aria-busy="true" aria-live="polite">
      <div className="h-5 w-32 rounded bg-zinc-200" />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="h-80 rounded bg-zinc-100" />
        <div className="space-y-3">
          <div className="h-8 w-2/3 rounded bg-zinc-200" />
          <div className="h-5 w-1/3 rounded bg-zinc-200" />
          <div className="h-24 w-full rounded bg-zinc-100" />
        </div>
      </div>
    </div>
  );
}

