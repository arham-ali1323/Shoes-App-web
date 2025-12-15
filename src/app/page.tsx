"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const heroVariants = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 }
};

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-b from-neutral-950 via-neutral-900 to-black">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-0 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-fuchsia-500/20 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-xs font-semibold text-black">
              SW
            </span>
            <span className="text-sm font-medium tracking-[0.2em] text-neutral-300">
              SHOE WEB
            </span>
          </Link>

          <nav className="flex items-center gap-6 text-xs font-medium text-neutral-300">
            <Link href="/shop" className="hover:text-white">
              Shop
            </Link>
            <Link href="/collections" className="hover:text-white">
              Collections
            </Link>
            <Link href="/about" className="hidden hover:text-white sm:inline-flex">
              About
            </Link>
            <Link
              href="/cart"
              className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur hover:bg-white hover:text-black"
            >
              View Cart
            </Link>
          </nav>
        </header>

        <section className="mt-14 grid flex-1 items-center gap-10 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <motion.div
            initial="initial"
            animate="animate"
            transition={{ staggerChildren: 0.08 }}
            className="space-y-8"
          >
            <motion.p
              variants={heroVariants}
              transition={{ duration: 0.7 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-neutral-300 backdrop-blur"
            >
              New drop
              <span className="h-1 w-1 rounded-full bg-emerald-400" />
              Limited edition sneaker release
            </motion.p>

            <motion.h1
              variants={heroVariants}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl"
            >
              Elevate your{" "}
              <span className="bg-gradient-to-r from-white via-brand-200 to-fuchsia-300 bg-clip-text text-transparent">
                sneaker game
              </span>
              .
            </motion.h1>

            <motion.p
              variants={heroVariants}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="max-w-xl text-sm text-neutral-300 sm:text-base"
            >
              Discover curated, premium sneakers and streetwear from the most
              sought‑after brands. Built with a smooth, cinematic shopping
              experience in mind.
            </motion.p>

            <motion.div
              variants={heroVariants}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="flex flex-wrap items-center gap-4"
            >
              <Link
                href="/shop"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-black shadow-lg shadow-brand-500/40 transition hover:-translate-y-0.5 hover:bg-neutral-100"
              >
                Shop collection
              </Link>
              <Link
                href="/collections"
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-200 backdrop-blur hover:bg-white/10"
              >
                View lookbook
              </Link>
            </motion.div>

            <motion.div
              variants={heroVariants}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex flex-wrap gap-6 text-[11px] text-neutral-400"
            >
              <div>
                <p className="font-semibold text-neutral-100">Free global shipping</p>
                <p>On all orders over $200</p>
              </div>
              <div>
                <p className="font-semibold text-neutral-100">Authenticity guaranteed</p>
                <p>Verified premium products only</p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.15, 0.75, 0.35, 1] }}
            className="relative mx-auto w-full max-w-md"
          >
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-neutral-900 via-neutral-950 to-black p-5 shadow-[0_18px_60px_rgba(0,0,0,0.65)]">
              <div className="mb-4 flex items-center justify-between text-[10px] text-neutral-400">
                <span className="inline-flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Live drop
                </span>
                <span>Edition 04 • 2025</span>
              </div>

              <div className="aspect-[4/3] rounded-2xl bg-[radial-gradient(circle_at_20%_0%,#ffffff11,transparent_55%),radial-gradient(circle_at_80%_100%,#6366f166,transparent_55%)] p-5">
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-neutral-300">
                      Featured sneaker
                    </p>
                    <h2 className="mt-1 text-lg font-semibold text-white">
                      Apex Runner 1.0
                    </h2>
                  </div>
                  <div className="space-y-2 text-[11px] text-neutral-300">
                    <p>Ultra‑lightweight knit with responsive cushioning.</p>
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white">$220.00</span>
                      <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-[10px] font-medium text-emerald-300">
                        In stock • Ships in 24h
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-[10px] text-neutral-400">
                <span>4.9 ★★★★★ Rated by 2.4k+ customers</span>
                <span>Tap to explore →</span>
              </div>
            </div>
          </motion.div>
        </section>
      </div>
    </main>
  );
}


