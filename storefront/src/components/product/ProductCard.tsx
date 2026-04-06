// FILE: src/components/product/ProductCard.tsx
// PURPOSE: Present a product preview card with merchandising badges and quick add actions.
"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/hooks/useCart";
import { Product } from "@/lib/types";
import { calculateDiscount, cn, formatPrice } from "@/lib/utils";

export interface ProductCardProps {
  /** The product model to render in the card. */
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [liked, setLiked] = useState(false);
  const addItem = useCart((state) => state.addItem);
  const toggleCart = useCart((state) => state.toggleCart);

  const discount = useMemo(
    () => (product.originalPrice ? calculateDiscount(product.originalPrice, product.price) : 0),
    [product.originalPrice, product.price],
  );

  function handleQuickAdd() {
    addItem({
      product,
      quantity: 1,
      selectedSize: product.sizes[0] ?? "One Size",
      selectedColor: product.colors[0]?.name ?? "Default",
    });
    toggleCart();
  }

  return (
    <article className="group">
      <div className="surface-panel relative overflow-hidden">
        <Link href={`/products/${product.id}`} className="relative block aspect-[3/4] overflow-hidden">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        <div className="absolute left-4 top-4 flex flex-col gap-2">
          {product.isNew ? <Badge variant="new">New</Badge> : null}
          {product.isSale ? <Badge variant="sale">Sale -{discount}%</Badge> : null}
        </div>

        <button
          type="button"
          aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-surface/90 text-text shadow-soft"
          onClick={() => setLiked((current) => !current)}
        >
          <Heart className={cn("h-4 w-4", liked && "fill-current text-accent")} aria-hidden="true" />
        </button>

        <div className="absolute inset-x-4 bottom-4 translate-y-12 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <Button
            aria-label={`Quick add ${product.name}`}
            fullWidth
            className="bg-text text-bg hover:bg-text/90"
            onClick={handleQuickAdd}
          >
            <ShoppingBag className="mr-2 h-4 w-4" aria-hidden="true" />
            Quick Add
          </Button>
        </div>
      </div>

      <div className="mt-4 space-y-2">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Link href={`/products/${product.id}`} className="font-medium hover:text-accent">
              {product.name}
            </Link>
            <p className="mt-1 text-sm text-muted">{product.category}</p>
          </div>
        </div>

        <div className="flex items-center gap-1 text-accent">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star
              key={index}
              className={cn("h-4 w-4", index < Math.round(product.rating) ? "fill-current" : "text-border")}
              aria-hidden="true"
            />
          ))}
          <span className="ml-2 text-xs text-muted">({product.reviewCount})</span>
        </div>

        <div className="flex items-center gap-3">
          <p className="text-base font-semibold">{formatPrice(product.price)}</p>
          {product.originalPrice ? (
            <p className="text-sm text-muted line-through">{formatPrice(product.originalPrice)}</p>
          ) : null}
        </div>
      </div>
    </article>
  );
}
