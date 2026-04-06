// FILE: src/app/layout.tsx
// PURPOSE: Configure the global app shell, theme provider, fonts, metadata, and shared navigation.
import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import type { ReactNode } from "react";

import { CartDrawer } from "@/components/cart/CartDrawer";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AppThemeProvider } from "@/components/ui/ThemeToggle";
import "@/styles/globals.css";

const displayFont = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});

const bodyFont = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Storefront | Quiet luxury e-commerce template",
  description: "A production-ready Next.js 14 storefront template for elevated fashion and lifestyle commerce.",
  openGraph: {
    title: "Storefront | Quiet luxury e-commerce template",
    description: "Editorial product storytelling, dynamic catalog browsing, and a polished cart flow in Next.js 14.",
    url: "https://storefront-template.example",
    siteName: "Storefront",
    images: [
      {
        url: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Storefront fashion template preview",
      },
    ],
  },
};

export interface RootLayoutProps {
  /** The active route content rendered inside the shared shell. */
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${displayFont.variable} ${bodyFont.variable} bg-bg text-text antialiased`}>
        <AppThemeProvider>
          <div className="min-h-screen">
            <Navbar />
            <main className="pb-24 md:pb-0">{children}</main>
            <Footer />
            <CartDrawer />
          </div>
        </AppThemeProvider>
      </body>
    </html>
  );
}
