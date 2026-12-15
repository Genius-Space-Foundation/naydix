import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getFeaturedServices } from "@/lib/services";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function FeaturedServices() {
  const featured = getFeaturedServices();

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Signature services"
            title="Looks we love to create"
            description="A closer look at the services our clients ask for most. Every appointment starts with a conversation about the look you want."
          />
        </Reveal>

        <div className="mt-12 space-y-14 sm:space-y-20">
          {featured.map((service, index) => (
            <Reveal key={service.slug} delay={0.05}>
              <div
                className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-14 ${
                  index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <Link
                  href={`/services/${service.slug}`}
                  className="group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-sand sm:aspect-[5/4]"
                  aria-label={`View ${service.name}`}
                >
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 92vw, 46vw"
                    className="img-zoom object-cover"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest2 text-chocolate backdrop-blur">
                    {service.category}
                  </span>
                </Link>

                <div>
                  <span className="font-serif text-5xl text-beige">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="display mt-2 text-[32px] text-chocolate sm:text-[40px]">
                    {service.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-orange">{service.tagline}</p>
                  <p className="mt-4 max-w-md text-[15px] leading-relaxed text-charcoal/70">
                    {service.shortDescription}
                  </p>
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <Link
                      href={`/book-appointment?service=${service.slug}`}
                      className="btn-primary"
                    >
                      Book Appointment
                    </Link>
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 px-2 py-3 text-sm font-semibold text-chocolate underline decoration-beige decoration-2 underline-offset-4 transition-colors hover:decoration-orange"
                    >
                      Learn More
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
