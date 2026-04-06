// FILE: src/app/products/[id]/page.tsx
// PURPOSE: Render a statically generated product detail route for every mock product.
import { notFound } from "next/navigation";

import { ProductDetail } from "@/components/product/ProductDetail";
import { products } from "@/lib/data";

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export interface ProductDetailPageProps {
  /** Route params supplied by the app router. */
  params: {
    id: string;
  };
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  const product = products.find((entry) => entry.id === params.id);

  if (!product) {
    notFound();
  }

  const relatedProducts = [
    ...products.filter((entry) => entry.category === product.category && entry.id !== product.id),
    ...products.filter((entry) => entry.category !== product.category),
  ].slice(0, 4);

  return <ProductDetail product={product} relatedProducts={relatedProducts} />;
}
