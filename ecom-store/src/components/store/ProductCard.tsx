import Link from "next/link";
import type { ProductItem } from "@/types/product";

function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function ProductCard({ product }: { product: ProductItem }) {
  const imageUrl = product.images[0];
  const inStock = product.stock > 0;

  return (
    <article className="flex flex-col rounded border border-zinc-200 bg-white">
      <Link
        href={`/products/${product._id}`}
        className="flex aspect-square items-center justify-center overflow-hidden border-b border-zinc-200 bg-zinc-100"
      >
        {imageUrl ? (
          // Using standard img allows any product image URL without remotePatterns failures.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageUrl}
            alt={product.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="px-4 text-center">
            <p className="text-xs font-medium uppercase tracking-wide text-zinc-400">
              {product.category}
            </p>
            <p className="mt-1 text-sm font-medium text-zinc-600">
              {product.brand}
            </p>
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-xs text-zinc-500">
            <span>{product.category}</span>
            <span>{product.brand}</span>
          </div>

          <h3 className="text-sm font-semibold text-zinc-900">
            <Link href={`/products/${product._id}`} className="hover:underline">
              {product.name}
            </Link>
          </h3>

          <p className="text-xs text-zinc-500">
            Rating: {product.rating.toFixed(1)} ({product.numReviews})
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-zinc-100 pt-3">
          <div>
            <p className="text-base font-semibold text-zinc-900">
              {formatPrice(product.price)}
            </p>
            <p
              className={`text-xs ${
                inStock ? "text-green-700" : "text-red-600"
              }`}
            >
              {inStock ? "In stock" : "Out of stock"}
            </p>
          </div>

          <Link
            href={`/products/${product._id}`}
            className="rounded border border-zinc-300 px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50"
          >
            View
          </Link>
        </div>
      </div>
    </article>
  );
}

