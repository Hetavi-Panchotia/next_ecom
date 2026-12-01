import Link from "next/link";

export default function AdminHeader() {
  return (
    <div className="border-b border-zinc-200 bg-zinc-50">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
            Management Console
          </p>
          <h1 className="text-lg font-semibold text-zinc-900">Admin Panel</h1>
        </div>

        <Link
          href="/"
          className="rounded border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100"
        >
          Back to Storefront
        </Link>
      </div>
    </div>
  );
}

