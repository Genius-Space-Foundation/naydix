import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import MotionProvider from "@/components/MotionProvider";
import BookingDrawerProvider from "@/components/BookingDrawerProvider";
import { site } from "@/lib/site";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const sans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "NayDix Lit Makeover | Beauty, Hair & Makeover in Ho, Ghana",
    template: "%s | NayDix Lit Makeover",
  },
  description: site.description,
  keywords: [
    "beauty salon in Ho",
    "makeup artist in Ho",
    "wig making in Ho",
    "wig installation in Ho",
    "nail extensions in Ho",
    "bridal hair styling in Ho",
    "permanent brows in Ho",
    "NayDix Lit Makeover",
  ],
  applicationName: site.name,
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_GH",
    url: site.url,
    siteName: site.name,
    title: "NayDix Lit Makeover | Beauty, Hair & Makeover in Ho, Ghana",
    description: site.description,
    images: [
      {
        url: "/images/hero.jpg",
        width: 880,
        height: 1184,
        alt: "Soft glam makeup look by NayDix Lit Makeover",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NayDix Lit Makeover | Beauty, Hair & Makeover in Ho, Ghana",
    description: site.description,
    images: ["/images/hero.jpg"],
  },
  robots: { index: true, follow: true },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: site.name,
  description: site.description,
  url: site.url,
  image: `${site.url}/images/hero.jpg`,
  telephone: site.phoneTel,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.line1,
    addressLocality: "Ho",
    addressCountry: "GH",
  },
  areaServed: "Ho, Ghana",
  sameAs: [site.instagramUrl, site.tiktokUrl, site.facebookUrl],
  makesOffer: [
    "Makeup",
    "Nails Extension",
    "Permanent Brow",
    "Wig Making",
    "Wig Installation & Styling",
    "Bridal Hair Styling",
    "Wig Ventilation",
    "Training",
    "Quality Makeup Products",
  ].map((name) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name },
  })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GH" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-chocolate focus:px-5 focus:py-3 focus:text-sm focus:text-cream"
        >
          Skip to content
        </a>
        <MotionProvider>
          <BookingDrawerProvider>
            <Header />
            <main id="main">{children}</main>
            <Footer />
            <WhatsAppButton />
          </BookingDrawerProvider>
        </MotionProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
