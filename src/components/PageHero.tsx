import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Reveal from "./Reveal";

export default function PageHero({
  eyebrow,
  title,
  description,
  breadcrumb,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  breadcrumb?: { label: string; href?: string }[];
}) {
  return (
    <section className="relative overflow-hidden bg-cream">
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-chocolate/10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 left-1/3 h-64 w-64 rounded-full bg-beige/40 blur-3xl"
        aria-hidden="true"
      />
      <div className="shell relative py-14 sm:py-20">
        {breadcrumb && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted">
              {breadcrumb.map((item, index) => (
                <li key={item.label} className="flex items-center gap-1.5">
                  {index > 0 && <ChevronRight className="h-3 w-3" aria-hidden="true" />}
                  {item.href ? (
                    <Link href={item.href} className="hover:text-chocolate">
                      {item.label}
                    </Link>
                  ) : (
                    <span className="text-chocolate">{item.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="display mt-3 max-w-3xl text-[40px] text-chocolate sm:text-[54px] lg:text-[62px]">
            {title}
          </h1>
          {description && (
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-charcoal/70 sm:text-base">
              {description}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
