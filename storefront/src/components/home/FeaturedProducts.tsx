// FILE: src/components/home/FeaturedProducts.tsx
// PURPOSE: Display a responsive featured products grid with a brief skeleton loading state.
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { ProductGrid } from "@/components/product/ProductGrid";
import { Skeleton } from "@/components/ui/Skeleton";
import { products } from "@/lib/data";

export interface FeaturedProductsProps {
  /** Extra class names merged onto the section root. */
  className?: string;
}

export function FeaturedProducts({ className }: FeaturedProductsProps) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 650);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section className={className}>
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-muted">Featured Now</p>
            <h2 className="mt-3 text-4xl">Pieces customers keep returning for</h2>
          </div>
          <Link href="/products" className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">
            View All
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="space-y-3">
                <Skeleton className="aspect-[3/4] w-full" />
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-4 w-1/3" />
              </div>
            ))}
          </div>
        ) : (
          <ProductGrid products={products.slice(0, 8)} />
        )}
      </div>
    </section>
  );
}
