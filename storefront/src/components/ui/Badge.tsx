// FILE: src/components/ui/Badge.tsx
// PURPOSE: Display compact highlight labels for inventory and merchandising states.
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface BadgeProps {
  /** Applies alternate tonal treatments to the badge. */
  variant?: "default" | "sale" | "new";
  /** The badge text content. */
  children: ReactNode;
  /** Additional class names merged onto the badge. */
  className?: string;
}

export function Badge({ variant = "default", children, className }: BadgeProps) {
  const variantClasses = {
    default: "bg-surface/90 text-text",
    sale: "bg-text text-bg",
    new: "bg-accent text-white",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em]",
        variantClasses[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
