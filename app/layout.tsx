import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Italiana, Manrope } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/shop/CartProvider";
import { CartDrawer } from "@/components/shop/CartDrawer";
import { CartToast } from "@/components/shop/CartToast";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { PageTransition } from "@/components/effects/PageTransition";
import { site } from "@/data/site";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const italiana = Italiana({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-italiana",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://unitouch.example";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "UNITOUCH — Beauty is an experience. Make it yours.",
    template: "%s · UNITOUCH",
  },
  description: site.description,
  keywords: [
    "UNITOUCH",
    "beauty salon Ikeja",
    "spa Lagos",
    "massage Ikeja",
    "bridal makeup Lagos",
    "gele tying Lagos",
    "eyelash extensions Lagos",
    "nail art Lagos",
    "skincare Lagos",
    "beauty shop Nigeria",
  ],
  applicationName: "UNITOUCH",
  authors: [{ name: "UNITOUCH" }],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/favicon.ico",
  },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: siteUrl,
    siteName: "UNITOUCH",
    title: "UNITOUCH — Beauty is an experience. Make it yours.",
    description: site.description,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "UNITOUCH — beauty, spa, grooming and shop in Ikeja, Lagos",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "UNITOUCH — Beauty is an experience. Make it yours.",
    description: site.description,
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#2b0a1b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-NG" className={`${cormorant.variable} ${manrope.variable} ${italiana.variable}`}>
      <body className="antialiased">
        <CartProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-pill focus:bg-plum focus:px-5 focus:py-3 focus:text-sm focus:text-cream"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="main">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
          <WhatsAppFloat />
          <CartDrawer />
          <CartToast />
        </CartProvider>
      </body>
    </html>
  );
}
