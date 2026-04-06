// FILE: src/app/products/page.tsx
// PURPOSE: Provide a suspense boundary for the client-side collection experience.
import { Suspense } from "react";

import { ProductsCatalog } from "@/components/product/ProductsCatalog";
import { Skeleton } from "@/components/ui/Skeleton";

function ProductsPageFallback() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <div className="surface-panel h-[420px] p-6">
          <Skeleton className="h-full w-full" />
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className="space-y-3">
              <Skeleton className="aspect-[3/4] w-full" />
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-4 w-1/3" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<ProductsPageFallback />}>
      <ProductsCatalog />
    </Suspense>
  );
}
