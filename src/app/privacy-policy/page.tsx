import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How NayDix Lit Makeover handles the information you share when you book an appointment or contact us.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="This page explains what information we collect and how we use it."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="shell max-w-3xl space-y-8 text-[15px] leading-relaxed text-charcoal/75">
          <div>
            <h2 className="font-serif text-[26px] text-chocolate">Information we collect</h2>
            <p className="mt-3">
              When you request an appointment, we ask for your name, email address, phone number,
              the service or services you want and any notes you choose to add. If you choose a home
              service, we also ask for the address where you want the appointment. When you contact
              us on WhatsApp or by phone, we receive the information you send us there.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-[26px] text-chocolate">How we use your information</h2>
            <p className="mt-3">
              We use your details to confirm your appointment, contact you about your booking and
              keep a record of your visit. We do not sell your information.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-[26px] text-chocolate">Booking data in this version</h2>
            <p className="mt-3">
              The current website stores booking requests in your own browser. No booking data is
              sent to a server yet. When the booking system is connected, this policy will be
              updated to describe server storage, email confirmations and reminder messages.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-[26px] text-chocolate">Analytics</h2>
            <p className="mt-3">
              If website analytics are enabled, we record general actions such as page views and
              booking button clicks. We do not send your name, email address or phone number to
              analytics tools.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-[26px] text-chocolate">Your choices</h2>
            <p className="mt-3">
              You can ask us to correct or delete the details we hold about you. Contact us on{" "}
              <a href={`tel:${site.phoneTel}`} className="font-semibold text-chocolate underline">
                {site.phoneDisplay}
              </a>{" "}
              or at {site.address.line1}, {site.address.country}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
