"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CalendarDays, Check, Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import {
  getBookingByReference,
  getBookingLocation,
  getBookingServiceSlugs,
  type Booking,
} from "@/lib/booking";
import { getService } from "@/lib/services";
import { formatDateLong, formatTime } from "@/lib/utils";
import { site, whatsappLink } from "@/lib/site";
import BookNowButton from "@/components/BookNowButton";

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const reference = searchParams.get("ref") ?? "";
  const [booking, setBooking] = useState<Booking | null | undefined>(undefined);

  useEffect(() => {
    if (!reference) {
      setBooking(null);
      return;
    }
    setBooking(getBookingByReference(reference) ?? null);
  }, [reference]);

  if (booking === undefined) {
    return (
      <div className="shell py-20">
        <div className="mx-auto h-64 max-w-xl animate-pulse rounded-2xl bg-white" />
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="shell py-20 text-center">
        <p className="eyebrow">Booking</p>
        <h1 className="display mt-3 text-[36px] text-chocolate sm:text-[44px]">
          We could not find that booking
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-charcoal/70">
          The reference may be wrong, or the booking was made in another browser. Send us a message
          and we will check for you.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <BookNowButton className="btn-primary">Book an Appointment</BookNowButton>
          <a
            href={whatsappLink("Hello NayDix Lit Makeover. I would like to check my booking.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            Ask on WhatsApp
          </a>
        </div>
      </div>
    );
  }

  const bookedServices = getBookingServiceSlugs(booking).map((slug) => ({
    slug,
    service: getService(slug),
  }));
  const serviceNames =
    bookedServices.length > 0
      ? bookedServices.map((item) => item.service?.name ?? item.slug).join(", ")
      : "—";
  const isHomeService = getBookingLocation(booking.locationType) === "home";

  return (
    <div className="shell py-12 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <div className="rounded-2xl border border-beige/70 bg-white p-6 sm:p-10">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-cream text-orange">
            <Check className="h-6 w-6" aria-hidden="true" />
          </span>
          <p className="eyebrow mt-6">Booking request received</p>
          <h1 className="display mt-2 text-[36px] text-chocolate sm:text-[44px]">
            Thank you, {booking.fullName.split(" ")[0]}.
          </h1>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-charcoal/70">
            Your appointment request has been saved. Our team will confirm your booking and contact
            you on {booking.phone} or {booking.email}.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3 rounded-xl bg-sand px-4 py-3">
            <span className="text-[11px] font-semibold uppercase tracking-widest2 text-muted">
              Reference
            </span>
            <span className="font-mono text-sm font-semibold text-chocolate">
              {booking.reference}
            </span>
            <span className="ml-auto rounded-full bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-widest2 text-orange">
              {booking.status}
            </span>
          </div>

          <dl className="mt-6 divide-y divide-beige/70 border-y border-beige/70">
            {[
              { label: "Services", value: serviceNames },
              { label: "Appointment", value: isHomeService ? "Home service" : "At the studio" },
              ...(isHomeService && booking.address
                ? [{ label: "Address", value: booking.address }]
                : []),
              { label: "Date", value: formatDateLong(booking.date) },
              { label: "Time", value: formatTime(booking.time) },
              { label: "Name", value: booking.fullName },
              { label: "Email", value: booking.email },
              { label: "Phone", value: booking.phone },
              ...(booking.notes ? [{ label: "Notes", value: booking.notes }] : []),
            ].map((row) => (
              <div key={row.label} className="flex gap-4 py-3 text-sm">
                <dt className="w-20 shrink-0 text-muted">{row.label}</dt>
                <dd className="min-w-0 flex-1 break-words text-charcoal">{row.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-beige/70 p-4">
              <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest2 text-muted">
                <MapPin className="h-3.5 w-3.5 text-orange" aria-hidden="true" />
                {isHomeService ? "Your appointment location" : "Where to find us"}
              </p>
              {isHomeService ? (
                <>
                  <p className="mt-2 text-sm text-charcoal">
                    Home service
                    {booking.address && (
                      <>
                        <br />
                        <span className="text-charcoal/75">{booking.address}</span>
                      </>
                    )}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    We travel to you. Message us if you need to update the address.
                  </p>
                </>
              ) : (
                <>
                  <p className="mt-2 text-sm text-charcoal">
                    {site.address.line1}
                    <br />
                    {site.address.country}
                  </p>
                  <a
                    href={site.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-xs font-semibold text-orange underline underline-offset-4"
                  >
                    Get directions
                  </a>
                </>
              )}
            </div>
            <div className="rounded-xl border border-beige/70 p-4">
              <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest2 text-muted">
                <CalendarDays className="h-3.5 w-3.5 text-orange" aria-hidden="true" />
                Next steps
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-charcoal/75">
                <li>1. We check availability.</li>
                <li>2. We confirm by phone or email.</li>
                <li>
                  3. {isHomeService ? "We travel to your address." : "You visit us at your booked time."}
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={whatsappLink(
                `Hello NayDix Lit Makeover. My booking reference is ${booking.reference}.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Message Us on WhatsApp
            </a>
            <a href={`tel:${site.phoneTel}`} className="btn-outline">
              <Phone className="h-4 w-4" aria-hidden="true" />
              {site.phoneDisplay}
            </a>
          </div>

          <p className="mt-6 flex items-start gap-2 text-xs leading-relaxed text-muted">
            <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            This booking is saved in this browser only. Email and WhatsApp confirmations will start
            once the booking backend is connected.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm">
          <Link href="/services" className="font-semibold text-chocolate underline underline-offset-4">
            Explore more services
          </Link>
          <Link href="/" className="font-semibold text-chocolate underline underline-offset-4">
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function BookingConfirmationPage() {
  return (
    <section className="bg-cream/60">
      <Suspense
        fallback={
          <div className="shell py-20">
            <div className="mx-auto h-64 max-w-xl animate-pulse rounded-2xl bg-white" />
          </div>
        }
      >
        <ConfirmationContent />
      </Suspense>
    </section>
  );
}
