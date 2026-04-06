// FILE: src/hooks/useTheme.ts
// PURPOSE: Expose a safe mounted theme hook for client-side theme controls.
"use client";

import { useEffect, useState } from "react";
import { useTheme as useNextTheme } from "next-themes";

/**
 * Returns the mounted theme API so UI controls avoid hydration mismatches.
 */
export function useTheme() {
  const themeApi = useNextTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return {
    ...themeApi,
    mounted,
  };
}
