// FILE: src/components/home/CategoryStrip.tsx
// PURPOSE: Highlight top shopping categories with quick links from the homepage.
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { categories } from "@/lib/data";

export interface CategoryStripProps {
  /** Extra class names merged onto the category section. */
  className?: string;
}

export function CategoryStrip({ className }: CategoryStripProps) {
  return (
    <section className={className}>
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-muted">Shop by Mood</p>
            <h2 className="mt-3 text-4xl">Browse the signature categories</h2>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={`/products?category=${encodeURIComponent(category.name)}`}
              className="surface-panel group flex min-h-[220px] flex-col justify-between p-6"
            >
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-muted">Category</p>
                <h3 className="mt-3 text-3xl">{category.name}</h3>
                <p className="mt-4 max-w-xs text-sm leading-6 text-muted">{category.description}</p>
              </div>
              <div className="mt-6 flex items-center gap-2 text-sm font-medium text-accent">
                Shop now
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
