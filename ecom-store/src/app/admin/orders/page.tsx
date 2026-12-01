export default function AdminOrdersPage() {
  return (
    <div className="space-y-4">
      <div className="border-b border-zinc-200 pb-4">
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-900">
          Manage Orders
        </h2>
        <p className="mt-1 text-sm text-zinc-600">
          Filter orders by status, search by order number or customer email, and
          update fulfilment statuses.
        </p>
      </div>

      <div className="rounded border border-dashed border-zinc-300 p-8 text-center text-sm text-zinc-500">
        Admin orders table will be displayed here.
      </div>
    </div>
  );
}

