import Link from "next/link";
import { Instagram, Facebook, Music2, Phone, MapPin, Mail } from "lucide-react";
import Logo from "./Logo";
import { navLinks, site, whatsappLink } from "@/lib/site";
import { services } from "@/lib/services";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-chocolate text-cream">
      <div className="shell grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:gap-10">
        <div>
          <Logo variant="light" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/70">
            Professional makeup, nails, brows, wig and bridal services in Ho. Beauty that speaks,
            confidence that shines.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="NayDix on Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream/80 transition-colors hover:border-cream/60 hover:text-cream"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={site.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="NayDix on TikTok"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream/80 transition-colors hover:border-cream/60 hover:text-cream"
            >
              <Music2 className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={site.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="NayDix on Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream/80 transition-colors hover:border-cream/60 hover:text-cream"
            >
              <Facebook className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div>
          <h2 className="text-[11px] font-semibold uppercase tracking-widest2 text-cream/50">
            Explore
          </h2>
          <ul className="mt-5 space-y-3 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-cream/75 transition-colors hover:text-cream">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/book-appointment"
                className="text-cream/75 transition-colors hover:text-cream"
              >
                Book an Appointment
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-[11px] font-semibold uppercase tracking-widest2 text-cream/50">
            Services
          </h2>
          <ul className="mt-5 space-y-3 text-sm">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="text-cream/75 transition-colors hover:text-cream"
                >
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-[11px] font-semibold uppercase tracking-widest2 text-cream/50">
            Visit
          </h2>
          <ul className="mt-5 space-y-3 text-sm text-cream/75">
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
              <span>
                {site.address.line1}
                <br />
                {site.address.country}
              </span>
            </li>
            <li>
              <a
                href={`tel:${site.phoneTel}`}
                className="flex gap-2.5 transition-colors hover:text-cream"
              >
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex gap-2.5 transition-colors hover:text-cream"
              >
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </li>
            <li className="pt-1 text-cream/50">{site.instagramHandle}</li>
          </ul>
          <Link href="/book-appointment" className="btn-cream mt-6 w-full">
            Book an Appointment
          </Link>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="shell flex flex-col gap-3 py-6 text-xs text-cream/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/privacy-policy" className="transition-colors hover:text-cream">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-cream">
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
