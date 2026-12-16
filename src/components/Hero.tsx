"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Home, MapPin, Sparkles } from "lucide-react";
import EditorialPortrait from "./EditorialPortrait";
import BookNowButton from "./BookNowButton";
import { EDITORIAL_EASE, lineReveal, softFadeUp, staggerGroup } from "@/lib/motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-cream">
      <div
        className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-beige/50 blur-3xl"
        aria-hidden="true"
      />
      <div className="shell relative grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:py-20">
        <motion.div
          variants={staggerGroup}
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
          className="min-w-0"
        >
          <motion.p data-reveal="" variants={softFadeUp} className="eyebrow">
            NayDix Lit Makeover <span className="mx-1.5 text-beige">|</span> Beauty &amp;
            Transformation
          </motion.p>

          <motion.h1
            variants={staggerGroup}
            className="display mt-4 text-[44px] leading-[0.98] text-chocolate sm:text-[58px] lg:text-[68px]"
          >
            <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
              <motion.span data-hero-line="" variants={lineReveal} className="block">
                Beauty That Speaks.
              </motion.span>
            </span>
            <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
              <motion.span data-hero-line="" variants={lineReveal} className="block">
                <span className="italic text-orange">Confidence</span> That Shines.
              </motion.span>
            </span>
          </motion.h1>

          <motion.p
            data-reveal=""
            variants={softFadeUp}
            className="mt-6 max-w-lg text-[15px] leading-relaxed text-charcoal/75 sm:text-base"
          >
            Discover professional beauty, hair and makeover services designed to bring your unique
            style to life. Experience the NayDix touch in Ho.
          </motion.p>

          <motion.div
            data-reveal=""
            variants={softFadeUp}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <BookNowButton className="btn-primary">Book Your Appointment</BookNowButton>
            <Link href="/services" className="btn-outline">
              Explore Our Services
            </Link>
          </motion.div>

          <motion.div
            data-reveal=""
            variants={softFadeUp}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-[13px] text-charcoal/70"
          >
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-orange" aria-hidden="true" />
              Ho, HTU – Southern Gate
            </span>
            <span className="hidden h-4 w-px bg-beige sm:block" aria-hidden="true" />
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-orange" aria-hidden="true" />
              Now taking bookings
            </span>
            <span className="hidden h-4 w-px bg-beige sm:block" aria-hidden="true" />
            <span className="inline-flex items-center gap-2">
              <Home className="h-4 w-4 text-orange" aria-hidden="true" />
              Home service available
            </span>
          </motion.div>
        </motion.div>

        <div className="relative mx-auto w-full min-w-0 max-w-[520px] lg:max-w-none">
          <EditorialPortrait
            src="/images/hero.jpg"
            alt="Soft glam makeup look with warm eyeshadow and glowing skin by NayDix Lit Makeover"
            priority
            sizes="(max-width: 1024px) 90vw, 46vw"
            className="aspect-[4/5] w-full rounded-b-2xl rounded-t-[140px] bg-sand sm:rounded-t-[180px]"
          >
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-chocolate/35 via-transparent to-transparent"
              aria-hidden="true"
            />
          </EditorialPortrait>

          <motion.div
            data-reveal=""
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { delay: 0.35, duration: 0.6, ease: EDITORIAL_EASE }
            }
            className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-[0_18px_40px_-24px_rgba(74,22,13,0.6)] backdrop-blur sm:left-6"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-cream text-orange">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="leading-tight">
              <span className="block text-[11px] font-semibold uppercase tracking-widest2 text-muted">
                Makeup · Hair · Nails
              </span>
              <span className="block text-sm font-semibold text-chocolate">
                Bookings open now
              </span>
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
