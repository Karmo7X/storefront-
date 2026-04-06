// FILE: src/components/ui/Skeleton.tsx
// PURPOSE: Show animated placeholders while catalog content is loading.
import { cn } from "@/lib/utils";

export interface SkeletonProps {
  /** Additional classes used to size and position the skeleton block. */
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return <div className={cn("animate-pulse rounded-[var(--radius)] bg-border/70", className)} />;
}
