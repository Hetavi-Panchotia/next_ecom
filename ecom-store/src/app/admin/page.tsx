export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="border-b border-zinc-200 pb-4">
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-900">
          Dashboard
        </h2>
        <p className="mt-1 text-sm text-zinc-600">
          Overview of store orders, revenue ledger statistics, and low-stock
          products.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {["Total Orders", "Pending Orders", "Today's Revenue", "Low Stock"].map(
          (label) => (
            <div
              key={label}
              className="rounded border border-zinc-200 bg-white p-4"
            >
              <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
                {label}
              </p>
              <p className="mt-2 text-2xl font-semibold text-zinc-900">--</p>
            </div>
          )
        )}
      </div>

      <div className="rounded border border-dashed border-zinc-300 p-8 text-center text-sm text-zinc-500">
        Recent orders and low-stock alerts will appear here once database stats
        are connected.
      </div>
    </div>
  );
}

