import type { Metadata } from "next";
import { Suspense } from "react";
import BookingWizard from "@/components/BookingWizard";

export const metadata: Metadata = {
  title: "Book an Appointment | Beauty Services in Ho",
  description:
    "Book makeup, nails, brows, wig or bridal hair services at NayDix Lit Makeover in Ho, Ghana. Choose a service, date and time.",
  alternates: { canonical: "/book-appointment" },
  openGraph: {
    title: "Book an Appointment | NayDix Lit Makeover",
    description: "Reserve your beauty appointment in Ho, Ghana.",
    url: "/book-appointment",
  },
};

export default function BookAppointmentPage() {
  return (
    <section className="bg-cream/60">
      <Suspense
        fallback={
          <div className="shell py-16">
            <div className="mx-auto h-[420px] max-w-5xl animate-pulse rounded-2xl bg-white/70" />
          </div>
        }
      >
        <BookingWizard />
      </Suspense>
    </section>
  );
}
