import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, Home, MapPin, MessageCircle, Phone } from "lucide-react";
import { getRelatedServices, getService, services, type ServiceCategory } from "@/lib/services";
import { galleryItems, type GalleryCategory } from "@/lib/gallery";
import { site, whatsappLink } from "@/lib/site";
import Reveal from "@/components/Reveal";
import EditorialPortrait from "@/components/EditorialPortrait";
import ServiceCard from "@/components/ServiceCard";
import GalleryGrid from "@/components/GalleryGrid";
import BookNowButton from "@/components/BookNowButton";

const galleryCategoryByService: Record<ServiceCategory, GalleryCategory | null> = {
  Makeup: "Makeup",
  Nails: "Nails",
  Brows: "Brows",
  "Wig Services": "Wigs",
  Bridal: "Bridal",
  Training: null,
  Products: null,
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service not found" };

  return {
    title: `${service.name} in Ho | NayDix Lit Makeover`,
    description: service.shortDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.name} | NayDix Lit Makeover`,
      description: service.shortDescription,
      url: `/services/${service.slug}`,
      images: [{ url: service.image, alt: service.imageAlt }],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = getRelatedServices(service);
  const galleryCategory = galleryCategoryByService[service.category];
  const portfolio = galleryCategory
    ? galleryItems.filter((item) => item.category === galleryCategory).slice(0, 3)
    : [];

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.shortDescription,
    serviceType: service.category,
    image: `${site.url}${service.image}`,
    provider: {
      "@type": "BeautySalon",
      name: site.name,
      telephone: site.phoneTel,
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address.line1,
        addressLocality: "Ho",
        addressCountry: "GH",
      },
    },
    areaServed: "Ho, Ghana",
  };

  return (
    <>
      <section className="bg-cream">
        <div className="shell py-10 sm:py-14">
          <nav aria-label="Breadcrumb" className="mb-8 text-xs text-muted">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/" className="hover:text-chocolate">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/services" className="hover:text-chocolate">
                  Services
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-chocolate">{service.name}</li>
            </ol>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <Reveal>
              <p className="eyebrow">{service.category}</p>
              <h1 className="display mt-3 text-[42px] text-chocolate sm:text-[54px] lg:text-[60px]">
                {service.name}
              </h1>
              <p className="mt-2 text-sm font-medium text-orange">{service.tagline}</p>
              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-charcoal/70 sm:text-base">
                {service.shortDescription}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {service.bookable ? (
                  <BookNowButton serviceSlug={service.slug} className="btn-primary">
                    Book This Service
                  </BookNowButton>
                ) : (
                  <Link href={`/contact?service=${service.slug}`} className="btn-primary">
                    Enquire About Products
                  </Link>
                )}
                <a
                  href={whatsappLink(
                    `Hello NayDix Lit Makeover. I would like to ask about ${service.name}.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Ask on WhatsApp
                </a>
              </div>
              <div className="mt-5 space-y-1.5 text-[13px] text-charcoal/60">
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                  {site.address.line1}, {site.address.country}
                </p>
                <p className="flex items-center gap-2">
                  <Home className="h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                  Home service available on request
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <EditorialPortrait
                src={service.image}
                alt={service.imageAlt}
                priority
                sizes="(max-width: 1024px) 92vw, 45vw"
                className="aspect-[4/5] w-full rounded-2xl bg-sand"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="shell grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          <div>
            <Reveal>
              <h2 className="display text-[30px] text-chocolate sm:text-[36px]">
                About this service
              </h2>
              <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-charcoal/75">
                {service.description.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <h2 className="display mt-12 text-[30px] text-chocolate sm:text-[36px]">
                What this service involves
              </h2>
              <div className="mt-6 space-y-5">
                {service.highlights.map((highlight) => (
                  <div key={highlight.title} className="flex gap-4">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cream text-orange">
                      <Check className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-chocolate">{highlight.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-charcoal/70">
                        {highlight.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            {portfolio.length > 0 && (
              <Reveal delay={0.05}>
                <div className="mt-12 flex items-end justify-between gap-4">
                  <h2 className="display text-[30px] text-chocolate sm:text-[36px]">
                    Related work
                  </h2>
                  <Link
                    href="/our-work"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-chocolate underline decoration-beige decoration-2 underline-offset-4 hover:decoration-orange"
                  >
                    Gallery
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
                <div className="mt-6">
                  <GalleryGrid items={portfolio} showFilters={false} columns={3} />
                </div>
              </Reveal>
            )}

            <Reveal delay={0.05}>
              <h2 className="display mt-12 text-[30px] text-chocolate sm:text-[36px]">
                Frequently asked questions
              </h2>
              <div className="mt-6 divide-y divide-beige/70 border-y border-beige/70">
                {service.faqs.map((faq) => (
                  <details key={faq.question} className="group py-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-semibold text-chocolate">
                      {faq.question}
                      <span
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-beige text-orange transition-transform group-open:rotate-45"
                        aria-hidden="true"
                      >
                        +
                      </span>
                    </summary>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-charcoal/70">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </Reveal>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-beige/70 bg-sand/60 p-6 sm:p-7">
              <p className="text-[11px] font-semibold uppercase tracking-widest2 text-muted">
                {service.bookable ? "Reserve your appointment" : "Ask about products"}
              </p>
              <h2 className="mt-3 font-serif text-[28px] leading-tight text-chocolate">
                {service.bookable ? `Book ${service.name}` : `Enquire about ${service.name}`}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
                {service.bookable
                  ? "Choose a date and time that works for you. Our team confirms every appointment before your visit."
                  : "Product availability and prices change. Message us and we will confirm what is in stock."}
              </p>

              <div className="mt-6 space-y-3">
                {service.bookable ? (
                  <BookNowButton serviceSlug={service.slug} className="btn-primary w-full">
                    Book Appointment
                  </BookNowButton>
                ) : (
                  <Link href={`/contact?service=${service.slug}`} className="btn-primary w-full">
                    Send an Enquiry
                  </Link>
                )}
                <a
                  href={whatsappLink(
                    `Hello NayDix Lit Makeover. I would like to ask about ${service.name}.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline w-full"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp Enquiry
                </a>
                <a href={`tel:${site.phoneTel}`} className="btn-outline w-full">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {site.phoneDisplay}
                </a>
              </div>

              <div className="mt-6 border-t border-beige pt-5 text-xs leading-relaxed text-muted">
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange" aria-hidden="true" />
                  {site.address.line1}, {site.address.country}
                </p>
                <p className="mt-3">
                  Prices, appointment length and travel details are confirmed with you before your
                  visit. We do not publish prices until they are verified.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-cream py-14 sm:py-20">
        <div className="shell">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">Keep exploring</p>
              <h2 className="display mt-3 text-[30px] text-chocolate sm:text-[38px]">
                Related services
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-chocolate underline decoration-beige decoration-2 underline-offset-4 hover:decoration-orange"
            >
              All services
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ServiceCard key={item.slug} service={item} />
            ))}
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  );
}
