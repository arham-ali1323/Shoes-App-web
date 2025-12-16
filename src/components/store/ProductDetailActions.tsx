"use client";

import { useState } from "react";
import type { Product } from "@/lib/data";
import { useCart } from "@/context/CartContext";

type Props = {
  product: Product;
};

export function ProductDetailActions({ product }: Props) {
  const { addToCart } = useCart();
  const [selectedColor, setSelectedColor] = useState<string | null>(
    product.colors[0] ?? null
  );
  const [selectedSize, setSelectedSize] = useState<string | null>(
    product.sizes[0] ?? null
  );
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = () => {
    if (!selectedSize) return;
    setIsAdding(true);
    addToCart(product);
    // lightweight feedback without bringing in a toast system
    setTimeout(() => setIsAdding(false), 300);
  };

  return (
    <>
      <div className="space-y-4">
        <div>
          <p className="text-xs font-medium text-neutral-200">Color</p>
          <div className="mt-2 flex gap-2">
            {product.colors.map((color) => {
              const isActive = selectedColor === color;
              return (
                <button
                  key={color}
                  type="button"
                  onClick={() => setSelectedColor(color)}
                  aria-pressed={isActive}
                  className={`h-7 w-7 rounded-full border transition ${
                    isActive
                      ? "border-white ring-2 ring-white/70"
                      : "border-white/40 hover:border-white"
                  }`}
                  style={{ backgroundColor: color }}
                />
              );
            })}
          </div>
        </div>
        <div>
          <p className="text-xs font-medium text-neutral-200">Size</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {product.sizes.map((size) => {
              const isActive = selectedSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  aria-pressed={isActive}
                  className={`rounded-full border px-3 py-1 text-xs transition ${
                    isActive
                      ? "border-white bg-white text-black"
                      : "border-white/15 bg-white/5 text-neutral-100 hover:bg-white/10"
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={handleAddToCart}
        disabled={!selectedSize || isAdding}
        className={`mt-2 inline-flex w-full items-center justify-center rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] shadow-lg shadow-brand-500/40 transition ${
          !selectedSize || isAdding
            ? "cursor-not-allowed bg-neutral-500 text-neutral-200"
            : "bg-white text-black hover:bg-neutral-100"
        }`}
      >
        {isAdding ? "Adding..." : "Add to cart"}
      </button>
    </>
  );
}



