// FILE: src/components/cart/CartDrawer.tsx
// PURPOSE: Show the persisted cart inside a responsive slide-in drawer.
"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import { ShoppingBag, X } from "lucide-react";

import { CartItem } from "@/components/cart/CartItem";
import { CartSummary } from "@/components/cart/CartSummary";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/hooks/useCart";
import { cn } from "@/lib/utils";

export interface CartDrawerProps {
  /** Additional classes merged onto the drawer content. */
  className?: string;
}

export function CartDrawer({ className }: CartDrawerProps) {
  const items = useCart((state) => state.items);
  const isOpen = useCart((state) => state.isOpen);
  const total = useCart((state) => state.total);
  const toggleCart = useCart((state) => state.toggleCart);

  return (
    <Dialog.Root
      open={isOpen}
      onOpenChange={(open) => {
        if (open !== isOpen) {
          toggleCart();
        }
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-text/50 backdrop-blur-sm" />
        <Dialog.Content
          className={cn(
            "fixed right-0 top-0 z-50 flex h-screen w-full max-w-[420px] flex-col border-l border-border bg-bg",
            className,
          )}
        >
          <div className="flex items-center justify-between border-b border-border px-6 py-5">
            <div>
              <Dialog.Title className="font-display text-2xl">Your Cart</Dialog.Title>
              <p className="text-sm text-muted">{items.length} line items</p>
            </div>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close cart drawer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </Dialog.Close>
          </div>

          {items.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
              <div className="mb-5 inline-flex h-20 w-20 items-center justify-center rounded-full bg-surface">
                <ShoppingBag className="h-9 w-9 text-accent" aria-hidden="true" />
              </div>
              <h3 className="font-display text-3xl">Your cart is feeling light</h3>
              <p className="mt-3 max-w-sm text-sm leading-6 text-muted">
                Add a few pieces to build your edit. We will keep them here while you keep browsing.
              </p>
              <Dialog.Close asChild>
                <Button aria-label="Continue shopping from cart" className="mt-6">
                  Continue Shopping
                </Button>
              </Dialog.Close>
            </div>
          ) : (
            <>
              <div className="flex-1 space-y-5 overflow-y-auto px-6 py-6">
                {items.map((item) => (
                  <CartItem key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`} item={item} />
                ))}
              </div>

              <div className="sticky bottom-0 border-t border-border bg-bg px-6 py-6">
                <CartSummary subtotal={total} />
                <Dialog.Close asChild>
                  <Link
                    href="/cart"
                    aria-label="Open full cart page"
                    className="mt-4 block text-center text-sm font-semibold uppercase tracking-[0.2em] text-accent"
                  >
                    View Full Cart
                  </Link>
                </Dialog.Close>
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
