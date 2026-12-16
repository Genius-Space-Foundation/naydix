import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "Terms for booking beauty services with NayDix Lit Makeover in Ho, Ghana.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms and Conditions"
        description="These terms apply when you book or visit NayDix Lit Makeover."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Terms and Conditions" }]}
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="shell max-w-3xl space-y-8 text-[15px] leading-relaxed text-charcoal/75">
          <div>
            <h2 className="font-serif text-[26px] text-chocolate">Bookings</h2>
            <p className="mt-3">
              A booking request is not a confirmed appointment. Our team confirms each appointment
              after checking availability. We will contact you using the details you provide.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-[26px] text-chocolate">Home service</h2>
            <p className="mt-3">
              We are available to travel if you want a home service. Choose Home service when you
              book and share your address. We confirm whether we can travel to your location, the
              timing and the price with you before the appointment.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-[26px] text-chocolate">Training</h2>
            <p className="mt-3">
              We offer training in all the services we provide. Training is planned around the skill
              you choose. We confirm the training plan, timing and price with you before it starts.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-[26px] text-chocolate">Prices and payment</h2>
            <p className="mt-3">
              Prices depend on the service, the look you choose and any products used. We confirm
              the price with you before your appointment. Prices are not published on this website
              until they are verified.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-[26px] text-chocolate">Changes and cancellations</h2>
            <p className="mt-3">
              If you need to change or cancel your appointment, contact us as early as you can on{" "}
              <a href={`tel:${site.phoneTel}`} className="font-semibold text-chocolate underline">
                {site.phoneDisplay}
              </a>{" "}
              or on WhatsApp. The cancellation and rescheduling policy will be published here once
              it is confirmed by the business.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-[26px] text-chocolate">Products</h2>
            <p className="mt-3">
              Product availability and prices change. We confirm stock and price before you pay.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-[26px] text-chocolate">Website content</h2>
            <p className="mt-3">
              Images on this website are demonstration images until the official NayDix portfolio is
              published. Service descriptions are general and do not replace a consultation.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-[26px] text-chocolate">Contact</h2>
            <p className="mt-3">
              {site.name}, {site.address.line1}, {site.address.country}. Phone:{" "}
              {site.phoneDisplay}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
