/**
 * Analytics helper.
 *
 * Events are pushed to window.dataLayer when Google Analytics is configured
 * with NEXT_PUBLIC_GA_ID. Without that variable nothing is sent.
 */
type AnalyticsEvent =
  | "booking_cta_click"
  | "service_view"
  | "service_search"
  | "booking_form_start"
  | "booking_form_submit"
  | "booking_success"
  | "whatsapp_click"
  | "phone_click"
  | "directions_click"
  | "contact_enquiry";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function track(event: AnalyticsEvent, params: Record<string, unknown> = {}): void {
  if (typeof window === "undefined") return;
  if (!process.env.NEXT_PUBLIC_GA_ID) return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event, ...params });
  window.gtag?.("event", event, params);
}
