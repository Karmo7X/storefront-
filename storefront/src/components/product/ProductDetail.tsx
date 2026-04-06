// FILE: src/components/product/ProductDetail.tsx
// PURPOSE: Render the interactive product detail experience for an individual product.
"use client";

import * as Accordion from "@radix-ui/react-accordion";
import Image from "next/image";
import { Minus, Plus, Star } from "lucide-react";
import { useMemo, useState } from "react";

import { ProductGrid } from "@/components/product/ProductGrid";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/hooks/useCart";
import { Product } from "@/lib/types";
import { cn, formatPrice } from "@/lib/utils";

export interface ProductDetailProps {
  /** The selected product to present. */
  product: Product;
  /** Related products from the same category. */
  relatedProducts: Product[];
}

const colorSwatchClasses: Record<string, string> = {
  "#d8c7a3": "bg-[#d8c7a3]",
  "#6f7356": "bg-[#6f7356]",
  "#f2ede3": "bg-[#f2ede3]",
  "#42403b": "bg-[#42403b]",
  "#b37d63": "bg-[#b37d63]",
  "#232933": "bg-[#232933]",
  "#5b483b": "bg-[#5b483b]",
  "#c9c1b6": "bg-[#c9c1b6]",
  "#5e7d98": "bg-[#5e7d98]",
  "#efe4d3": "bg-[#efe4d3]",
  "#6e5649": "bg-[#6e5649]",
  "#ede5dc": "bg-[#ede5dc]",
  "#7c5838": "bg-[#7c5838]",
  "#1f1f20": "bg-[#1f1f20]",
  "#c8a96e": "bg-[#c8a96e]",
  "#b9bcc3": "bg-[#b9bcc3]",
  "#9d8c7f": "bg-[#9d8c7f]",
  "#d3cbc0": "bg-[#d3cbc0]",
  "#efe7d4": "bg-[#efe7d4]",
  "#565656": "bg-[#565656]",
  "#8b6346": "bg-[#8b6346]",
  "#23262d": "bg-[#23262d]",
  "#b68556": "bg-[#b68556]",
  "#202124": "bg-[#202124]",
};

export function ProductDetail({ product, relatedProducts }: ProductDetailProps) {
  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] ?? "One Size");
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name ?? "Default");
  const [quantity, setQuantity] = useState(1);
  const addItem = useCart((state) => state.addItem);
  const toggleCart = useCart((state) => state.toggleCart);

  const activeColor = useMemo(
    () => product.colors.find((color) => color.name === selectedColor),
    [product.colors, selectedColor],
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          <div className="surface-panel relative aspect-[4/5] overflow-hidden rounded-[2rem]">
            <Image src={selectedImage} alt={product.name} fill className="object-cover" />
          </div>

          <div className="grid grid-cols-4 gap-3">
            {product.images.map((image) => (
              <button
                key={image}
                type="button"
                aria-label={`View alternate image of ${product.name}`}
                className={cn(
                  "surface-panel relative aspect-square overflow-hidden rounded-[1rem] border-2",
                  selectedImage === image ? "border-accent" : "border-transparent",
                )}
                onClick={() => setSelectedImage(image)}
              >
                <Image src={image} alt={product.name} fill className="object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-sm uppercase tracking-[0.26em] text-muted">{product.category}</p>
          <h1 className="mt-3 text-5xl">{product.name}</h1>
          <div className="mt-4 flex items-center gap-4">
            <p className="text-2xl font-semibold">{formatPrice(product.price)}</p>
            {product.originalPrice ? <p className="text-muted line-through">{formatPrice(product.originalPrice)}</p> : null}
          </div>

          <div className="mt-4 flex items-center gap-1 text-accent">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star key={index} className={cn("h-4 w-4", index < Math.round(product.rating) && "fill-current")} aria-hidden="true" />
            ))}
            <span className="ml-2 text-sm text-muted">
              {product.rating} ({product.reviewCount} reviews)
            </span>
          </div>

          <p className="mt-6 text-base leading-7 text-muted">{product.description}</p>

          <div className="mt-8">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted">Size</p>
              <p className="text-sm text-muted">{selectedSize}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  aria-label={`Select size ${size}`}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm",
                    selectedSize === size ? "border-accent bg-accent text-white" : "border-border bg-surface",
                  )}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted">Color</p>
              <p className="text-sm text-muted">{selectedColor}</p>
            </div>
            <div className="flex items-center gap-3">
              {product.colors.map((color) => (
                <button
                  key={color.name}
                  type="button"
                  aria-label={`Select color ${color.name}`}
                  className={cn(
                    "flex h-11 w-11 items-center justify-center rounded-full border",
                    selectedColor === color.name ? "border-accent" : "border-border",
                  )}
                  onClick={() => setSelectedColor(color.name)}
                >
                  <span
                    className={cn(
                      "h-7 w-7 rounded-full border border-white/50",
                      colorSwatchClasses[color.hex] ?? "bg-border",
                    )}
                    aria-hidden="true"
                  />
                </button>
              ))}
              {activeColor ? <span className="text-sm text-muted">{activeColor.name}</span> : null}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <div className="inline-flex items-center rounded-full border border-border bg-surface">
              <button
                type="button"
                aria-label="Decrease quantity"
                className="inline-flex h-12 w-12 items-center justify-center"
                onClick={() => setQuantity((current) => Math.max(1, current - 1))}
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="min-w-10 text-center">{quantity}</span>
              <button
                type="button"
                aria-label="Increase quantity"
                className="inline-flex h-12 w-12 items-center justify-center"
                onClick={() => setQuantity((current) => current + 1)}
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <Button
              aria-label={`Add ${product.name} to cart`}
              fullWidth
              size="lg"
              onClick={() => {
                addItem({
                  product,
                  quantity,
                  selectedSize,
                  selectedColor,
                });
                toggleCart();
              }}
            >
              Add to Cart
            </Button>
          </div>

          <Accordion.Root type="single" collapsible className="mt-10 divide-y divide-border border-y border-border">
            <Accordion.Item value="description">
              <Accordion.Header>
                <Accordion.Trigger className="flex w-full items-center justify-between py-4 text-left font-medium">
                  Description
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="pb-4 text-sm leading-6 text-muted">
                Crafted with a premium finish, designed for repeat wear, and styled to sit comfortably inside a minimal
                wardrobe.
              </Accordion.Content>
            </Accordion.Item>
            <Accordion.Item value="delivery">
              <Accordion.Header>
                <Accordion.Trigger className="flex w-full items-center justify-between py-4 text-left font-medium">
                  Delivery & Returns
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="pb-4 text-sm leading-6 text-muted">
                Free shipping above $200, carbon-neutral delivery, and 30-day easy returns.
              </Accordion.Content>
            </Accordion.Item>
          </Accordion.Root>
        </div>
      </div>

      <section className="mt-20">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-muted">Related Picks</p>
            <h2 className="mt-3 text-4xl">More from {product.category}</h2>
          </div>
        </div>
        <ProductGrid products={relatedProducts.slice(0, 4)} />
      </section>
    </div>
  );
}
