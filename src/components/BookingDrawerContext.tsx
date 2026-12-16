"use client";

import { createContext, useContext } from "react";

export interface BookingDrawerContextValue {
  openBooking: (serviceSlug?: string) => void;
}

export const BookingDrawerContext = createContext<BookingDrawerContextValue | null>(null);

export function useBookingDrawer(): BookingDrawerContextValue {
  const context = useContext(BookingDrawerContext);
  if (!context) {
    throw new Error("useBookingDrawer must be used inside BookingDrawerProvider.");
  }
  return context;
}
