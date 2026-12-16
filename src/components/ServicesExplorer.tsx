"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { searchServices, serviceCategories } from "@/lib/services";
import { EDITORIAL_EASE, tabIndicatorTransition } from "@/lib/motion";
import { useReducedMotion } from "@/lib/useReducedMotion";
import ServiceCard from "./ServiceCard";
import Rule from "./Rule";
import { cn } from "@/lib/utils";

const categoryLabels: Record<string, string> = {
  "All Services": "All",
  "Wig Services": "Wigs & Hair",
};

export default function ServicesExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All Services");
  const reduceMotion = useReducedMotion();

  const results = useMemo(() => searchServices(query, category), [query, category]);
  const hasFilters = query.trim().length > 0 || category !== "All Services";

  return (
    <div>
      <div className="rounded-2xl border border-beige/70 bg-white p-4 sm:p-5">
        <label htmlFor="service-search" className="sr-only">
          Search for a beauty service
        </label>
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            id="service-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search for a beauty service..."
            autoComplete="off"
            className="field pl-11 pr-12 [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:bg-cream hover:text-chocolate"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="mt-2 -mx-1 overflow-x-auto px-1">
          <div
            className="relative flex min-w-max gap-6"
            role="group"
            aria-label="Filter by category"
          >
            {serviceCategories.map((item) => {
              const active = category === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  aria-pressed={active}
                  className={cn(
                    "relative min-h-[40px] whitespace-nowrap pb-3 pt-1 text-[13px] font-medium transition-colors",
                    active ? "text-chocolate" : "text-charcoal/60 hover:text-chocolate",
                  )}
                >
                  {categoryLabels[item] ?? item}
                  {active && (
                    <motion.span
                      layoutId="naydix-active-category"
                      className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-orange"
                      transition={tabIndicatorTransition}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <Rule className="mt-8" />

      <div className="mt-4 flex items-center justify-between gap-4">
        <p className="text-sm text-charcoal/60" aria-live="polite">
          {results.length} {results.length === 1 ? "service" : "services"}
          {hasFilters ? " found" : " available"}
        </p>
        {hasFilters && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("All Services");
            }}
            className="text-sm font-semibold text-orange underline underline-offset-4 hover:text-orange-dark"
          >
            Reset filters
          </button>
        )}
      </div>

      <motion.div
        key={`${category}|${query}`}
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.3, ease: EDITORIAL_EASE }}
      >
        {results.length > 0 ? (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-dashed border-beige bg-sand/60 p-10 text-center">
            <p className="font-serif text-2xl text-chocolate">No matching service found</p>
            <p className="mx-auto mt-2 max-w-md text-sm text-charcoal/70">
              We couldn&apos;t find a matching service. Try another search or contact our team and
              we will help you find what you need.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCategory("All Services");
                }}
                className="btn-outline"
              >
                Show all services
              </button>
              <a
                href="https://wa.me/233540458370?text=Hello%20NayDix%20Lit%20Makeover.%20I%20would%20like%20help%20finding%20a%20service."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Ask on WhatsApp
              </a>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
