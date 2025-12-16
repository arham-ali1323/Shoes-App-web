import Image from "next/image";
import { notFound } from "next/navigation";
import { MainLayout } from "@/components/layout/MainLayout";
import { ProductDetailActions } from "@/components/store/ProductDetailActions";
import { getProductBySlug, products } from "@/lib/data";

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default function ProductDetailPage({ params }: Props) {
  const product = getProductBySlug(params.slug);

  if (!product) return notFound();

  return (
    <MainLayout>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div className="space-y-4">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-neutral-900/60">
              <div className="relative aspect-square">
                <Image
                  src={product.images[0] ?? product.thumbnail}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {product.images.map((img) => (
                <div
                  key={img}
                  className="relative aspect-square overflow-hidden rounded-2xl border border-white/10 bg-neutral-900/60"
                >
                  <Image src={img} alt={product.name} fill className="object-cover" />
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-neutral-400">
                {product.badge ?? "Sneaker"}
              </p>
              <h1 className="mt-1 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                {product.name}
              </h1>
            </div>

            <p className="text-sm text-neutral-300">{product.description}</p>

            <div className="flex items-center justify-between">
              <p className="text-2xl font-semibold text-white">
                ${product.price.toFixed(2)}
              </p>
              <p className="text-xs text-neutral-400">
                Free shipping over $200 • 30‑day returns
              </p>
            </div>

            <ProductDetailActions product={product} />

            <div>
              <p className="text-xs font-medium text-neutral-200">Highlights</p>
              <ul className="mt-2 space-y-1 text-xs text-neutral-300">
                {product.highlights.map((h) => (
                  <li key={h} className="flex gap-2">
                    <span className="mt-1 h-1 w-1 rounded-full bg-neutral-400" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}


