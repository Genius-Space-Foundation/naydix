import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/lib/services";
import { cn } from "@/lib/utils";
import BookNowButton from "./BookNowButton";

export default function ServiceCard({
  service,
  priority = false,
}: {
  service: Service;
  priority?: boolean;
}) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-beige/60 bg-white">
      <Link
        href={`/services/${service.slug}`}
        className="relative block aspect-[4/5] overflow-hidden bg-sand"
        aria-label={`View ${service.name}`}
      >
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="img-zoom object-cover"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest2 text-chocolate backdrop-blur">
          {service.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-[26px] leading-tight text-chocolate">{service.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal/70">
          {service.shortDescription}
        </p>

        <div className="mt-5 flex items-center justify-between gap-3">
          <Link
            href={`/services/${service.slug}`}
            className="inline-flex items-center gap-1 text-[13px] font-semibold text-chocolate underline decoration-beige decoration-2 underline-offset-4 transition-colors hover:decoration-orange"
          >
            Explore Service
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          {service.bookable ? (
            <BookNowButton
              serviceSlug={service.slug}
              ariaLabel={`Book ${service.name}`}
              className="inline-flex min-h-[40px] items-center rounded-full bg-orange px-4 text-[12px] font-semibold text-white transition-colors hover:bg-orange-dark"
            >
              Book Now
            </BookNowButton>
          ) : (
            <Link
              href={`/contact?service=${service.slug}`}
              className={cn(
                "inline-flex min-h-[40px] items-center rounded-full border border-chocolate/20 px-4 text-[12px] font-semibold text-chocolate transition-colors hover:bg-chocolate hover:text-cream",
              )}
            >
              Enquire
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
