import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/store/ProductCard";
import ProductPurchaseControls from "@/components/store/ProductPurchaseControls";
import { formatPrice } from "@/lib/format";
import {
  getRelatedSampleProducts,
  getSampleProductById,
  sampleProducts,
} from "@/lib/sample-products";

export const revalidate = 60;

export async function generateStaticParams() {
  return sampleProducts
    .filter((product) => product.isActive)
    .map((product) => ({ id: product._id }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getSampleProductById(id);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedSampleProducts(product, 3);
  const inStock = product.stock > 0;

  return (
    <div className="space-y-10">
      <Link
        href="/products"
        className="inline-block text-sm text-zinc-600 hover:text-zinc-900"
      >
        &larr; Back to Products
      </Link>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="space-y-3">
          <div className="flex aspect-square items-center justify-center overflow-hidden rounded border border-zinc-200 bg-zinc-100">
            {product.images[0] ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={product.images[0]}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="px-6 text-center">
                <p className="text-xs font-medium uppercase tracking-wide text-zinc-400">
                  {product.category} / {product.subCategory}
                </p>
                <p className="mt-1 text-base font-medium text-zinc-600">
                  {product.brand}
                </p>
              </div>
            )}
          </div>

          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {product.images.map((image, index) => (
                <div
                  key={`${image}-${index}`}
                  className="aspect-square overflow-hidden rounded border border-zinc-200 bg-zinc-100"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={image}
                    alt={`${product.name} view ${index + 1}`}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-5">
          <div className="space-y-2 border-b border-zinc-200 pb-4">
            <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
              {product.brand} &bull; {product.category} / {product.subCategory}
            </p>
            <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
              {product.name}
            </h1>
            <p className="text-sm text-zinc-600">
              Rating: <span className="font-medium text-zinc-900">{product.rating.toFixed(1)}</span>{" "}
              ({product.numReviews} reviews)
            </p>
          </div>

          <div className="space-y-1">
            <p className="text-2xl font-semibold text-zinc-900">
              {formatPrice(product.price)}
            </p>
            <p
              className={`text-sm font-medium ${
                inStock ? "text-green-700" : "text-red-600"
              }`}
            >
              {inStock ? `In stock (${product.stock} available)` : "Out of stock"}
            </p>
          </div>

          <p className="text-sm leading-relaxed text-zinc-700">
            {product.description}
          </p>

          <ProductPurchaseControls product={product} />
        </div>
      </div>

      <section className="space-y-4 border-t border-zinc-200 pt-8">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-zinc-900">
            Customer Reviews ({product.numReviews})
          </h2>
          <p className="text-sm text-zinc-600">
            Average rating: {product.rating.toFixed(1)} / 5
          </p>
        </div>

        <div className="rounded border border-dashed border-zinc-300 p-6 text-sm text-zinc-600">
          Verified-purchase reviews and the review submission form will appear
          here once orders and reviews are connected.
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="space-y-4 border-t border-zinc-200 pt-8">
          <h2 className="text-lg font-semibold text-zinc-900">
            Related Products
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((related) => (
              <ProductCard key={related._id} product={related} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
