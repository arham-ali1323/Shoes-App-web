"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Product } from "@/lib/data";
import { useCart } from "@/context/CartContext";
import { useState } from "react";

type Props = {
  product: Product;
};

export function ProductCard({ product }: Props) {
  const { addToCart } = useCart();
  const [isAdding, setIsAdding] = useState(false);

  const handleAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsAdding(true);
    addToCart(product);
    setTimeout(() => setIsAdding(false), 250);
  };

  return (
    <motion.article
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-neutral-950/60"
    >
      <Link href={`/product/${product.slug}`} className="flex flex-1 flex-col">
        <div className="relative overflow-hidden">
          <div className="relative aspect-square">
            <Image
              src={product.thumbnail}
              alt={product.name}
              fill
              className="object-cover transition duration-500 group-hover:scale-105"
            />
          </div>
          {product.badge ? (
            <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-black">
              {product.badge}
            </span>
          ) : null}
        </div>

        <div className="flex flex-1 flex-col gap-2 px-4 py-3">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-sm font-semibold text-white">{product.name}</h3>
            <p className="text-sm font-semibold text-neutral-100">
              ${product.price.toFixed(2)}
            </p>
          </div>
          <p className="line-clamp-2 text-xs text-neutral-400">
            {product.description}
          </p>
          <div className="mt-2 flex items-center justify-between">
            <div className="flex -space-x-1.5">
              {product.colors.slice(0, 3).map((color) => (
                <span
                  key={color}
                  className="h-4 w-4 rounded-full border border-white/40"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-400">
              View details
            </span>
          </div>
        </div>
      </Link>

      <div className="border-t border-white/5 bg-neutral-900/60 px-4 py-3">
        <button
          type="button"
          onClick={handleAdd}
          disabled={isAdding}
          className={`inline-flex w-full items-center justify-center rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] transition ${
            isAdding
              ? "cursor-not-allowed bg-neutral-500 text-neutral-200"
              : "bg-white text-black hover:bg-neutral-100"
          }`}
        >
          {isAdding ? "Adding..." : "Add to cart"}
        </button>
      </div>
    </motion.article>
  );
}


