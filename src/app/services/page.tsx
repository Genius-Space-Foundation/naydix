import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ServicesExplorer from "@/components/ServicesExplorer";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Beauty Services in Ho | Makeup, Nails, Wigs & Bridal",
  description:
    "Explore makeup, nail extensions, permanent brows, wig making, wig installation, bridal hair styling, wig ventilation and makeup products at NayDix Lit Makeover in Ho, Ghana.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Beauty Services | NayDix Lit Makeover",
    description:
      "Makeup, nails, brows, wigs and bridal services in Ho, Ghana. Search and book with NayDix Lit Makeover.",
    url: "/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Explore Our Beauty Services"
        description="Discover the beauty services available at NayDix Lit Makeover and find the right experience for your needs."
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
