import Link from "next/link";
import { Quote, MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Testimonials() {
  return (
    <section className="bg-sand py-16 sm:py-24">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Customer love"
            title="Loved by Our Customers"
            description="Real reviews from real clients will appear here. We only publish feedback that a customer has shared with us and agreed to make public."
            align="center"
          />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mx-auto mt-12 max-w-3xl rounded-2xl border border-beige/70 bg-white p-8 text-center sm:p-12">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-cream text-orange">
              <Quote className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="mt-6 font-serif text-[26px] leading-snug text-chocolate sm:text-[32px]">
              Been to NayDix? Your words help other customers choose with confidence.
            </p>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-charcoal/70">
              Share your experience with us on WhatsApp. With your permission, we will publish your
              feedback on this page.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={whatsappLink(
                  "Hello NayDix Lit Makeover. I would like to share feedback about my appointment.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Share Your Experience
              </a>
              <Link href="/book-appointment" className="btn-outline">
                Book Your Visit
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
