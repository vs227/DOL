import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  Manrope,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { brandConfig } from "@/config/brand";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { ExportAssistant } from "@/components/chat/ExportAssistant";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(brandConfig.seo.siteUrl),
  title: {
    default: brandConfig.seo.defaultTitle,
    template: brandConfig.seo.titleTemplate,
  },
  description: brandConfig.seo.defaultDescription,
  keywords: [
    "Fresh Indian Onions",
    "Nashik Red Onion",
    "Fresh Pink Onion",
    "Indian Onion Exporter",
    "Export Quality Onion",
    "Maharashtra Onion Supplier",
    "Mesh Bag Packing Onion",
    "Jute Bag Packing Onion",
    "Garwa Onion",
    "Regular Dubai Quality Onion",
    "Gulf Super Quality Onion",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: brandConfig.seo.siteUrl,
    siteName: brandConfig.name,
    title: brandConfig.seo.defaultTitle,
    description: brandConfig.seo.defaultDescription,
    images: [
      {
        url: "/images/hero-onions.jpg",
        width: 1200,
        height: 675,
        alt: "Fresh Indian Nashik red and pink onions for export",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: brandConfig.seo.defaultTitle,
    description: brandConfig.seo.defaultDescription,
    images: ["/images/hero-onions.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${manrope.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-ivory-light text-charcoal font-sans antialiased">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
        <ExportAssistant />
      </body>
    </html>
  );
}
