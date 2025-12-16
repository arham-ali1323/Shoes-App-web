"use client";

import { MainLayout } from "@/components/layout/MainLayout";
import { useCart } from "@/context/CartContext";

export const dynamic = "force-dynamic";

export default function CartPage() {
  const { state, removeFromCart } = useCart();
  const subtotal = state.items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <MainLayout>
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          Cart
        </h1>
        <p className="mt-2 text-sm text-neutral-400">
          Review your selection before checkout.
        </p>

        {state.items.length === 0 ? (
          <p className="mt-8 text-sm text-neutral-300">
            Your cart is currently empty.
          </p>
        ) : (
          <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <div className="space-y-4">
              {state.items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-neutral-900/60 px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-medium text-white">
                      {item.product.name}
                    </p>
                    <p className="mt-1 text-xs text-neutral-400">
                      Qty: {item.quantity}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-white">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </p>
                    <button
                      className="mt-2 text-xs text-neutral-400 hover:text-red-300"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <aside className="space-y-4 rounded-2xl border border-white/10 bg-neutral-900/60 p-5">
              <div className="flex items-center justify-between text-sm text-neutral-300">
                <span>Subtotal</span>
                <span className="font-semibold text-white">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              <p className="text-xs text-neutral-400">
                Taxes and shipping are calculated at checkout.
              </p>
              <a
                href="/checkout"
                className="inline-flex w-full items-center justify-center rounded-full bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-black hover:bg-neutral-100"
              >
                Proceed to checkout
              </a>
            </aside>
          </div>
        )}
      </div>
    </MainLayout>
  );
}


