// FILE: src/components/cart/CartItem.tsx
// PURPOSE: Render a cart line item with variant details and quantity controls.
"use client";

import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";

import { getCartItemId, useCart } from "@/hooks/useCart";
import { CartItem as CartItemType } from "@/lib/types";
import { formatPrice } from "@/lib/utils";

export interface CartItemProps {
  /** The cart line item to display. */
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const updateQuantity = useCart((state) => state.updateQuantity);
  const removeItem = useCart((state) => state.removeItem);
  const itemId = getCartItemId(item);

  return (
    <div className="flex gap-4 border-b border-border pb-5">
      <div className="relative h-28 w-24 overflow-hidden rounded-[var(--radius)]">
        <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" />
      </div>

      <div className="flex flex-1 flex-col gap-3">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-medium">{item.product.name}</p>
            <p className="mt-1 text-sm text-muted">
              {item.selectedSize} / {item.selectedColor}
            </p>
          </div>
          <button
            type="button"
            aria-label={`Remove ${item.product.name} from cart`}
            className="text-muted hover:text-text"
            onClick={() => removeItem(itemId)}
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-auto flex items-center justify-between">
          <div className="inline-flex items-center rounded-full border border-border bg-surface">
            <button
              type="button"
              aria-label={`Decrease quantity for ${item.product.name}`}
              className="inline-flex h-9 w-9 items-center justify-center"
              onClick={() => updateQuantity(itemId, item.quantity - 1)}
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="min-w-8 text-center text-sm">{item.quantity}</span>
            <button
              type="button"
              aria-label={`Increase quantity for ${item.product.name}`}
              className="inline-flex h-9 w-9 items-center justify-center"
              onClick={() => updateQuantity(itemId, item.quantity + 1)}
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <p className="font-semibold">{formatPrice(item.product.price * item.quantity)}</p>
        </div>
      </div>
    </div>
  );
}
