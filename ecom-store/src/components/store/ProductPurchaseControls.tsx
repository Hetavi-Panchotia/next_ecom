"use client";

import { useState } from "react";
import type { ProductItem } from "@/types/product";

export default function ProductPurchaseControls({
  product,
}: {
  product: ProductItem;
}) {
  const initialVariants = Object.fromEntries(
    product.variants
      .filter((variant) => variant.options.length > 0)
      .map((variant) => [variant.name, variant.options[0]])
  );

  const [selectedVariants, setSelectedVariants] =
    useState<Record<string, string>>(initialVariants);
  const [quantity, setQuantity] = useState(1);
  const [wishlisted, setWishlisted] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const outOfStock = product.stock <= 0;

  const handleVariantChange = (name: string, option: string) => {
    setSelectedVariants((prev) => ({ ...prev, [name]: option }));
    setFeedback(null);
  };

  const decreaseQty = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const increaseQty = () => {
    setQuantity((prev) => Math.min(product.stock, prev + 1));
  };

  const handleAddToCart = () => {
    if (outOfStock) return;
    const variantSummary = Object.entries(selectedVariants)
      .map(([key, value]) => `${key}: ${value}`)
      .join(", ");

    setFeedback(
      `Selected ${quantity} × ${product.name}${variantSummary ? ` (${variantSummary})` : ""}. Cart persistence with Zustand will be wired next.`
    );
  };

  return (
    <div className="space-y-5">
      {product.variants.length > 0 && (
        <div className="space-y-3">
          {product.variants.map((variant) => (
            <div key={variant.name}>
              <p className="text-xs font-semibold uppercase tracking-wide text-zinc-700">
                {variant.name}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {variant.options.map((option) => {
                  const selected = selectedVariants[variant.name] === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => handleVariantChange(variant.name, option)}
                      aria-pressed={selected}
                      className={`rounded border px-3 py-1.5 text-xs font-medium ${
                        selected
                          ? "border-zinc-900 bg-zinc-900 text-white"
                          : "border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="flex items-center gap-3">
        <span className="text-xs font-semibold uppercase tracking-wide text-zinc-700">
          Quantity
        </span>
        <div className="inline-flex items-center rounded border border-zinc-300">
          <button
            type="button"
            onClick={decreaseQty}
            disabled={outOfStock || quantity <= 1}
            aria-label="Decrease quantity"
            className="px-3 py-1.5 text-sm text-zinc-700 hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            -
          </button>
          <span
            aria-live="polite"
            className="min-w-8 text-center text-sm font-medium text-zinc-900"
          >
            {outOfStock ? 0 : quantity}
          </span>
          <button
            type="button"
            onClick={increaseQty}
            disabled={outOfStock || quantity >= product.stock}
            aria-label="Increase quantity"
            className="px-3 py-1.5 text-sm text-zinc-700 hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            +
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={outOfStock}
          className="rounded bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-300 disabled:text-zinc-600"
        >
          {outOfStock ? "Out of Stock" : "Add to Cart"}
        </button>

        <button
          type="button"
          onClick={() => setWishlisted((prev) => !prev)}
          aria-pressed={wishlisted}
          className="rounded border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
        >
          {wishlisted ? "Saved in Wishlist" : "Add to Wishlist"}
        </button>
      </div>

      {feedback && (
        <p
          role="status"
          className="rounded border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs text-zinc-700"
        >
          {feedback}
        </p>
      )}
    </div>
  );
}

