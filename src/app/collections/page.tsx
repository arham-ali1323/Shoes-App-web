"use client";

import { useMemo, useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { ProductCard } from "@/components/store/ProductCard";
import { categories, products } from "@/lib/data";

const heroCopy: Record<string, string> = {
  "cat-performance":
    "Engineered for mileage, tempo days, and studio sessions with responsive cushioning.",
  "cat-lifestyle":
    "Minimal silhouettes built to pair with denim, tailoring, or your off-duty uniform.",
  "cat-limited":
    "Small-batch drops, premium materials, and collectible detailing for enthusiasts."
};

export default function CollectionsPage() {
  const [activeCategoryId, setActiveCategoryId] = useState<string>("cat-performance");

  const visibleProducts = useMemo(
    () => products.filter((p) => p.categoryId === activeCategoryId),
    [activeCategoryId]
  );

  const activeCategory = categories.find((c) => c.id === activeCategoryId);

  return (
    <MainLayout>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-neutral-400">
              Collections
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Explore by collection
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-neutral-400">
              Curated sets across performance, lifestyle, and limited drops. Pick a collection
              to dive into silhouettes tuned for your day-to-day or your next big session.
            </p>
          </div>
        </header>

        <div className="mt-8 flex flex-wrap gap-2 text-xs">
          {categories.map((cat) => {
            const isActive = cat.id === activeCategoryId;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategoryId(cat.id)}
                className={`rounded-full border px-3 py-1 transition ${
                  isActive
                    ? "border-white bg-white text-black shadow-sm"
                    : "border-white/10 bg-white/5 text-neutral-200 hover:bg-white/10"
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        <section className="mt-8 space-y-6 rounded-3xl border border-white/10 bg-neutral-950/60 p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-neutral-400">
                {activeCategory?.name ?? "Collection"}
              </p>
              <h2 className="text-lg font-semibold text-white sm:text-xl">
                {activeCategory?.name ?? "Curated sneakers"}
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-neutral-300">
                {activeCategory ? heroCopy[activeCategory.id] : "Premium silhouettes for any rotation."}
              </p>
            </div>
            <a
              href="/shop"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-100 hover:bg-white hover:text-black"
            >
              View all
            </a>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </div>
    </MainLayout>
  );
}



