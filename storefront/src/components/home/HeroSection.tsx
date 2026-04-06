// FILE: src/components/home/HeroSection.tsx
// PURPOSE: Render the homepage hero with a split editorial layout and animated reveal.
import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";

export interface HeroSectionProps {
  /** Extra class names merged onto the hero section. */
  className?: string;
}

export function HeroSection({ className }: HeroSectionProps) {
  return (
    <section className={className}>
      <div className="noise-overlay relative isolate min-h-screen overflow-hidden">
        <div className="mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-4 pb-28 pt-12 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:pb-12">
          <div className="order-2 flex flex-col justify-center lg:order-1">
            <p className="animate-rise text-sm uppercase tracking-[0.32em] text-muted opacity-0">New Season Atelier</p>
            <h1 className="animate-rise animation-delay-150 mt-5 max-w-xl text-5xl leading-none opacity-0 sm:text-6xl lg:text-8xl">
              Quiet luxury for the everyday edit.
            </h1>
            <p className="animate-rise animation-delay-300 mt-6 max-w-lg text-base leading-7 text-muted opacity-0 sm:text-lg">
              Discover a grounded collection of elevated wardrobe staples designed to move effortlessly from early meetings
              to late dinners.
            </p>
            <div className="animate-rise animation-delay-450 mt-8 flex flex-col gap-3 opacity-0 sm:flex-row">
              <Link
                href="/products"
                className="inline-flex h-11 items-center justify-center rounded-[var(--radius)] bg-accent px-5 text-sm font-medium text-white transition-transform duration-200 hover:bg-[var(--accent-hover)] active:scale-[0.98]"
              >
                Shop Collection
              </Link>
              <Link
                href="/products?category=Accessories"
                className={cn(
                  "inline-flex h-11 items-center justify-center rounded-[var(--radius)] border border-border bg-transparent px-5 text-sm font-medium text-text transition-transform duration-200 hover:bg-surface active:scale-[0.98]",
                  "justify-center",
                )}
              >
                Explore Accessories
              </Link>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="surface-panel relative aspect-[4/5] overflow-hidden rounded-[2rem]">
              <Image
                src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80"
                alt="Editorial fashion portrait for the storefront hero"
                fill
                priority
                className="object-cover"
              />
              <div className="absolute inset-x-6 bottom-6 rounded-[1.5rem] border border-white/40 bg-white/70 p-5 backdrop-blur">
                <p className="text-xs uppercase tracking-[0.28em] text-muted">Curated Drop</p>
                <p className="mt-2 font-display text-2xl text-text">Refined silhouettes in tonal layers</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
