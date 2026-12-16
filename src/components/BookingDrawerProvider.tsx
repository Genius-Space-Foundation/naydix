"use client";

import {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2, X } from "lucide-react";
import BookingWizard from "./BookingWizard";
import { BookingDrawerContext } from "./BookingDrawerContext";
import { getService } from "@/lib/services";
import { drawerTransition } from "@/lib/motion";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { track } from "@/lib/analytics";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Owns the single slide-over booking drawer and exposes openBooking() to every
 * booking button. The drawer renders the same BookingWizard as /book-appointment.
 */
export default function BookingDrawerProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [initialService, setInitialService] = useState<string | undefined>(undefined);

  const panelRef = useRef<HTMLDivElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  const openBooking = useCallback((serviceSlug?: string) => {
    const validSlug = serviceSlug && getService(serviceSlug)?.bookable ? serviceSlug : undefined;
    setInitialService(validSlug);
    setOpen(true);
    track("booking_cta_click", { service: validSlug ?? "none", source: "drawer" });
  }, []);

  const closeBooking = useCallback(() => {
    setOpen(false);
  }, []);

  const contextValue = useMemo(() => ({ openBooking }), [openBooking]);

  // Close when the route changes, for example after a booking is sent.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock page scroll while the drawer is open.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  // Focus handling, Escape to close, and a simple Tab trap inside the drawer.
  useEffect(() => {
    if (!open) return;
    restoreFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const timer = window.setTimeout(
      () => {
        const panel = panelRef.current;
        const closeButton = panel?.querySelector<HTMLElement>("[data-drawer-close]");
        (closeButton ?? panel)?.focus();
      },
      reduceMotion ? 0 : 80,
    );

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;

      const panel = panelRef.current;
      if (!panel) return;
      const focusable = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (element) => element.offsetParent !== null,
      );
      if (focusable.length === 0) {
        event.preventDefault();
        panel.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || !panel.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !panel.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKeyDown);
      restoreFocusRef.current?.focus();
    };
  }, [open, reduceMotion]);

  return (
    <BookingDrawerContext.Provider value={contextValue}>
      {children}

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[80]" data-booking-drawer-root="">
            <motion.div
              data-drawer-backdrop=""
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduceMotion ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0 }}
              transition={reduceMotion ? { duration: 0 } : drawerTransition}
              onClick={closeBooking}
              className="absolute inset-0 bg-chocolate/45 backdrop-blur-[2px]"
              aria-hidden="true"
            />

            <motion.aside
              ref={panelRef}
              data-booking-drawer=""
              role="dialog"
              aria-modal="true"
              aria-labelledby="booking-drawer-title"
              tabIndex={-1}
              initial={reduceMotion ? false : { x: "100%" }}
              animate={{ x: 0 }}
              exit={
                reduceMotion
                  ? { opacity: 0, transition: { duration: 0 } }
                  : { x: "100%", transition: drawerTransition }
              }
              transition={reduceMotion ? { duration: 0 } : drawerTransition}
              className="absolute right-0 top-0 flex h-[100dvh] w-full max-w-full flex-col border-l border-chocolate/10 bg-cream outline-none sm:max-w-[580px]"
            >
              <div className="flex shrink-0 items-center justify-between gap-4 border-b border-beige bg-cream px-5 py-4 sm:px-7">
                <h2
                  id="booking-drawer-title"
                  className="font-serif text-[26px] font-medium leading-none text-chocolate"
                >
                  Book an appointment
                </h2>
                <button
                  type="button"
                  data-drawer-close=""
                  onClick={closeBooking}
                  aria-label="Close booking"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-chocolate/20 text-chocolate transition-colors hover:bg-white"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div
                data-drawer-scroll=""
                className="min-h-0 flex-1 overflow-y-auto overscroll-contain"
              >
                <Suspense
                  fallback={
                    <div className="flex items-center gap-2 px-5 py-10 text-sm text-muted sm:px-7">
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Loading booking form...
                    </div>
                  }
                >
                  <BookingWizard
                    variant="drawer"
                    initialServiceSlug={initialService}
                    onClose={closeBooking}
                  />
                </Suspense>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </BookingDrawerContext.Provider>
  );
}
