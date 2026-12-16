"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Home,
  Loader2,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { getService, services, type Service } from "@/lib/services";
import {
  bookingSettings,
  createBooking,
  getAvailability,
  isValidEmail,
  isValidName,
  isValidPhone,
  type AppointmentLocation,
  type AvailabilityResult,
} from "@/lib/booking";
import { formatDateLong, formatTime, toISODate, cn } from "@/lib/utils";
import { site, whatsappLink } from "@/lib/site";
import { EDITORIAL_EASE } from "@/lib/motion";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { track } from "@/lib/analytics";

const steps = ["Services", "Date & Time", "Your Details", "Review"] as const;

export default function BookingWizard({
  variant = "page",
  initialServiceSlug,
  onClose,
}: {
  variant?: "page" | "drawer";
  initialServiceSlug?: string;
  onClose?: () => void;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const reduceMotion = useReducedMotion();
  const isDrawer = variant === "drawer";

  const initialServices = useMemo(() => {
    const source = isDrawer ? (initialServiceSlug ?? "") : (searchParams.get("service") ?? "");
    const slugs = source
      .split(",")
      .map((slug) => slug.trim())
      .filter((slug) => Boolean(getService(slug)?.bookable));
    return Array.from(new Set(slugs));
  }, [isDrawer, initialServiceSlug, searchParams]);
  const initialKey = initialServices.join(",");

  const [step, setStep] = useState(0);
  const [serviceSlugs, setServiceSlugs] = useState<string[]>(initialServices);
  const [locationType, setLocationType] = useState<AppointmentLocation>("studio");
  const [address, setAddress] = useState("");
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

  const selectedServices = useMemo(
    () =>
      serviceSlugs
        .map((slug) => getService(slug))
        .filter((item): item is Service => Boolean(item)),
    [serviceSlugs],
  );

  useEffect(() => {
    track("booking_form_start", {
      service: initialKey || "none",
      source: isDrawer ? "drawer" : "page",
    });
  }, [initialKey, isDrawer]);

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

  const toggleService = (slug: string) => {
    setServiceSlugs((current) =>
      current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug],
    );
    setErrors({});
  };

  const validateDetails = () => {
    const next: Record<string, string> = {};
    if (!isValidName(fullName)) next.fullName = "Enter your full name.";
    if (!isValidEmail(email)) next.email = "Enter a valid email address.";
    if (!isValidPhone(phone)) next.phone = "Enter a valid phone number, e.g. 054 045 8370.";
    if (locationType === "home" && address.trim().length < 5) {
      next.address = "Enter your home address so we can plan the visit.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const goNext = () => {
    setSubmitError("");
    if (step === 0) {
      if (serviceSlugs.length === 0) {
        setErrors({ service: "Choose at least one service to continue." });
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
    track("booking_form_submit", {
      service: serviceSlugs.join(","),
      location: locationType,
    });

    const result = await createBooking({
      serviceSlugs,
      date,
      time,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      notes: notes.trim() || undefined,
      locationType,
      address: locationType === "home" ? address.trim() : undefined,
    });

    if (result.ok) {
      track("booking_success", {
        service: serviceSlugs.join(","),
        date,
        time,
        location: locationType,
      });
      if (isDrawer) onClose?.();
      router.push(`/booking-confirmation?ref=${result.booking.reference}`);
      return;
    }

    setSubmitError(result.error);
    setSubmitting(false);
  };

  const reviewRows = [
    {
      label: "Services",
      value: selectedServices.length > 0 ? selectedServices.map((item) => item.name).join("\n") : "—",
    },
    { label: "Appointment", value: locationType === "home" ? "Home service" : "At the studio" },
    ...(locationType === "home" ? [{ label: "Address", value: address.trim() || "—" }] : []),
    { label: "Date", value: date ? formatDateLong(date) : "—" },
    { label: "Time", value: time ? formatTime(time) : "—" },
    { label: "Name", value: fullName || "—" },
    { label: "Email", value: email || "—" },
    { label: "Phone", value: phone || "—" },
    { label: "Notes", value: notes || "None" },
  ];

  return (
    <div className={isDrawer ? "px-5 pb-10 pt-5 sm:px-7 sm:pt-6" : "shell py-10 sm:py-14"}>
      <div className={isDrawer ? "" : "mx-auto max-w-5xl"}>
        {!isDrawer && (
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
        )}

        <ol
          className={cn("grid grid-cols-4 gap-2", !isDrawer && "mt-8")}
          aria-label="Booking progress"
        >
          {steps.map((label, index) => {
            const isDone = index < step;
            const isCurrent = index === step;
            return (
              <li key={label}>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitError("");
                    setStep(index);
                  }}
                  disabled={index >= step}
                  aria-current={isCurrent ? "step" : undefined}
                  aria-label={`Step ${index + 1} of ${steps.length}: ${label}${
                    isDone ? " (completed)" : ""
                  }`}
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

        <div
          className={cn(
            "grid grid-cols-1 gap-6",
            isDrawer ? "mt-6" : "mt-8 lg:grid-cols-[1.5fr_1fr] lg:gap-8",
          )}
        >
          <div
            className={cn(
              "rounded-2xl border border-beige/70 bg-white",
              isDrawer ? "p-4 sm:p-6" : "p-5 sm:p-7",
            )}
          >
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
                    <h2 className="font-serif text-[26px] text-chocolate">Choose your services</h2>
                    <p className="mt-1 text-sm text-charcoal/60">
                      Select one or more services. We also offer training in every service we
                      provide.
                    </p>

                    <div className="mt-5 space-y-3" role="group" aria-label="Services">
                      {services
                        .filter((item) => item.bookable)
                        .map((item) => {
                          const selected = serviceSlugs.includes(item.slug);
                          return (
                            <button
                              key={item.slug}
                              type="button"
                              role="checkbox"
                              aria-checked={selected}
                              onClick={() => toggleService(item.slug)}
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
                                  "flex h-5 w-5 shrink-0 items-center justify-center rounded-md border",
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

                    <p className="mt-4 text-xs font-medium text-muted" aria-live="polite">
                      {selectedServices.length === 0
                        ? "No services selected yet."
                        : `${selectedServices.length} ${
                            selectedServices.length === 1 ? "service" : "services"
                          } selected. You can choose more than one.`}
                    </p>

                    <p className="mt-2 text-xs text-muted">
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

                    <div className={cn("mt-5 grid gap-6", !isDrawer && "md:grid-cols-2")}>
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

                      <fieldset>
                        <legend className="label">Where should we meet?</legend>
                        <div className="grid gap-3 sm:grid-cols-2">
                          <button
                            type="button"
                            onClick={() => {
                              setLocationType("studio");
                              setErrors({});
                            }}
                            aria-pressed={locationType === "studio"}
                            className={cn(
                              "flex items-start gap-3 rounded-xl border p-3.5 text-left transition-colors",
                              locationType === "studio"
                                ? "border-orange bg-cream/60"
                                : "border-beige hover:border-chocolate/30",
                            )}
                          >
                            <span
                              className={cn(
                                "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                                locationType === "studio"
                                  ? "bg-orange text-white"
                                  : "bg-cream text-orange",
                              )}
                              aria-hidden="true"
                            >
                              <MapPin className="h-4 w-4" />
                            </span>
                            <span className="min-w-0">
                              <span className="block text-sm font-semibold text-chocolate">
                                At the studio
                              </span>
                              <span className="mt-0.5 block text-xs leading-relaxed text-charcoal/60">
                                {site.address.line1}
                              </span>
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setLocationType("home");
                              setErrors({});
                            }}
                            aria-pressed={locationType === "home"}
                            className={cn(
                              "flex items-start gap-3 rounded-xl border p-3.5 text-left transition-colors",
                              locationType === "home"
                                ? "border-orange bg-cream/60"
                                : "border-beige hover:border-chocolate/30",
                            )}
                          >
                            <span
                              className={cn(
                                "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                                locationType === "home"
                                  ? "bg-orange text-white"
                                  : "bg-cream text-orange",
                              )}
                              aria-hidden="true"
                            >
                              <Home className="h-4 w-4" />
                            </span>
                            <span className="min-w-0">
                              <span className="block text-sm font-semibold text-chocolate">
                                Home service
                              </span>
                              <span className="mt-0.5 block text-xs leading-relaxed text-charcoal/60">
                                We travel to you
                              </span>
                            </span>
                          </button>
                        </div>

                        {locationType === "home" && (
                          <div className="mt-4">
                            <label htmlFor="address" className="label">
                              Home address
                            </label>
                            <textarea
                              id="address"
                              rows={2}
                              value={address}
                              onChange={(event) => setAddress(event.target.value)}
                              aria-invalid={Boolean(errors.address)}
                              aria-describedby={errors.address ? "address-error" : "address-help"}
                              className="field resize-y"
                              placeholder="House or landmark, street, area, town"
                            />
                            {errors.address ? (
                              <p id="address-error" role="alert" className="mt-1.5 text-xs text-orange-dark">
                                {errors.address}
                              </p>
                            ) : (
                              <p id="address-help" className="mt-1.5 text-xs leading-relaxed text-muted">
                                Share where you want the appointment. We confirm the travel details
                                with you before the visit.
                              </p>
                            )}
                          </div>
                        )}
                      </fieldset>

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
                          placeholder="Tell us about the look you want, the training you need, or anything we should know."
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
                      {reviewRows.map((row) => (
                        <div key={row.label} className="flex gap-4 px-4 py-3 text-sm">
                          <dt className="w-20 shrink-0 text-muted">{row.label}</dt>
                          <dd className="min-w-0 flex-1 whitespace-pre-line break-words text-charcoal">
                            {row.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <p className="mt-4 text-xs leading-relaxed text-muted">
                      Prices, appointment length and travel details are confirmed by our team before
                      your visit. Your booking is a request until we confirm it.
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

          <aside className={cn(!isDrawer && "lg:sticky lg:top-28 lg:self-start")}>
            <div className="rounded-2xl bg-chocolate p-5 text-cream sm:p-6">
              <p className="text-[11px] font-semibold uppercase tracking-widest2 text-cream/50">
                Your appointment
              </p>

              {selectedServices.length > 0 ? (
                <div className="mt-4 space-y-3">
                  {selectedServices.map((item) => (
                    <div key={item.slug} className="flex items-center gap-3">
                      <span className="relative h-16 w-14 shrink-0 overflow-hidden rounded-lg">
                        <Image
                          src={item.image}
                          alt=""
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </span>
                      <div className="min-w-0">
                        <p className="font-serif text-xl leading-tight">{item.name}</p>
                        <p className="text-xs text-cream/60">{item.category}</p>
                      </div>
                    </div>
                  ))}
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
                <p className="flex items-start gap-2 break-words text-cream/80">
                  {locationType === "home" ? (
                    <Home className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                  ) : (
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                  )}
                  <span className="min-w-0">
                    {locationType === "home"
                      ? address.trim()
                        ? `Home service · ${address.trim()}`
                        : "Home service · address not added"
                      : `${site.address.line1}, ${site.address.country}`}
                  </span>
                </p>
              </div>

              {isDrawer && (
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex text-xs font-semibold text-cream underline decoration-cream/30 underline-offset-4 hover:decoration-cream"
                >
                  Need help? Message us on WhatsApp
                </a>
              )}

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
