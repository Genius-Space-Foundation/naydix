import { MapPin, Phone, Instagram, ArrowUpRight, Home } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function ContactSection({ tone = "light" }: { tone?: "light" | "cream" }) {
  return (
    <section className={tone === "cream" ? "bg-cream py-16 sm:py-24" : "bg-white py-16 sm:py-24"}>
      <div className="shell grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <Reveal>
          <SectionHeading
            eyebrow="Visit us"
            title="Visit NayDix Lit Makeover"
            description="Find us at the Southern Gate of HTU in Ho. Prefer to stay home? We are available to travel for home service. Call or send a WhatsApp message before you come so we can prepare for your visit."
          />

          <div className="mt-8 space-y-4">
            <div className="flex gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream text-orange">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest2 text-muted">
                  Location
                </p>
                <p className="mt-1 text-sm text-charcoal">
                  {site.address.line1}
                  <br />
                  {site.address.country}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream text-orange">
                <Home className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest2 text-muted">
                  Home service
                </p>
                <p className="mt-1 text-sm text-charcoal">
                  We can travel to you. Choose Home service when you book.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream text-orange">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest2 text-muted">
                  Phone / WhatsApp
                </p>
                <a
                  href={`tel:${site.phoneTel}`}
                  className="mt-1 block text-sm text-charcoal hover:text-orange"
                >
                  {site.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream text-orange">
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest2 text-muted">
                  Social media
                </p>
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block text-sm text-charcoal hover:text-orange"
                >
                  {site.instagramHandle}
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`tel:${site.phoneTel}`} className="btn-dark">
              Call Now
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              WhatsApp
            </a>
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2 py-3 text-sm font-semibold text-chocolate underline decoration-beige decoration-2 underline-offset-4 hover:decoration-orange"
            >
              Get Directions
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative h-full min-h-[340px] overflow-hidden rounded-2xl bg-chocolate p-8 text-cream sm:p-10">
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-cream/15"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-orange/20 blur-2xl"
              aria-hidden="true"
            />
            <p className="text-[11px] font-semibold uppercase tracking-widest2 text-cream/50">
              Studio location
            </p>
            <p className="mt-4 font-serif text-[34px] leading-tight sm:text-[40px]">
              Ho, HTU
              <br />
              Southern Gate
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/70">
              We are located at the Southern Gate of Ho Technical University in Ho, Ghana. Message
              us on WhatsApp if you need help finding the studio.
            </p>

            <div className="mt-8 space-y-3 border-t border-cream/15 pt-6 text-sm text-cream/75">
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-orange" aria-hidden="true" />
                {site.address.line1}, {site.address.country}
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-orange" aria-hidden="true" />
                {site.phoneDisplay}
              </p>
            </div>

            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cream mt-8"
            >
              Open in Google Maps
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
