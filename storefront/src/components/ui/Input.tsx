// FILE: src/components/ui/Input.tsx
// PURPOSE: Provide a styled text input that matches the storefront theme.
import * as React from "react";

import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Extra classes merged onto the input. */
  className?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, ...props },
  ref,
) {
  return (
    <input
      ref={ref}
      className={cn(
        "h-11 w-full rounded-[var(--radius)] border border-border bg-surface px-4 text-sm text-text placeholder:text-muted",
        className,
      )}
      {...props}
    />
  );
});
