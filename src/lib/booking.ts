import { getService } from "./services";

export type BookingStatus =
  | "Pending"
  | "Confirmed"
  | "Completed"
  | "Cancelled"
  | "Rescheduled"
  | "No-show";

export type AppointmentLocation = "studio" | "home";

export interface BookingInput {
  serviceSlugs: string[];
  date: string;
  time: string;
  fullName: string;
  email: string;
  phone: string;
  notes?: string;
  locationType: AppointmentLocation;
  address?: string;
}

export interface Booking extends Omit<BookingInput, "serviceSlugs"> {
  /** First selected service. Kept so older bookings and links stay valid. */
  serviceSlug: string;
  serviceSlugs: string[];
  reference: string;
  status: BookingStatus;
  createdAt: string;
}

/** Reads the service list from new and older stored bookings. */
export function getBookingServiceSlugs(
  booking: Pick<Booking, "serviceSlug"> & { serviceSlugs?: string[] },
): string[] {
  const slugs =
    Array.isArray(booking.serviceSlugs) && booking.serviceSlugs.length > 0
      ? booking.serviceSlugs
      : booking.serviceSlug
        ? [booking.serviceSlug]
        : [];
  return Array.from(new Set(slugs.filter(Boolean)));
}

export function getBookingLocation(locationType?: AppointmentLocation): AppointmentLocation {
  return locationType === "home" ? "home" : "studio";
}

export interface AvailabilityResult {
  date: string;
  closed: boolean;
  slots: string[];
  message?: string;
}

/**
 * Placeholder scheduling settings.
 *
 * These values are NOT verified NayDix business hours. They exist so the
 * booking UI can be built and tested. The admin dashboard will own these
 * settings, and the backend will return real availability.
 */
export const bookingSettings = {
  timezone: "Africa/Accra",
  slotIntervalMinutes: 60,
  defaultServiceMinutes: 60,
  bufferMinutes: 15,
  leadTimeHours: 2,
  maxDaysAhead: 60,
  businessHours: [
    { day: 0, label: "Sunday", closed: true, open: "09:00", close: "18:00" },
    { day: 1, label: "Monday", closed: false, open: "09:00", close: "18:00" },
    { day: 2, label: "Tuesday", closed: false, open: "09:00", close: "18:00" },
    { day: 3, label: "Wednesday", closed: false, open: "09:00", close: "18:00" },
    { day: 4, label: "Thursday", closed: false, open: "09:00", close: "18:00" },
    { day: 5, label: "Friday", closed: false, open: "09:00", close: "18:00" },
    { day: 6, label: "Saturday", closed: false, open: "09:00", close: "18:00" },
  ],
} as const;

const STORAGE_KEY = "naydix.bookings.v1";

