import type { Metadata, Viewport } from "next";
import { site } from "@/content/site";
import { avenir, brandon } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Pranic Healing Ubud — Pranic Healing in Ubud, Bali",
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "Pranic Healing Ubud — Pranic Healing in Ubud, Bali",
    description: site.description,
    images: [{ url: "/media/AdobeStock_491496675_edited.jpg", width: 870, height: 564 }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#1a6351",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  name: site.name,
  url: site.url,
  image: `${site.url}/media/AdobeStock_491496675_edited.jpg`,
  logo: `${site.url}/media/logo-pranic-healing-ubud.png`,
  email: site.email,
  telephone: site.whatsappDisplay,
  address: { "@type": "PostalAddress", addressLocality: "Ubud", addressRegion: "Bali", addressCountry: "ID" },
  sameAs: [site.facebook, site.instagram],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${avenir.variable} ${brandon.variable}`} suppressHydrationWarning>
      <head>
        {/* Lets scroll-reveal hide content only when JS can show it again. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body id="top">
        <a
          href="#main"
          className="sr-only z-50 rounded-md bg-white px-4 py-2 font-bold text-brand focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
