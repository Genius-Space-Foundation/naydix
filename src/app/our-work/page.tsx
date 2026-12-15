import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import GalleryGrid from "@/components/GalleryGrid";
import CTASection from "@/components/CTASection";
import { galleryItems } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Our Work | Makeup, Wig & Bridal Portfolio in Ho",
  description:
    "View makeup, nail, brow, wig and bridal work from NayDix Lit Makeover in Ho, Ghana. Filter the gallery by category.",
  alternates: { canonical: "/our-work" },
  openGraph: {
    title: "Our Work | NayDix Lit Makeover",
    description: "Makeup, nails, brows, wigs and bridal styling from our Ho studio.",
    url: "/our-work",
  },
};

export default function OurWorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="A Glimpse of the NayDix Touch"
        description="Makeup transformations, nail sets, wig installations, bridal hair and brow work. Filter by category and tap an image to view it larger."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Our Work" }]}
      />

      <section className="bg-white py-12 sm:py-16">
        <div className="shell">
          <GalleryGrid items={galleryItems} />
          <p className="mt-8 max-w-2xl text-xs leading-relaxed text-muted">
            Demonstration imagery is shown while the official NayDix portfolio is collected. These
            images are not presented as customer work and will be replaced with real studio photos.
          </p>
        </div>
      </section>

      <CTASection />
    </>
  );
}
