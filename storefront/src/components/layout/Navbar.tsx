// FILE: src/components/layout/Navbar.tsx
// PURPOSE: Render the sticky site navigation with cart and theme controls.
"use client";

import Link from "next/link";
import { Search, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";

import { MobileNav } from "@/components/layout/MobileNav";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useCart } from "@/hooks/useCart";
import { cn } from "@/lib/utils";

function useScrollTrigger(offset = 24): boolean {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > offset);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, [offset]);

  return isScrolled;
}

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/cart", label: "Cart" },
];

export interface NavbarProps {
  /** Optional classes merged onto the header root. */
  className?: string;
}

export function Navbar({ className }: NavbarProps) {
  const isScrolled = useScrollTrigger();
  const itemCount = useCart((state) => state.itemCount);
  const toggleCart = useCart((state) => state.toggleCart);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b border-border bg-bg transition-all duration-300 md:border-transparent md:bg-transparent",
        isScrolled && "md:border-border md:bg-bg/80 md:backdrop-blur-md",
        className,
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <MobileNav />
          <Link href="/" className="font-display text-xl tracking-[0.16em] text-text" aria-label="Storefront home">
            STOREFRONT
          </Link>
        </div>

        <nav className="hidden items-center gap-8 text-sm text-muted md:flex">
          {navLinks.map((link) => (
            <Link key={link.label} href={link.href} className="hover:text-text">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Search products"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>
          <ThemeToggle />
          <button
            type="button"
            aria-label="Open cart"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface"
            onClick={toggleCart}
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span className="absolute -right-1 -top-1 inline-flex min-h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-semibold text-white">
              {itemCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
