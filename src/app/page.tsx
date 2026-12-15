import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Hero from "@/components/Hero";
import TrustIntro from "@/components/TrustIntro";
import ServiceCard from "@/components/ServiceCard";
import FeaturedServices from "@/components/FeaturedServices";
import WhyChoose from "@/components/WhyChoose";
import GalleryPreview from "@/components/GalleryPreview";
import BookingSteps from "@/components/BookingSteps";
import Testimonials from "@/components/Testimonials";
import ContactSection from "@/components/ContactSection";
import CTASection from "@/components/CTASection";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { services } from "@/lib/services";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustIntro />

      <section className="bg-cream py-16 sm:py-24">
        <div className="shell">
          <Reveal>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeading
                eyebrow="Our services"
                title="Discover Our Beauty Services"
                description="From professional makeup to customized wig services, explore beauty solutions designed around your style."
              />
              <Link
                href="/services"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-chocolate underline decoration-beige decoration-2 underline-offset-4 hover:decoration-orange"
              >
                All services
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={Math.min(index * 0.05, 0.3)}>
                <ServiceCard service={service} priority={index < 4} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FeaturedServices />
      <WhyChoose />
      <GalleryPreview />
      <BookingSteps />
      <Testimonials />
      <ContactSection tone="cream" />
      <CTASection />
    </>
  );
}
