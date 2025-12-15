import { MainLayout } from "@/components/layout/MainLayout";
import { ProductCard } from "@/components/store/ProductCard";
import { categories, products } from "@/lib/data";

export const dynamic = "force-static";

export default function ShopPage() {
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
          <div className="flex gap-2 text-xs">
            {categories.map((cat) => (
              <button
                key={cat.id}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-neutral-200 hover:bg-white/10"
              >
                {cat.name}
              </button>
            ))}
          </div>
        </header>

        <section className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </section>
      </div>
    </MainLayout>
  );
}


