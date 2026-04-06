# 🛍️ Storefront — Next.js E-Commerce Template

Storefront is a polished Next.js 14 e-commerce starter built for editorial product storytelling, fast browsing, and a refined cart flow. It ships with mock catalog data, dark mode, client-side cart persistence, and a flexible design-token system.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure (ASCII tree)

```text
storefront/
├── public/
├── src/
│   ├── app/
│   │   ├── cart/
│   │   │   └── page.tsx
│   │   ├── products/
│   │   │   ├── [id]/
│   │   │   │   └── page.tsx
│   │   │   └── page.tsx
│   │   ├── favicon.ico
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── cart/
│   │   ├── home/
│   │   ├── layout/
│   │   ├── product/
│   │   └── ui/
│   ├── hooks/
│   ├── lib/
│   └── styles/
│       └── globals.css
├── next.config.ts
├── postcss.config.mjs
├── tailwind.config.ts
└── package.json
```

## Customization

### Colors

| var | light | dark | usage |
| --- | --- | --- | --- |
| `--bg` | `#faf9f7` | `#0f0e0c` | App background |
| `--surface` | `#ffffff` | `#1a1916` | Cards, drawers, elevated panels |
| `--text` | `#1a1816` | `#f0ece6` | Primary typography |
| `--muted` | `#6b6560` | `#8a8178` | Secondary copy |
| `--accent` | `#c8a96e` | `#c8a96e` | CTAs and highlights |
| `--accent-hover` | `#b8935a` | `#d4b87e` | CTA hover state |
| `--border` | `#e8e4df` | `#2a2824` | Dividers and outlines |
| `--radius` | `0.75rem` | `0.75rem` | Shared corner radius |

Update these values in `src/styles/globals.css`.

### Fonts

Fonts are loaded in `src/app/layout.tsx` with `next/font/google`.

- `Cormorant Garamond` powers the display typography via `--font-display`
- `DM Sans` powers the body typography via `--font-body`

Swap them by replacing the imported Google fonts and keeping the same CSS variable names.

### Products

The mock catalog lives in `src/lib/data.ts` and follows the shared `Product` interface in `src/lib/types.ts`.

```ts
interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  originalPrice?: number;
  images: string[];
  category: string;
  rating: number;
  reviewCount: number;
  sizes: string[];
  colors: { name: string; hex: string }[];
  description: string;
  isNew?: boolean;
  isSale?: boolean;
}
```

To connect a real API:

1. Replace the mock `products` export with a fetch layer or server action.
2. Move product fetching into route-level data functions.
3. Keep the `Product` shape stable so the UI continues to work without major rewrites.

### Images

Remote image domains are configured in `next.config.ts`.

```ts
images: {
  remotePatterns: [
    {
      protocol: "https",
      hostname: "images.unsplash.com",
    },
  ],
}
```

Add your CDN or commerce image host here before switching away from Unsplash.

## Tech Stack

- Next.js 14 App Router
- TypeScript with strict mode
- Tailwind CSS with CSS variable tokens
- Zustand for persisted cart state
- `next-themes` for dark mode
- Radix UI for dialog, accordion, and slider primitives
- Lucide React for icons

## Dark Mode

Dark mode is powered by `next-themes` using the `class` strategy. The `ThemeToggle` component switches between light and dark themes, while `defaultTheme="system"` respects the visitor’s OS preference on first load.

## Deployment (Vercel one-click)

Deploy the project to Vercel with the standard flow:

1. Push the repository to GitHub, GitLab, or Bitbucket.
2. Import the repository into Vercel.
3. Accept the default Next.js settings and deploy.

For a one-click workflow, use Vercel’s “New Project” flow and point it at this repository.

## License (MIT)

This template is provided under the MIT License. Update the branding, product data, and integrations freely for commercial or personal projects.
