// FILE: src/components/product/ProductsCatalog.tsx
// PURPOSE: Render the URL-synced client-side products filtering and sorting experience.
"use client";

import * as Slider from "@radix-ui/react-slider";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import { ProductGrid } from "@/components/product/ProductGrid";
import { Skeleton } from "@/components/ui/Skeleton";
import { categories, products } from "@/lib/data";
import { Product } from "@/lib/types";
import { cn } from "@/lib/utils";

const maxPrice = Math.ceil(Math.max(...products.map((product) => product.price)));

function sortProducts(items: Product[], sort: string): Product[] {
  const nextItems = [...items];

  switch (sort) {
    case "price-asc":
      return nextItems.sort((a, b) => a.price - b.price);
    case "price-desc":
      return nextItems.sort((a, b) => b.price - a.price);
    case "rating":
      return nextItems.sort((a, b) => b.rating - a.rating);
    default:
      return nextItems;
  }
}

export function ProductsCatalog() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const selectedCategories = searchParams.getAll("category");
  const sort = searchParams.get("sort") ?? "featured";
  const priceParam = Number(searchParams.get("maxPrice") ?? maxPrice);
  const [priceRange, setPriceRange] = useState<number[]>([Math.min(priceParam, maxPrice)]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setPriceRange([Math.min(priceParam, maxPrice)]);
  }, [priceParam]);

  useEffect(() => {
    setIsLoading(true);
    const timer = window.setTimeout(() => setIsLoading(false), 350);
    return () => window.clearTimeout(timer);
  }, [searchParams]);

  function updateParams(nextCategories: string[], nextPrice: number, nextSort: string) {
    const params = new URLSearchParams();

    nextCategories.forEach((category) => params.append("category", category));

    if (nextPrice < maxPrice) {
      params.set("maxPrice", String(nextPrice));
    }

    if (nextSort !== "featured") {
      params.set("sort", nextSort);
    }

    router.replace(`${pathname}${params.toString() ? `?${params.toString()}` : ""}`, { scroll: false });
  }

  const filteredProducts = useMemo(() => {
    const categoryFiltered =
      selectedCategories.length > 0
        ? products.filter((product) => selectedCategories.includes(product.category))
        : products;

    return sortProducts(categoryFiltered.filter((product) => product.price <= priceRange[0]), sort);
  }, [priceRange, selectedCategories, sort]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <aside className="surface-panel h-fit space-y-8 p-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-muted">Categories</p>
            <div className="mt-4 space-y-3">
              {categories.map((category) => {
                const checked = selectedCategories.includes(category.name);

                return (
                  <label key={category.name} className="flex items-center justify-between gap-3 text-sm">
                    <span>{category.name}</span>
                    <input
                      aria-label={`Filter ${category.name}`}
                      type="checkbox"
                      className="h-4 w-4 accent-[var(--accent)]"
                      checked={checked}
                      onChange={(event) => {
                        const nextCategories = event.target.checked
                          ? [...selectedCategories, category.name]
                          : selectedCategories.filter((item) => item !== category.name);

                        updateParams(nextCategories, priceRange[0], sort);
                      }}
                    />
                  </label>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-muted">Price Range</p>
            <div className="mt-6">
              <Slider.Root
                aria-label="Price range"
                className="relative flex h-5 w-full touch-none select-none items-center"
                max={maxPrice}
                min={20}
                step={1}
                value={priceRange}
                onValueChange={setPriceRange}
                onValueCommit={(value) => updateParams(selectedCategories, value[0] ?? maxPrice, sort)}
              >
                <Slider.Track className="relative h-1.5 grow rounded-full bg-border">
                  <Slider.Range className="absolute h-full rounded-full bg-accent" />
                </Slider.Track>
                <Slider.Thumb className="block h-4 w-4 rounded-full border border-accent bg-surface shadow-soft" />
              </Slider.Root>
              <div className="mt-4 flex items-center justify-between text-sm text-muted">
                <span>$20</span>
                <span>${priceRange[0]}</span>
              </div>
            </div>
          </div>
        </aside>

        <section>
          <div className="mb-6 flex flex-col gap-4 rounded-[var(--radius)] border border-border bg-surface px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted">{filteredProducts.length} products found</p>
            <select
              aria-label="Sort products"
              className="h-11 rounded-[var(--radius)] border border-border bg-bg px-4 text-sm"
              value={sort}
              onChange={(event) => updateParams(selectedCategories, priceRange[0], event.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>

          <div className={cn("transition-opacity duration-200", isLoading && "opacity-70")}>
            {isLoading ? (
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                {Array.from({ length: 8 }).map((_, index) => (
                  <div key={index} className="space-y-3">
                    <Skeleton className="aspect-[3/4] w-full" />
                    <Skeleton className="h-4 w-2/3" />
                    <Skeleton className="h-4 w-1/3" />
                  </div>
                ))}
              </div>
            ) : (
              <ProductGrid products={filteredProducts} />
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
