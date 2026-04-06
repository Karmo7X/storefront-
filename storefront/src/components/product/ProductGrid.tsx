// FILE: src/components/product/ProductGrid.tsx
// PURPOSE: Render a responsive product card grid for collection and related-product views.
import { ProductCard } from "@/components/product/ProductCard";
import { Product } from "@/lib/types";

export interface ProductGridProps {
  /** The product collection shown in the grid. */
  products: Product[];
  /** Additional class names merged onto the grid root. */
  className?: string;
}

export function ProductGrid({ products, className }: ProductGridProps) {
  return (
    <div className={className}>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
