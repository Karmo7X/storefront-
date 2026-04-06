// FILE: src/lib/data.ts
// PURPOSE: Supply mock product and category content for the storefront template.
import { Product } from "@/lib/types";
import { generateSlug } from "@/lib/utils";

const sharedSizes = ["XS", "S", "M", "L", "XL"];
const shoeSizes = ["38", "39", "40", "41", "42", "43"];

function makeProduct(product: Omit<Product, "slug">): Product {
  return {
    ...product,
    slug: generateSlug(product.name),
  };
}

export const products: Product[] = [
  makeProduct({
    id: "top-1",
    name: "Linen Studio Shirt",
    price: 98,
    originalPrice: 128,
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80",
    ],
    category: "Tops",
    rating: 4.8,
    reviewCount: 128,
    sizes: sharedSizes,
    colors: [
      { name: "Sand", hex: "#d8c7a3" },
      { name: "Olive", hex: "#6f7356" },
    ],
    description:
      "A relaxed linen shirt with a soft drape, polished collar, and breathable weave for warm city days.",
    isSale: true,
  }),
  makeProduct({
    id: "top-2",
    name: "Sculpt Knit Polo",
    price: 84,
    images: [
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80",
    ],
    category: "Tops",
    rating: 4.6,
    reviewCount: 92,
    sizes: sharedSizes,
    colors: [
      { name: "Ivory", hex: "#f2ede3" },
      { name: "Charcoal", hex: "#42403b" },
    ],
    description:
      "A refined knit polo with a flattering rib texture and weight that layers cleanly from desk to dinner.",
    isNew: true,
  }),
  makeProduct({
    id: "top-3",
    name: "Essential Rib Tank",
    price: 46,
    images: [
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80",
    ],
    category: "Tops",
    rating: 4.5,
    reviewCount: 74,
    sizes: sharedSizes,
    colors: [
      { name: "Clay", hex: "#b37d63" },
      { name: "Ink", hex: "#232933" },
    ],
    description:
      "A close-fit rib tank cut from a compact stretch cotton blend with a clean scoop neckline.",
  }),
  makeProduct({
    id: "bottom-1",
    name: "Tailored Wide-Leg Trouser",
    price: 118,
    originalPrice: 148,
    images: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=900&q=80",
    ],
    category: "Bottoms",
    rating: 4.9,
    reviewCount: 141,
    sizes: sharedSizes,
    colors: [
      { name: "Espresso", hex: "#5b483b" },
      { name: "Pebble", hex: "#c9c1b6" },
    ],
    description:
      "Fluid wide-leg trousers with front pleats, a high waist, and a softly structured drape.",
    isSale: true,
  }),
  makeProduct({
    id: "bottom-2",
    name: "Relaxed Denim Column",
    price: 96,
    images: [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1475180098004-ca77a66827be?auto=format&fit=crop&w=900&q=80",
    ],
    category: "Bottoms",
    rating: 4.7,
    reviewCount: 88,
    sizes: sharedSizes,
    colors: [
      { name: "Vintage Blue", hex: "#5e7d98" },
      { name: "Ecru", hex: "#efe4d3" },
    ],
    description:
      "Straight through the hip and leg with a vintage-inspired wash designed for effortless all-week wear.",
    isNew: true,
  }),
  makeProduct({
    id: "bottom-3",
    name: "Silk Blend Bias Skirt",
    price: 112,
    images: [
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=80",
    ],
    category: "Bottoms",
    rating: 4.4,
    reviewCount: 53,
    sizes: sharedSizes,
    colors: [
      { name: "Cocoa", hex: "#6e5649" },
      { name: "Pearl", hex: "#ede5dc" },
    ],
    description:
      "A bias-cut midi skirt with an easy sheen and fluid movement that dresses up without feeling precious.",
  }),
  makeProduct({
    id: "accessory-1",
    name: "Structured Leather Tote",
    price: 184,
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=900&q=80",
    ],
    category: "Accessories",
    rating: 4.9,
    reviewCount: 167,
    sizes: ["One Size"],
    colors: [
      { name: "Chestnut", hex: "#7c5838" },
      { name: "Black", hex: "#1f1f20" },
    ],
    description:
      "A softly structured carryall with polished handles, generous interior space, and everyday elegance.",
    isNew: true,
  }),
  makeProduct({
    id: "accessory-2",
    name: "Sculpt Hoop Earrings",
    price: 38,
    originalPrice: 48,
    images: [
      "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=900&q=80",
    ],
    category: "Accessories",
    rating: 4.5,
    reviewCount: 69,
    sizes: ["One Size"],
    colors: [
      { name: "Gold", hex: "#c8a96e" },
      { name: "Silver", hex: "#b9bcc3" },
    ],
    description:
      "Lightweight statement hoops with a rounded silhouette and subtle shine that elevates simple looks.",
    isSale: true,
  }),
  makeProduct({
    id: "accessory-3",
    name: "Cashmere Blend Scarf",
    price: 72,
    images: [
      "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
    ],
    category: "Accessories",
    rating: 4.6,
    reviewCount: 81,
    sizes: ["One Size"],
    colors: [
      { name: "Mushroom", hex: "#9d8c7f" },
      { name: "Stone", hex: "#d3cbc0" },
    ],
    description:
      "A brushed scarf with a lofty hand feel, clean edges, and generous length for versatile styling.",
  }),
  makeProduct({
    id: "shoe-1",
    name: "Minimal Leather Sneaker",
    price: 142,
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=80",
    ],
    category: "Shoes",
    rating: 4.8,
    reviewCount: 212,
    sizes: shoeSizes,
    colors: [
      { name: "Bone", hex: "#efe7d4" },
      { name: "Graphite", hex: "#565656" },
    ],
    description:
      "A clean leather sneaker with tonal stitching, cushioned lining, and an understated low-profile sole.",
    isNew: true,
  }),
  makeProduct({
    id: "shoe-2",
    name: "Suede City Loafer",
    price: 154,
    originalPrice: 194,
    images: [
      "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=80",
    ],
    category: "Shoes",
    rating: 4.7,
    reviewCount: 97,
    sizes: shoeSizes,
    colors: [
      { name: "Tobacco", hex: "#8b6346" },
      { name: "Midnight", hex: "#23262d" },
    ],
    description:
      "Soft suede loafers designed with a slim topline and flexible sole for polished comfort on the move.",
    isSale: true,
  }),
  makeProduct({
    id: "shoe-3",
    name: "Strap Sandal Mule",
    price: 108,
    images: [
      "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=80",
    ],
    category: "Shoes",
    rating: 4.3,
    reviewCount: 61,
    sizes: shoeSizes,
    colors: [
      { name: "Camel", hex: "#b68556" },
      { name: "Onyx", hex: "#202124" },
    ],
    description:
      "An easy slip-on sandal with sculpted straps and a comfortable footbed suited to long summer weekends.",
  }),
];

export const categories = [
  {
    name: "Tops",
    description: "Soft tailoring, refined knits, and everyday layers.",
  },
  {
    name: "Bottoms",
    description: "Clean silhouettes designed for movement and ease.",
  },
  {
    name: "Accessories",
    description: "Finishing pieces with a quiet statement.",
  },
  {
    name: "Shoes",
    description: "Grounding silhouettes that balance comfort and polish.",
  },
];
