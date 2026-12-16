"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X, Phone, MapPin, ArrowUpRight } from "lucide-react";
import Logo from "./Logo";
import BookNowButton from "./BookNowButton";
import { navLinks, site, whatsappLink } from "@/lib/site";
import { EDITORIAL_EASE } from "@/lib/motion";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { cn } from "@/lib/utils";

export default function Header() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    setScrolled(scrollY.get() > 32);
  }, [scrollY]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 32);
  });

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const activeHref = navLinks
    .filter((link) =>
      link.href === "/"
        ? pathname === "/"
        : pathname === link.href || pathname.startsWith(`${link.href}/`),
    )
    .sort((a, b) => b.href.length - a.href.length)[0]?.href;

  const isActive = (href: string) => href === activeHref;

  return (
    <>
      <div className="bg-chocolate text-cream">
        <div className="shell flex min-h-[38px] flex-wrap items-center justify-center gap-x-3 gap-y-1 py-2 text-center text-[11px] tracking-wide sm:text-xs">
          <span className="text-cream/85">
            Your beauty transformation starts at NayDix Lit Makeover.
          </span>
          <BookNowButton className="inline-flex items-center gap-1 font-semibold text-cream underline decoration-orange decoration-2 underline-offset-4 hover:text-white">
            Book now
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </BookNowButton>
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-50 border-b transition-colors duration-300",
          scrolled
            ? "border-beige bg-white/95 backdrop-blur-md"
            : "border-transparent bg-cream",
        )}
      >
        <div className="shell flex h-[72px] items-center justify-between gap-4">
          <Logo />

          <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex xl:gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative py-2 text-[13px] font-medium tracking-wide transition-colors",
                  isActive(link.href)
                    ? "text-chocolate"
                    : "text-charcoal/70 hover:text-chocolate",
                )}
              >
                {link.label}
                {isActive(link.href) && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-orange" />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <BookNowButton className="btn-primary hidden sm:inline-flex">
              Book an Appointment
            </BookNowButton>
            <BookNowButton className="btn-primary px-4 text-[13px] sm:hidden">
              Book
            </BookNowButton>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-beige text-chocolate transition-colors hover:bg-cream lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={
              reduceMotion ? { duration: 0 } : { duration: 0.3, ease: EDITORIAL_EASE }
            }
            className="fixed inset-0 z-[70] bg-cream lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile menu"
          >
            <div className="flex h-full flex-col">
              <div className="shell flex h-[72px] items-center justify-between">
                <Logo />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-chocolate/20 text-chocolate"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile navigation" className="shell flex-1 overflow-y-auto pt-6">
                <ul className="space-y-1">
                  {navLinks.map((link, index) => (
                    <motion.li
                      key={link.href}
                      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : {
                              delay: 0.08 + index * 0.04,
                              duration: 0.35,
                              ease: EDITORIAL_EASE,
                            }
                      }
                    >
                      <Link
                        href={link.href}
                        className={cn(
                          "flex items-center justify-between border-b border-chocolate/10 py-4 font-serif text-3xl",
                          isActive(link.href) ? "text-orange" : "text-chocolate",
                        )}
                      >
                        {link.label}
                        <ArrowUpRight className="h-5 w-5 opacity-40" aria-hidden="true" />
                      </Link>
                    </motion.li>
                  ))}
                </ul>

                <div className="mt-8 space-y-3">
                  <BookNowButton
                    className="btn-primary w-full"
                    onBeforeOpen={() => setOpen(false)}
                  >
                    Book an Appointment
                  </BookNowButton>
                  <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline w-full"
                  >
                    Chat on WhatsApp
                  </a>
                </div>

                <div className="mt-8 space-y-3 pb-10 text-sm text-charcoal/70">
                  <a href={`tel:${site.phoneTel}`} className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-orange" aria-hidden="true" />
                    {site.phoneDisplay}
                  </a>
                  <p className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-orange" aria-hidden="true" />
                    {site.address.line1}, {site.address.country}
                  </p>
                </div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
