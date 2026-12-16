import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ServicesExplorer from "@/components/ServicesExplorer";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Beauty Services in Ho | Makeup, Nails, Wigs & Bridal",
  description:
    "Explore makeup, nail extensions, permanent brows, wig making, wig installation, bridal hair styling, wig ventilation, training and makeup products at NayDix Lit Makeover in Ho, Ghana. Home service available.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Beauty Services | NayDix Lit Makeover",
    description:
      "Makeup, nails, brows, wigs, bridal and training services in Ho, Ghana. Book one or more services at the studio or as a home service.",
    url: "/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Explore Our Beauty Services"
        description="Discover the beauty services and training available at NayDix Lit Makeover. Book one or more services at the studio, or choose a home service and we will travel to you."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      <section className="bg-white py-12 sm:py-16">
        <div className="shell">
          <ServicesExplorer />
        </div>
      </section>

      <CTASection />
    </>
  );
}
