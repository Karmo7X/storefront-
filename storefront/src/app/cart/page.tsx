// FILE: src/app/cart/page.tsx
// PURPOSE: Render the full-width cart page using the shared cart item and summary components.
"use client";

import Link from "next/link";

import { CartItem } from "@/components/cart/CartItem";
import { CartSummary } from "@/components/cart/CartSummary";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/hooks/useCart";

export default function CartPage() {
  const items = useCart((state) => state.items);
  const total = useCart((state) => state.total);
  const clearCart = useCart((state) => state.clearCart);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-muted">Cart</p>
          <h1 className="mt-3 text-5xl">Your selected pieces</h1>
        </div>
        <Link href="/products" className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">
          Continue Shopping
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="surface-panel flex flex-col items-center justify-center px-6 py-20 text-center">
          <h2 className="text-3xl">Your cart is empty</h2>
          <p className="mt-3 max-w-md text-sm leading-6 text-muted">
            Explore the collection and add a few signature pieces. Your selections will appear here instantly.
          </p>
          <Link href="/products" className="mt-6">
            <Button aria-label="Continue shopping from empty cart">Continue Shopping</Button>
          </Link>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="surface-panel space-y-5 p-6">
            {items.map((item) => (
              <CartItem key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`} item={item} />
            ))}
            <button
              type="button"
              aria-label="Clear cart"
              className="text-sm font-semibold uppercase tracking-[0.24em] text-muted hover:text-text"
              onClick={clearCart}
            >
              Clear Cart
            </button>
          </div>

          <div className="lg:sticky lg:top-28 lg:self-start">
            <CartSummary subtotal={total} />
          </div>
        </div>
      )}
    </div>
  );
}
