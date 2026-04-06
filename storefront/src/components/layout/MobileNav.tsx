// FILE: src/components/layout/MobileNav.tsx
// PURPOSE: Provide the mobile bottom navigation and a full-screen slide-up menu.
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Grid2x2, Home, Menu, ShoppingBag, User, X } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";

const mobileItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/products", label: "Browse", icon: Grid2x2 },
  { href: "/cart", label: "Cart", icon: ShoppingBag },
  { href: "/#account", label: "Account", icon: User },
];

export interface MobileNavProps {
  /** Optional classes merged onto the bottom navigation. */
  className?: string;
}

export function MobileNav({ className }: MobileNavProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-label="Toggle mobile menu"
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-text md:hidden"
        onClick={() => setOpen(true)}
      >
        <Menu className="h-4 w-4" aria-hidden="true" />
      </button>

      <div className={cn("fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/95 backdrop-blur md:hidden", className)}>
        <nav className="mx-auto flex max-w-md items-center justify-between px-6 py-3">
          {mobileItems.map(({ href, label, icon: Icon }) => {
            const isActive = href === "/" ? pathname === href : pathname.startsWith(href.replace("/#", "/"));

            return (
              <Link
                key={label}
                href={href}
                aria-label={label}
                className="relative flex flex-col items-center gap-1 pb-1 text-xs text-muted"
              >
                <Icon className={cn("h-5 w-5", isActive && "text-accent")} aria-hidden="true" />
                <span className={cn(isActive && "text-text")}>{label}</span>
                <span className={cn("absolute -bottom-0.5 h-0.5 w-8 rounded-full bg-accent opacity-0", isActive && "opacity-100")} />
              </Link>
            );
          })}
        </nav>
      </div>

      <div
        className={cn(
          "fixed inset-0 z-50 bg-text/60 backdrop-blur-sm transition-opacity md:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <div
          className={cn(
            "absolute inset-x-0 bottom-0 rounded-t-[2rem] border border-border bg-surface px-6 pb-12 pt-6 transition-transform duration-300",
            open ? "translate-y-0" : "translate-y-full",
          )}
        >
          <div className="mb-8 flex items-center justify-between">
            <p className="font-display text-2xl">Menu</p>
            <button
              type="button"
              aria-label="Close mobile menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border"
              onClick={() => setOpen(false)}
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-4">
            {mobileItems.map(({ href, label }) => (
              <Link
                key={label}
                href={href}
                className="block rounded-[var(--radius)] border border-border px-4 py-4 text-lg font-medium"
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
