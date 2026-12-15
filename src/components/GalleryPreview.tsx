import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { galleryItems } from "@/lib/gallery";
import GalleryGrid from "./GalleryGrid";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function GalleryPreview() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="shell">
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Our work"
              title="A Glimpse of the NayDix Touch"
              description="Makeup, nails, brows, wigs and bridal styling. Tap any image to view it larger."
            />
            <Link
              href="/our-work"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-chocolate underline decoration-beige decoration-2 underline-offset-4 hover:decoration-orange"
            >
              View full gallery
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10">
            <GalleryGrid items={galleryItems.slice(0, 6)} showFilters={false} />
          </div>
        </Reveal>

        <p className="mt-6 text-xs text-muted">
          Demonstration imagery shown for layout. Real NayDix portfolio photos will replace these
          images.
        </p>
      </div>
    </section>
  );
}
