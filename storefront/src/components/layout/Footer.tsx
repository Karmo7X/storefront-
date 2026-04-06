// FILE: src/components/layout/Footer.tsx
// PURPOSE: Render the site footer with navigation, social, and newsletter utility links.
import Link from "next/link";

const footerLinks = [
  { label: "Shop All", href: "/products" },
  { label: "About", href: "/#story" },
  { label: "Journal", href: "/#journal" },
  { label: "Contact", href: "/#newsletter" },
];

export interface FooterProps {
  /** Additional class names merged onto the footer root. */
  className?: string;
}

export function Footer({ className }: FooterProps) {
  return (
    <footer className={className}>
      <div className="border-t border-border bg-surface/70">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.4fr_repeat(2,minmax(0,1fr))] lg:px-8">
          <div className="max-w-md space-y-4">
            <p className="font-display text-2xl">Storefront</p>
            <p className="text-sm leading-6 text-muted">
              Elevated essentials for modern wardrobes, designed with a quieter palette and a sharper eye.
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-muted">Navigate</p>
            <div className="space-y-2 text-sm">
              {footerLinks.map((link) => (
                <Link key={link.label} href={link.href} className="block hover:text-accent">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-muted">Support</p>
            <div className="space-y-2 text-sm text-muted">
              <p>Shipping worldwide</p>
              <p>Free returns within 30 days</p>
              <p>support@storefront-studio.com</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
