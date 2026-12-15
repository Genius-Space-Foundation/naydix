"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Loader2,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { getService, services } from "@/lib/services";
import {
  bookingSettings,
  createBooking,
  getAvailability,
  isValidEmail,
  isValidName,
  isValidPhone,
  type AvailabilityResult,
} from "@/lib/booking";
import { formatDateLong, formatTime, toISODate, cn } from "@/lib/utils";
import { site, whatsappLink } from "@/lib/site";
import { EDITORIAL_EASE } from "@/lib/motion";
import { track } from "@/lib/analytics";

const steps = ["Service", "Date & Time", "Your Details", "Review"] as const;

export default function BookingWizard() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const reduceMotion = useReducedMotion();

  const initialService = useMemo(() => {
    const slug = searchParams.get("service");
    return slug && getService(slug)?.bookable ? slug : "";
  }, [searchParams]);

  const [step, setStep] = useState(0);
  const [serviceSlug, setServiceSlug] = useState(initialService);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [availability, setAvailability] = useState<AvailabilityResult | null>(null);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const today = useMemo(() => {
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    return now;
  }, []);
  const maxDate = useMemo(() => {
    const limit = new Date(today);
    limit.setDate(limit.getDate() + bookingSettings.maxDaysAhead);
    return limit;
  }, [today]);

  const [month, setMonth] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1),
  );

  const service = serviceSlug ? getService(serviceSlug) : undefined;

  useEffect(() => {
    track("booking_form_start", { service: initialService || "none" });
  }, [initialService]);

  useEffect(() => {
    if (!date) {
      setAvailability(null);
      return;
    }
    let cancelled = false;
    setLoadingSlots(true);
    getAvailability(date).then((result) => {
      if (cancelled) return;
      setAvailability(result);
      setLoadingSlots(false);
      setTime((current) => (result.slots.includes(current) ? current : ""));
    });
    return () => {
      cancelled = true;
    };
  }, [date]);

  const cells = useMemo(() => {
    const firstDay = new Date(month.getFullYear(), month.getMonth(), 1);
    const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    const list: Array<Date | null> = [];
    for (let i = 0; i < firstDay.getDay(); i += 1) list.push(null);
    for (let day = 1; day <= daysInMonth; day += 1) {
      list.push(new Date(month.getFullYear(), month.getMonth(), day));
    }
    return list;
  }, [month]);

  const isDayDisabled = (day: Date) => {
    if (day < today || day > maxDate) return true;
    return bookingSettings.businessHours[day.getDay()].closed;
  };

  const monthLabel = month.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  const canGoBackMonth =
    month.getFullYear() > today.getFullYear() ||
    (month.getFullYear() === today.getFullYear() && month.getMonth() > today.getMonth());
  const nextMonthStart = new Date(month.getFullYear(), month.getMonth() + 1, 1);
  const canGoNextMonth = nextMonthStart <= maxDate;

  const validateDetails = () => {
    const next: Record<string, string> = {};
    if (!isValidName(fullName)) next.fullName = "Enter your full name.";
    if (!isValidEmail(email)) next.email = "Enter a valid email address.";
    if (!isValidPhone(phone)) next.phone = "Enter a valid phone number, e.g. 054 045 8370.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const goNext = () => {
    setSubmitError("");
    if (step === 0) {
      if (!serviceSlug) {
        setErrors({ service: "Choose a service to continue." });
        return;
      }
      setErrors({});
      setStep(1);
      return;
    }
    if (step === 1) {
      if (!date || !time) {
        setErrors({ date: "Choose a date and a time to continue." });
        return;
      }
      setErrors({});
      setStep(2);
      return;
    }
    if (step === 2) {
      if (validateDetails()) setStep(3);
      return;
    }
  };

  const goBack = () => {
    setSubmitError("");
    setStep((current) => Math.max(0, current - 1));
  };

  const handleSubmit = async () => {
    if (submitting) return;
    setSubmitting(true);
    setSubmitError("");
    track("booking_form_submit", { service: serviceSlug });

    const result = await createBooking({
      serviceSlug,
      date,
      time,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      notes: notes.trim() || undefined,
    });

    if (result.ok) {
      track("booking_success", { service: serviceSlug, date, time });
      router.push(`/booking-confirmation?ref=${result.booking.reference}`);
      return;
    }

    setSubmitError(result.error);
    setSubmitting(false);
  };

  return (
    <div className="shell py-10 sm:py-14">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="eyebrow">Book an appointment</p>
            <h1 className="display mt-2 text-[36px] text-chocolate sm:text-[46px]">
              Reserve your visit
            </h1>
          </div>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline hidden sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Need help?
          </a>
        </div>

        <ol className="mt-8 grid grid-cols-4 gap-2" aria-label="Booking progress">
          {steps.map((label, index) => {
            const isDone = index < step;
            const isCurrent = index === step;
            return (
              <li key={label}>
                <button
                  type="button"
                  onClick={() => index < step && setStep(index)}
                  disabled={index > step}
                  aria-current={isCurrent ? "step" : undefined}
                  className="w-full text-left disabled:cursor-default"
                >
                  <span
                    className={cn(
                      "flex h-1 w-full rounded-full transition-colors",
                      isDone || isCurrent ? "bg-orange" : "bg-beige",
                    )}
                  />
                  <span
                    className={cn(
                      "mt-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest2 sm:text-xs",
                      isCurrent ? "text-chocolate" : isDone ? "text-orange" : "text-muted/70",
                    )}
                  >
                    {isDone ? (
                      <Check className="h-3 w-3" aria-hidden="true" />
                    ) : (
                      <span aria-hidden="true">{index + 1}.</span>
                    )}
                    <span className="hidden sm:inline">{label}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:gap-8">
          <div className="rounded-2xl border border-beige/70 bg-white p-5 sm:p-7">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={step}
                initial={reduceMotion ? undefined : { opacity: 0, x: 12 }}
                animate={reduceMotion ? undefined : { opacity: 1, x: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, x: -12 }}
                transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              >
                {step === 0 && (
                  <div>
                    <h2 className="font-serif text-[26px] text-chocolate">Choose a service</h2>
                    <p className="mt-1 text-sm text-charcoal/60">
                      Select the service you would like to book.
                    </p>

                    <div className="mt-5 space-y-3" role="radiogroup" aria-label="Service">
                      {services
                        .filter((item) => item.bookable)
                        .map((item) => {
                          const selected = serviceSlug === item.slug;
                          return (
                            <button
                              key={item.slug}
                              type="button"
                              role="radio"
                              aria-checked={selected}
                              onClick={() => {
                                setServiceSlug(item.slug);
                                setErrors({});
                              }}
                              className={cn(
                                "flex w-full items-center gap-4 rounded-xl border p-3 text-left transition-colors",
                                selected
                                  ? "border-orange bg-cream/60"
                                  : "border-beige hover:border-chocolate/30",
                              )}
                            >
                              <span className="relative h-16 w-14 shrink-0 overflow-hidden rounded-lg bg-sand">
                                <Image
                                  src={item.image}
                                  alt=""
                                  fill
                                  sizes="56px"
                                  className="object-cover"
                                />
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block text-sm font-semibold text-chocolate">
                                  {item.name}
                                </span>
                                <span className="mt-0.5 block truncate text-xs text-charcoal/60">
                                  {item.tagline}
                                </span>
                              </span>
                              <span
                                className={cn(
                                  "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border",
                                  selected
                                    ? "border-orange bg-orange text-white"
                                    : "border-beige",
                                )}
                                aria-hidden="true"
                              >
                                {selected && <Check className="h-3 w-3" />}
                              </span>
                            </button>
                          );
                        })}
                    </div>

                    <p className="mt-4 text-xs text-muted">
                      Looking for makeup products?{" "}
                      <Link href="/contact?service=makeup-products" className="underline">
                        Send a product enquiry
                      </Link>
                      .
                    </p>
                    {errors.service && (
                      <p role="alert" className="mt-3 text-sm text-orange-dark">
                        {errors.service}
                      </p>
                    )}
                  </div>
                )}

                {step === 1 && (
                  <div>
                    <h2 className="font-serif text-[26px] text-chocolate">Choose date and time</h2>
                    <p className="mt-1 text-sm text-charcoal/60">
                      Pick a day, then choose an available time.
                    </p>

                    <div className="mt-4 rounded-lg bg-sand/70 px-3 py-2 text-[11px] leading-relaxed text-muted">
                      Availability preview: times follow placeholder business hours until the
                      booking system is connected. Our team confirms every appointment.
                    </div>

                    <div className="mt-5 grid gap-6 md:grid-cols-2">
                      <div>
                        <div className="flex items-center justify-between">
                          <button
                            type="button"
                            onClick={() =>
                              setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))
                            }
                            disabled={!canGoBackMonth}
                            aria-label="Previous month"
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-beige text-chocolate disabled:opacity-30"
                          >
                            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                          </button>
                          <p className="text-sm font-semibold text-chocolate" aria-live="polite">
                            {monthLabel}
                          </p>
                          <button
                            type="button"
                            onClick={() =>
                              setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))
                            }
                            disabled={!canGoNextMonth}
                            aria-label="Next month"
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-beige text-chocolate disabled:opacity-30"
                          >
                            <ChevronRight className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="mt-3 grid grid-cols-7 gap-1 text-center text-[10px] font-semibold uppercase text-muted">
                          {["S", "M", "T", "W", "T", "F", "S"].map((day, index) => (
                            <span key={`${day}-${index}`} aria-hidden="true">
                              {day}
                            </span>
                          ))}
                        </div>
                        <div className="mt-1 grid grid-cols-7 gap-1">
                          {cells.map((cell, index) => {
                            if (!cell) return <span key={`empty-${index}`} />;
                            const iso = toISODate(cell);
                            const disabled = isDayDisabled(cell);
                            const selected = date === iso;
                            return (
                              <button
                                key={iso}
                                type="button"
                                disabled={disabled}
                                onClick={() => {
                                  setDate(iso);
                                  setErrors({});
                                }}
                                aria-pressed={selected}
                                aria-label={formatDateLong(iso)}
                                className={cn(
                                  "flex h-9 items-center justify-center rounded-lg text-[13px] transition-colors",
                                  selected
                                    ? "bg-chocolate font-semibold text-cream"
                                    : disabled
                                      ? "cursor-not-allowed text-muted/30"
                                      : "text-charcoal hover:bg-cream",
                                )}
                              >
                                {cell.getDate()}
                              </button>
                            );
                          })}
                        </div>
                        <p className="mt-3 text-[11px] text-muted">
                          Closed days and past dates cannot be selected.
                        </p>
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-chocolate">
                          {date ? formatDateLong(date) : "Select a date first"}
                        </p>

                        {loadingSlots && (
                          <div className="mt-4 flex items-center gap-2 text-sm text-muted">
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                            Checking available times...
                          </div>
                        )}

                        {!loadingSlots && date && availability && (
                          <>
                            {availability.slots.length > 0 ? (
                              <div className="mt-3 grid grid-cols-3 gap-2">
                                {availability.slots.map((slot) => (
                                  <button
                                    key={slot}
                                    type="button"
                                    onClick={() => {
                                      setTime(slot);
                                      setErrors({});
                                    }}
                                    aria-pressed={time === slot}
                                    className={cn(
                                      "min-h-[42px] rounded-lg border text-[13px] font-medium transition-colors",
                                      time === slot
                                        ? "border-orange bg-orange text-white"
                                        : "border-beige text-charcoal hover:border-chocolate/40",
                                    )}
                                  >
                                    {formatTime(slot)}
                                  </button>
                                ))}
                              </div>
                            ) : (
                              <p className="mt-3 rounded-lg bg-sand px-3 py-3 text-sm text-charcoal/70">
                                {availability.message ?? "No times are open on this day."}
                              </p>
                            )}
                          </>
                        )}

                        {!date && (
                          <p className="mt-3 text-sm text-charcoal/60">
                            Available times will appear here.
                          </p>
                        )}
                      </div>
                    </div>

                    {errors.date && (
                      <p role="alert" className="mt-4 text-sm text-orange-dark">
                        {errors.date}
                      </p>
                    )}
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <h2 className="font-serif text-[26px] text-chocolate">Your details</h2>
                    <p className="mt-1 text-sm text-charcoal/60">
                      We use these details to confirm your appointment.
                    </p>

                    <div className="mt-5 space-y-4">
                      <div>
                        <label htmlFor="fullName" className="label">
                          Full name
                        </label>
                        <input
                          id="fullName"
                          type="text"
                          value={fullName}
                          onChange={(event) => setFullName(event.target.value)}
                          autoComplete="name"
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={errors.fullName ? "fullName-error" : undefined}
                          className="field"
                          placeholder="e.g. Ama Mensah"
                        />
                        {errors.fullName && (
                          <p id="fullName-error" role="alert" className="mt-1.5 text-xs text-orange-dark">
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="email" className="label">
                            Email address
                          </label>
                          <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            autoComplete="email"
                            inputMode="email"
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? "email-error" : undefined}
                            className="field"
                            placeholder="you@example.com"
                          />
                          {errors.email && (
                            <p id="email-error" role="alert" className="mt-1.5 text-xs text-orange-dark">
                              {errors.email}
                            </p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="phone" className="label">
                            Phone number
                          </label>
                          <input
                            id="phone"
                            type="tel"
                            value={phone}
                            onChange={(event) => setPhone(event.target.value)}
                            autoComplete="tel"
                            inputMode="tel"
                            aria-invalid={Boolean(errors.phone)}
                            aria-describedby={errors.phone ? "phone-error" : undefined}
                            className="field"
                            placeholder="054 045 8370"
                          />
                          {errors.phone && (
                            <p id="phone-error" role="alert" className="mt-1.5 text-xs text-orange-dark">
                              {errors.phone}
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="notes" className="label">
                          Notes <span className="font-normal text-muted">(optional)</span>
                        </label>
                        <textarea
                          id="notes"
                          rows={3}
                          value={notes}
                          onChange={(event) => setNotes(event.target.value)}
                          className="field resize-y"
                          placeholder="Tell us about the look you want, or anything we should know."
                        />
                      </div>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div>
                    <h2 className="font-serif text-[26px] text-chocolate">Review your booking</h2>
                    <p className="mt-1 text-sm text-charcoal/60">
                      Check the details below before you send your request.
                    </p>

                    <dl className="mt-5 divide-y divide-beige/70 rounded-xl border border-beige/70">
                      {[
                        { label: "Service", value: service?.name ?? "—" },
                        { label: "Date", value: date ? formatDateLong(date) : "—" },
                        { label: "Time", value: time ? formatTime(time) : "—" },
                        { label: "Name", value: fullName || "—" },
                        { label: "Email", value: email || "—" },
                        { label: "Phone", value: phone || "—" },
                        { label: "Notes", value: notes || "None" },
                      ].map((row) => (
                        <div key={row.label} className="flex gap-4 px-4 py-3 text-sm">
                          <dt className="w-20 shrink-0 text-muted">{row.label}</dt>
                          <dd className="min-w-0 flex-1 break-words text-charcoal">{row.value}</dd>
                        </div>
                      ))}
                    </dl>

                    <p className="mt-4 text-xs leading-relaxed text-muted">
                      Prices and appointment length are confirmed by our team before your visit.
                      Your booking is a request until we confirm it.
                    </p>

                    {submitError && (
                      <p role="alert" className="mt-4 rounded-lg bg-orange/10 px-4 py-3 text-sm text-orange-dark">
                        {submitError}
                      </p>
                    )}

                    <button
                      type="button"
                      onClick={handleSubmit}
                      disabled={submitting}
                      className="btn-primary mt-5 w-full"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          Sending request...
                        </>
                      ) : (
                        "Confirm Booking Request"
                      )}
                    </button>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="mt-7 flex items-center justify-between gap-3 border-t border-beige/70 pt-5">
              <button
                type="button"
                onClick={goBack}
                disabled={step === 0}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-chocolate disabled:opacity-30"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back
              </button>

              {step < 3 && (
                <button type="button" onClick={goNext} className="btn-primary">
                  Continue
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl bg-chocolate p-5 text-cream sm:p-6">
              <p className="text-[11px] font-semibold uppercase tracking-widest2 text-cream/50">
                Your appointment
              </p>

              {service ? (
                <div className="mt-4 flex items-center gap-3">
                  <span className="relative h-16 w-14 shrink-0 overflow-hidden rounded-lg">
                    <Image
                      src={service.image}
                      alt=""
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </span>
                  <div>
                    <p className="font-serif text-xl leading-tight">{service.name}</p>
                    <p className="text-xs text-cream/60">{service.category}</p>
                  </div>
                </div>
              ) : (
                <p className="mt-4 text-sm text-cream/60">No service selected yet.</p>
              )}

              <div className="mt-5 space-y-3 border-t border-cream/15 pt-4 text-sm">
                <p className="flex items-start gap-2 text-cream/80">
                  <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                  {date ? formatDateLong(date) : "Date not selected"}
                </p>
                <p className="flex items-start gap-2 text-cream/80">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                  {time ? formatTime(time) : "Time not selected"}
                </p>
                <p className="flex items-start gap-2 text-cream/80">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                  {site.address.line1}, {site.address.country}
                </p>
              </div>

              <p className="mt-5 border-t border-cream/15 pt-4 text-xs leading-relaxed text-cream/50">
                Booking requests are saved in this browser until the booking backend is connected.
                Our team confirms every appointment.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
