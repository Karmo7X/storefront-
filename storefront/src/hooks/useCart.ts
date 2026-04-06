// FILE: src/hooks/useCart.ts
// PURPOSE: Persist and manage the storefront cart with derived totals.
"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import { CartItem, CartStore } from "@/lib/types";

function getItemKey(item: CartItem): string {
  return `${item.product.id}:${item.selectedSize}:${item.selectedColor}`;
}

function withTotals(items: CartItem[]): Pick<CartStore, "items" | "total" | "itemCount"> {
  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return { items, total, itemCount };
}

/**
 * Provides the persisted cart store and its derived totals.
 */
export const useCart = create<CartStore>()(
  persist(
    (set) => ({
      items: [],
      isOpen: false,
      total: 0,
      itemCount: 0,
      /**
       * Adds an item to the cart or increments quantity when the same variant already exists.
       */
      addItem: (incomingItem) =>
        set((state) => {
          const matchIndex = state.items.findIndex(
            (item) => getItemKey(item) === getItemKey(incomingItem),
          );

          const items =
            matchIndex >= 0
              ? state.items.map((item, index) =>
                  index === matchIndex
                    ? { ...item, quantity: item.quantity + incomingItem.quantity }
                    : item,
                )
              : [...state.items, incomingItem];

          return withTotals(items);
        }),
      /**
       * Removes a cart line item using its product and variant key.
       */
      removeItem: (id) =>
        set((state) => {
          const items = state.items.filter((item) => getItemKey(item) !== id);
          return withTotals(items);
        }),
      /**
       * Updates the quantity for a matching cart line item and removes it when quantity drops below one.
       */
      updateQuantity: (id, qty) =>
        set((state) => {
          const items = state.items
            .map((item) => (getItemKey(item) === id ? { ...item, quantity: Math.max(qty, 0) } : item))
            .filter((item) => item.quantity > 0);

          return withTotals(items);
        }),
      /**
       * Clears every item from the persisted cart.
       */
      clearCart: () => set(() => withTotals([])),
      /**
       * Toggles the visibility of the cart drawer.
       */
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
    }),
    {
      name: "storefront-cart",
      partialize: (state) => ({
        items: state.items,
        total: state.total,
        itemCount: state.itemCount,
      }),
    },
  ),
);

export function getCartItemId(item: CartItem): string {
  return getItemKey(item);
}
