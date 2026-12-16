"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { galleryCategories, type GalleryItem } from "@/lib/gallery";
import { EDITORIAL_EASE } from "@/lib/motion";
import EditorialPortrait from "./EditorialPortrait";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/lib/useReducedMotion";

export default function GalleryGrid({
  items,
  showFilters = true,
  columns = 3,
}: {
  items: GalleryItem[];
  showFilters?: boolean;
  columns?: 2 | 3;
}) {
  const reduceMotion = useReducedMotion();
  const [category, setCategory] = useState<string>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () => (category === "All" ? items : items.filter((item) => item.category === category)),
    [items, category],
  );

  const close = useCallback(() => setActiveIndex(null), []);
  const next = useCallback(
    () => setActiveIndex((index) => (index === null ? null : (index + 1) % filtered.length)),
    [filtered.length],
  );
  const prev = useCallback(
    () =>
      setActiveIndex((index) =>
        index === null ? null : (index - 1 + filtered.length) % filtered.length,
      ),
    [filtered.length],
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") prev();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [activeIndex, close, next, prev]);

  const active = activeIndex === null ? null : filtered[activeIndex];

  return (
    <div>
      {showFilters && (
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter gallery by category">
          {galleryCategories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => {
                setCategory(item);
                setActiveIndex(null);
              }}
              aria-pressed={category === item}
              className={cn(
                "min-h-[40px] rounded-full border px-4 text-[13px] font-medium transition-colors",
                category === item
                  ? "border-chocolate bg-chocolate text-cream"
                  : "border-beige bg-white text-charcoal/70 hover:border-chocolate/40 hover:text-chocolate",
              )}
            >
              {item}
            </button>
          ))}
        </div>
      )}

      <div
        className={cn(
          "mt-8 gap-4 [column-fill:balance]",
          columns === 3 ? "columns-1 sm:columns-2 lg:columns-3" : "columns-1 sm:columns-2",
        )}
      >
        {filtered.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-xl bg-sand text-left"
            aria-label={`Open ${item.title}`}
          >
            <EditorialPortrait
              src={item.src}
              alt={item.alt}
              sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
              className={cn("w-full", item.tall ? "aspect-[3/4]" : "aspect-[4/5]")}
              imageClassName="img-zoom"
            />
            <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-chocolate/80 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <span className="text-sm font-medium text-cream">{item.title}</span>
              <span className="text-[10px] uppercase tracking-widest2 text-cream/70">
                {item.category}
              </span>
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-[80] flex flex-col bg-chocolate/95 p-4 backdrop-blur-sm sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={active.title}
          >
            <div className="flex items-center justify-between text-cream">
              <p className="text-sm">
                <span className="font-medium">{active.title}</span>
                <span className="ml-2 text-cream/50">{active.category}</span>
              </p>
              <button
                type="button"
                onClick={close}
                aria-label="Close image"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/25 text-cream hover:bg-cream/10"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center py-4">
              <motion.div
                key={active.id}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                className="relative h-full max-h-[76vh] w-full max-w-3xl"
              >
                <Image
                  src={active.src}
                  alt={active.alt}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </motion.div>
            </div>

            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous image"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/25 text-cream hover:bg-cream/10"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <span className="text-xs text-cream/60">
                {(activeIndex ?? 0) + 1} / {filtered.length}
              </span>
              <button
                type="button"
                onClick={next}
                aria-label="Next image"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/25 text-cream hover:bg-cream/10"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
