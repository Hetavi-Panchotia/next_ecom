import Link from "next/link";

export default function CheckoutPage() {
  return (
    <div className="space-y-4">
      <div className="border-b border-zinc-200 pb-4">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
          Checkout
        </h1>
        <p className="mt-1 text-sm text-zinc-600">
          Enter your shipping details to place a Cash on Delivery (COD) order.
        </p>
      </div>

      <div className="rounded border border-dashed border-zinc-300 p-8 text-center">
        <p className="text-sm text-zinc-600">
          Shipping address form and order summary will be implemented here.
        </p>
        <Link
          href="/cart"
          className="mt-4 inline-block rounded border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
        >
          Return to Cart
        </Link>
      </div>
    </div>
  );
}

