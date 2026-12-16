import type { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import ContactSection from "@/components/ContactSection";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact & Location | Ho, HTU – Southern Gate",
  description:
    "Contact NayDix Lit Makeover at Ho, HTU – Southern Gate, Ghana. Call 054 045 8370, chat on WhatsApp or get directions to the studio.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact NayDix Lit Makeover",
    description: "Find us at Ho, HTU – Southern Gate, Ghana. Call 054 045 8370.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's Talk About Your Look"
        description="Ask a question, check availability or plan your appointment. We are happy to help you choose the right service."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <ContactSection />

      <section className="bg-cream py-16 sm:py-20">
        <div className="shell grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <p className="eyebrow">Enquiries</p>
            <h2 className="display mt-3 text-[32px] text-chocolate sm:text-[40px]">
              Tell us what you need
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-charcoal/70">
              Send your name, the service or services you are interested in and the date you have
              in mind. We will reply with availability and the next steps.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-charcoal/70">
              <li>• Ask about prices for your specific look.</li>
              <li>• Check product stock before you visit.</li>
              <li>• Plan bridal hair and makeup for your date.</li>
              <li>• Ask about training in any service we offer.</li>
              <li>• Ask for a home service if you want us to travel to you.</li>
            </ul>
          </div>

          <Suspense
            fallback={
              <div className="h-[520px] animate-pulse rounded-2xl border border-beige/70 bg-white" />
            }
          >
            <ContactForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}
