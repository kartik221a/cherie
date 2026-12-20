import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Playfair_Display, Caveat, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Cursor from "@/components/layout/Cursor";
import GrainOverlay from "@/components/ui/GrainOverlay";
import { site } from "@/content/site";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.brand} · Summer of '94 — a debut novel`,
    template: `%s · ${site.brand}`,
  },
  description: site.description,
  keywords: ["Cherie Wolfe", "Writing With Cherie", "Summer of 94", "debut novel", "coming of age", "author"],
  openGraph: {
    type: "website",
    siteName: site.brand,
    title: `${site.brand} · Summer of '94`,
    description: site.description,
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: `${site.brand} — Summer of '94` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.brand} · Summer of '94`,
    description: site.description,
    images: ["/images/og.jpg"],
  },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#f5ebdd",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#author`,
      name: site.author,
      alternateName: "C. Wolfe",
      url: site.url,
      sameAs: [
        "https://www.instagram.com/writing.with.cherie/",
        "https://www.youtube.com/@writingwithcherie",
        "https://www.amazon.com/stores/author/B0H124CG4L",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.brand,
      publisher: { "@id": `${site.url}/#author` },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${playfair.variable} ${caveat.variable} ${dmSans.variable} antialiased`}
    >
      <body className="flex min-h-screen flex-col overflow-x-clip">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-coral focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-ivory"
        >
          Skip to content
        </a>
        <GrainOverlay />
        <Cursor />
        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
