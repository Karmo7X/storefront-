// FILE: src/components/ui/ThemeToggle.tsx
// PURPOSE: Provide both theme-provider wiring and a rotating theme toggle button.
"use client";

import { type ReactNode } from "react";
import { Moon, Sun } from "lucide-react";
import { ThemeProvider } from "next-themes";

import { useTheme } from "@/hooks/useTheme";
import { cn } from "@/lib/utils";

export interface AppThemeProviderProps {
  /** The subtree that should receive theme context. */
  children: ReactNode;
}

export function AppThemeProvider({ children }: AppThemeProviderProps) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      {children}
    </ThemeProvider>
  );
}

export interface ThemeToggleProps {
  /** Optional classes merged onto the icon button. */
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { mounted, resolvedTheme, setTheme } = useTheme();
  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      aria-label="Toggle theme"
      className={cn(
        "inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-text",
        className,
      )}
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      <span className={cn("transition-transform duration-300", isDark && "rotate-180")}>
        {isDark ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
      </span>
    </button>
  );
}
