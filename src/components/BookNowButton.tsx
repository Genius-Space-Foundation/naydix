"use client";

import type { ReactNode } from "react";
import { useBookingDrawer } from "./BookingDrawerContext";

/**
 * Booking call to action. Opens the slide-over drawer and can preselect one
 * service. The full /book-appointment page still works as a direct URL.
 */
export default function BookNowButton({
  children,
  className,
  serviceSlug,
  onBeforeOpen,
  ariaLabel,
}: {
  children: ReactNode;
  className?: string;
  serviceSlug?: string;
  onBeforeOpen?: () => void;
  ariaLabel?: string;
}) {
  const { openBooking } = useBookingDrawer();

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      onClick={() => {
        onBeforeOpen?.();
        openBooking(serviceSlug);
      }}
      className={className}
    >
      {children}
    </button>
  );
}