function minutesFromTime(time: string): number {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function timeFromMinutes(total: number): string {
  const hours = Math.floor(total / 60);
  const minutes = total % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function getStoredBookings(): Booking[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Booking[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveBookings(bookings: Booking[]): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
}

export function getBookingByReference(reference: string): Booking | undefined {
  return getStoredBookings().find(
    (booking) => booking.reference.toLowerCase() === reference.toLowerCase(),
  );
}

/**
 * Returns the times that can be booked for a date.
 *
 * TODO(backend): replace with GET /api/availability?date=...&service=...
 * The backend must apply real business hours, staff availability, buffers,
 * holidays and existing appointments.
 */
export async function getAvailability(dateISO: string): Promise<AvailabilityResult> {
  await delay(220);

  const date = new Date(`${dateISO}T12:00:00`);
  if (Number.isNaN(date.getTime())) {
    return { date: dateISO, closed: true, slots: [], message: "Choose a valid date." };
  }

  const today = new Date();
  const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const startOfDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const daysAhead = Math.round(
    (startOfDate.getTime() - startOfToday.getTime()) / (1000 * 60 * 60 * 24),
  );

  if (daysAhead < 0) {
    return { date: dateISO, closed: true, slots: [], message: "This date has passed." };
  }
  if (daysAhead > bookingSettings.maxDaysAhead) {
    return {
      date: dateISO,
      closed: true,
      slots: [],
      message: `Bookings open up to ${bookingSettings.maxDaysAhead} days ahead.`,
    };
  }

  const hours = bookingSettings.businessHours[date.getDay()];
  if (hours.closed) {
    return {
      date: dateISO,
      closed: true,
      slots: [],
      message: `We are closed on ${hours.label}. Choose another day.`,
    };
  }

  const openMinutes = minutesFromTime(hours.open);
  const closeMinutes = minutesFromTime(hours.close);
  const duration = bookingSettings.defaultServiceMinutes + bookingSettings.bufferMinutes;

  const taken = new Set(
    getStoredBookings()
      .filter(
        (booking) =>
          booking.date === dateISO &&
          booking.status !== "Cancelled" &&
          booking.status !== "No-show",
      )
      .map((booking) => booking.time),
  );

  const earliest = new Date(today.getTime() + bookingSettings.leadTimeHours * 60 * 60 * 1000);
  const slots: string[] = [];

  for (let start = openMinutes; start + duration <= closeMinutes; start += bookingSettings.slotIntervalMinutes) {
    const slotTime = timeFromMinutes(start);
    if (taken.has(slotTime)) continue;
    const slotDate = new Date(`${dateISO}T${slotTime}:00`);
    if (slotDate.getTime() < earliest.getTime()) continue;
    slots.push(slotTime);
  }

  if (slots.length === 0) {
    return {
      date: dateISO,
      closed: false,
      slots: [],
      message: "No times are open on this day. Please choose another date.",
    };
  }

  return { date: dateISO, closed: false, slots };
}

export function normalizePhone(phone: string): string {
  const cleaned = phone.replace(/[\s()-]/g, "");
  if (cleaned.startsWith("+233")) return `+${cleaned.slice(1)}`;
  if (cleaned.startsWith("233") && cleaned.length === 12) return `+${cleaned}`;
  if (cleaned.startsWith("0") && cleaned.length === 10) return `+233${cleaned.slice(1)}`;
  return cleaned;
}

export function isValidPhone(phone: string): boolean {
  const normalized = normalizePhone(phone);
  if (/^\+233\d{9}$/.test(normalized)) return true;
  return /^\+[1-9]\d{7,14}$/.test(normalized);
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function isValidName(name: string): boolean {
  return name.trim().length >= 2;
}

function createReference(): string {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const random = Math.random().toString(36).toUpperCase().slice(2, 5);
  return `NDX-${stamp}${random}`;
}

export type CreateBookingResult =
  | { ok: true; booking: Booking }
  | { ok: false; error: string };

/**
 * Creates a booking request.
 *
 * TODO(backend): replace with POST /api/bookings. The backend must validate
 * availability again inside a transaction and prevent duplicate slots.
 */
export async function createBooking(input: BookingInput): Promise<CreateBookingResult> {
  await delay(600);

  if (!isValidName(input.fullName)) {
    return { ok: false, error: "Enter your full name." };
  }
  if (!isValidEmail(input.email)) {
    return { ok: false, error: "Enter a valid email address." };
  }
  if (!isValidPhone(input.phone)) {
    return { ok: false, error: "Enter a valid phone number." };
  }
  const serviceSlugs = Array.from(new Set(input.serviceSlugs ?? [])).filter((slug) =>
    Boolean(getService(slug)?.bookable),
  );
  if (serviceSlugs.length === 0 || !input.date || !input.time) {
    return { ok: false, error: "Choose at least one service, a date and a time." };
  }

  const locationType: AppointmentLocation = input.locationType === "home" ? "home" : "studio";
  const address = input.address?.trim();
  if (locationType === "home" && (!address || address.length < 5)) {
    return { ok: false, error: "Enter your home address for the home service." };
  }

  const availability = await getAvailability(input.date);
  if (!availability.slots.includes(input.time)) {
    return {
      ok: false,
      error: "That time is no longer available. Please choose another time.",
    };
  }

  const bookings = getStoredBookings();
  const phone = normalizePhone(input.phone);
  const duplicate = bookings.find(
    (booking) =>
      booking.date === input.date &&
      booking.time === input.time &&
      normalizePhone(booking.phone) === phone &&
      booking.status !== "Cancelled",
  );
  if (duplicate) {
    return {
      ok: false,
      error: `You already have a request for this time (${duplicate.reference}).`,
    };
  }

  const booking: Booking = {
    serviceSlug: serviceSlugs[0],
    serviceSlugs,
    date: input.date,
    time: input.time,
    fullName: input.fullName,
    email: input.email,
    phone,
    notes: input.notes,
    locationType,
    ...(locationType === "home" ? { address } : {}),
    reference: createReference(),
    status: "Pending",
    createdAt: new Date().toISOString(),
  };

  saveBookings([booking, ...bookings]);
  return { ok: true, booking };
}
