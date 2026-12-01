import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-10 sm:px-6">
      <div className="border-b border-zinc-200 pb-4">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
          About Ecom Store
        </h1>
        <p className="mt-1 text-sm text-zinc-600">
          A straightforward online storefront built with Next.js App Router and
          MongoDB.
        </p>
      </div>

      <div className="space-y-4 text-sm leading-relaxed text-zinc-700">
        <p>
          Ecom Store offers a curated catalog across electronics, clothing, home
          &amp; kitchen, and accessories with simple Cash on Delivery (COD)
          ordering.
        </p>
        <p>
          Customers can browse products, manage their cart and wishlist, track
          order statuses in real time, request returns within 7 days of
          delivery, and share verified product reviews.
        </p>
      </div>

      <div>
        <Link
          href="/products"
          className="inline-block rounded bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
        >
          Browse Products
        </Link>
      </div>
    </div>
  );
}

