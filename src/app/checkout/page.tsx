"use client";

import { FormEvent, useMemo, useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { useCart } from "@/context/CartContext";

export const dynamic = "force-dynamic";

export default function CheckoutPage() {
  const { state, clearCart } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const subtotal = useMemo(
    () => state.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [state.items]
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (state.items.length === 0) return;
    setIsSubmitting(true);
    // mock submit
    setTimeout(() => {
      clearCart();
      setIsSubmitting(false);
      setSubmitted(true);
    }, 500);
  };

  return (
    <MainLayout>
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          Checkout
        </h1>
        <p className="mt-2 text-sm text-neutral-400">
          Secure your order. We’ll email you confirmation right after.
        </p>

        {submitted ? (
          <div className="mt-8 rounded-2xl border border-emerald-400/20 bg-emerald-500/10 p-6 text-sm text-emerald-100">
            <p className="font-semibold text-emerald-200">Order placed!</p>
            <p className="mt-2 text-emerald-100">
              Thank you. Your cart has been cleared and you’ll receive details shortly.
            </p>
          </div>
        ) : null}

        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <form onSubmit={handleSubmit} className="space-y-6">
            <section className="rounded-2xl border border-white/10 bg-neutral-900/60 p-5">
              <h2 className="text-sm font-semibold text-white">Contact</h2>
              <div className="mt-4 space-y-4 text-sm">
                <input
                  required
                  type="email"
                  placeholder="Email"
                  className="w-full rounded-lg border border-white/10 bg-neutral-950 px-3 py-2 text-white outline-none ring-brand-500/50 focus:border-brand-400 focus:ring-2"
                />
                <input
                  required
                  type="text"
                  placeholder="Full name"
                  className="w-full rounded-lg border border-white/10 bg-neutral-950 px-3 py-2 text-white outline-none ring-brand-500/50 focus:border-brand-400 focus:ring-2"
                />
              </div>
            </section>

            <section className="rounded-2xl border border-white/10 bg-neutral-900/60 p-5">
              <h2 className="text-sm font-semibold text-white">Shipping</h2>
              <div className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
                <input
                  required
                  type="text"
                  placeholder="Address"
                  className="w-full rounded-lg border border-white/10 bg-neutral-950 px-3 py-2 text-white outline-none ring-brand-500/50 focus:border-brand-400 focus:ring-2 sm:col-span-2"
                />
                <input
                  required
                  type="text"
                  placeholder="City"
                  className="w-full rounded-lg border border-white/10 bg-neutral-950 px-3 py-2 text-white outline-none ring-brand-500/50 focus:border-brand-400 focus:ring-2"
                />
                <input
                  required
                  type="text"
                  placeholder="State / Province"
                  className="w-full rounded-lg border border-white/10 bg-neutral-950 px-3 py-2 text-white outline-none ring-brand-500/50 focus:border-brand-400 focus:ring-2"
                />
                <input
                  required
                  type="text"
                  placeholder="Postal code"
                  className="w-full rounded-lg border border-white/10 bg-neutral-950 px-3 py-2 text-white outline-none ring-brand-500/50 focus:border-brand-400 focus:ring-2"
                />
                <input
                  required
                  type="text"
                  placeholder="Country"
                  className="w-full rounded-lg border border-white/10 bg-neutral-950 px-3 py-2 text-white outline-none ring-brand-500/50 focus:border-brand-400 focus:ring-2 sm:col-span-2"
                />
              </div>
            </section>

            <button
              type="submit"
              disabled={state.items.length === 0 || isSubmitting}
              className={`inline-flex w-full items-center justify-center rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] shadow-lg transition ${
                state.items.length === 0 || isSubmitting
                  ? "cursor-not-allowed bg-neutral-600 text-neutral-300"
                  : "bg-white text-black shadow-brand-500/40 hover:bg-neutral-100"
              }`}
            >
              {isSubmitting ? "Placing order..." : "Place order"}
            </button>
          </form>

          <aside className="space-y-4 rounded-2xl border border-white/10 bg-neutral-900/60 p-5">
            <div className="flex items-center justify-between text-sm text-neutral-300">
              <span>Items</span>
              <span className="font-semibold text-white">{state.items.length}</span>
            </div>
            <div className="space-y-3">
              {state.items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between text-sm text-neutral-200"
                >
                  <span className="max-w-[60%] truncate">{item.product.name}</span>
                  <span>${(item.product.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="h-px bg-white/10" />
            <div className="flex items-center justify-between text-sm text-neutral-300">
              <span>Subtotal</span>
              <span className="font-semibold text-white">${subtotal.toFixed(2)}</span>
            </div>
            <p className="text-xs text-neutral-400">
              Taxes and shipping are calculated at payment. You can review your order before
              submitting.
            </p>
          </aside>
        </div>
      </div>
    </MainLayout>
  );
}



