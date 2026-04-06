// FILE: src/app/page.tsx
// PURPOSE: Assemble the storefront homepage sections in the requested editorial order.
import { CategoryStrip } from "@/components/home/CategoryStrip";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { HeroSection } from "@/components/home/HeroSection";
import { NewsletterBanner } from "@/components/home/NewsletterBanner";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoryStrip />
      <FeaturedProducts />
      <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="surface-panel overflow-hidden rounded-[2rem] bg-accent/20 px-6 py-12 sm:px-10 lg:px-14">
          <p className="text-sm uppercase tracking-[0.3em] text-muted">Seasonal Offer</p>
          <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <h2 className="text-4xl">Take 15% off curated sets when you pair a top, bottom, and accessory.</h2>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-muted">
                Built for gifting and easy wardrobe refreshes, this promotion highlights the tonal combinations that define the collection.
              </p>
            </div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">Use code EDIT15</p>
          </div>
        </div>
      </section>
      <NewsletterBanner />
    </>
  );
}
