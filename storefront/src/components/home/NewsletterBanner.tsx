// FILE: src/components/home/NewsletterBanner.tsx
// PURPOSE: Offer a newsletter sign-up CTA near the bottom of the homepage.
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export interface NewsletterBannerProps {
  /** Extra class names merged onto the section root. */
  className?: string;
}

export function NewsletterBanner({ className }: NewsletterBannerProps) {
  return (
    <section id="newsletter" className={className}>
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] border border-border bg-text px-6 py-12 text-bg sm:px-10 lg:px-14">
          <p className="text-sm uppercase tracking-[0.3em] text-accent">Insider Access</p>
          <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-end">
            <div>
              <h2 className="text-4xl">Stay close to product drops, styling notes, and private sale windows.</h2>
              <p className="mt-4 max-w-xl text-sm leading-6 text-bg/70">
                Join the mailing list for early access to capsule launches and quiet offers you will not see on the grid.
              </p>
            </div>

            <form className="grid gap-3 sm:grid-cols-[1fr_auto]">
              <Input aria-label="Email address" type="email" placeholder="Your email address" className="border-white/15 bg-white/10 text-bg placeholder:text-bg/55" />
              <Button aria-label="Subscribe to newsletter" variant="primary" className="bg-accent text-white hover:bg-[var(--accent-hover)]">
                Subscribe
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
