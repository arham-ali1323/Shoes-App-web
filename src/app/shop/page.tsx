"use client";

import { useMemo, useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { ProductCard } from "@/components/store/ProductCard";
import { categories, products } from "@/lib/data";

export const dynamic = "force-static";

export default function ShopPage() {
  const [activeCategoryId, setActiveCategoryId] = useState<string | "all">("all");

  const filteredProducts = useMemo(
    () =>
      activeCategoryId === "all"
        ? products
        : products.filter((product) => product.categoryId === activeCategoryId),
    [activeCategoryId]
  );

  return (
    <MainLayout>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-neutral-400">
              Shop
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              All sneakers
            </h1>
            <p className="mt-2 max-w-xl text-sm text-neutral-400">
              Curated premium silhouettes, from performance runners to limited
              edition streetwear icons.
            </p>
          </div>
          <nav className="flex flex-wrap gap-2 text-xs">
            <button
              onClick={() => setActiveCategoryId("all")}
              className={`rounded-full border px-3 py-1 ${
                activeCategoryId === "all"
                  ? "border-white bg-white text-black"
                  : "border-white/10 bg-white/5 text-neutral-200 hover:bg-white/10"
              }`}
            >
              All
            </button>
            {categories.map((cat) => {
              const isActive = activeCategoryId === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategoryId(cat.id)}
                  className={`rounded-full border px-3 py-1 ${
                    isActive
                      ? "border-white bg-white text-black"
                      : "border-white/10 bg-white/5 text-neutral-200 hover:bg-white/10"
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </nav>
        </header>

        <section className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </section>
      </div>
    </MainLayout>
  );
}


