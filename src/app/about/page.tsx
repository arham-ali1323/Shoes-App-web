import { MainLayout } from "@/components/layout/MainLayout";

export const metadata = {
  title: "About",
  description: "Learn more about Shoe Web, our mission, and our approach to premium sneaker retail."
};

export default function AboutPage() {
  return (
    <MainLayout>
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-[11px] uppercase tracking-[0.18em] text-neutral-400">
          About
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          The story behind Shoe Web
        </h1>

        <div className="mt-6 space-y-4 text-sm text-neutral-300">
          <p>
            Shoe Web is a curated destination for modern sneakers and streetwear,
            inspired by high‑end boutique retail and built for a cinematic online
            experience.
          </p>
          <p>
            Every collection is hand‑selected with a focus on materials, craftsmanship,
            and design details that stand the test of time. From performance runners to
            limited‑edition drops, we aim to make every purchase feel special, from the
            first scroll to unboxing.
          </p>
          <p>
            This demo storefront showcases a production‑ready Next.js architecture,
            smooth Framer Motion interactions, and a mobile‑first, conversion‑focused UI.
          </p>
        </div>
      </div>
    </MainLayout>
  );
}


