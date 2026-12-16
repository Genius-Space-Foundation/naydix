import type { Metadata } from "next";
import Link from "next/link";
import { Heart, Sparkles, Scissors, MapPin } from "lucide-react";
import PageHero from "@/components/PageHero";
import EditorialPortrait from "@/components/EditorialPortrait";
import Reveal from "@/components/Reveal";
import CTASection from "@/components/CTASection";
import BookNowButton from "@/components/BookNowButton";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us | Beauty Studio in Ho, Ghana",
  description:
    "Learn about NayDix Lit Makeover, a beauty and makeover studio in Ho, Ghana offering makeup, nails, brows, wigs and bridal hair services.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About NayDix Lit Makeover",
    description: "A beauty and makeover studio at Ho, HTU – Southern Gate, Ghana.",
    url: "/about",
  },
};

const values = [
  {
    icon: Sparkles,
    title: "Beauty that feels personal",
    body: "We listen first. Your look is planned around your face, your style and the occasion, not a fixed template.",
  },
  {
    icon: Scissors,
    title: "Care in the craft",
    body: "From wig construction to a clean nail finish, we pay attention to the details that make a look last.",
  },
  {
    icon: Heart,
    title: "A calm experience",
    body: "Clear communication before your visit and a relaxed appointment, so you can enjoy the process.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About NayDix"
        title="Your Beauty. Your Style. Your Transformation."
        description="NayDix Lit Makeover is a beauty and makeover studio in Ho, Ghana. We offer makeup, nails, brows, wig services, bridal hair styling, training and quality makeup products. Home service is available."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <EditorialPortrait
              src="/images/gallery-braids.jpg"
              alt="Styled braided hair with a half-up bun"
              sizes="(max-width: 1024px) 92vw, 45vw"
              className="aspect-[4/5] w-full rounded-2xl bg-sand"
            />
          </Reveal>

          <Reveal delay={0.1}>
            <p className="eyebrow">Our studio</p>
            <h2 className="display mt-3 text-[34px] text-chocolate sm:text-[44px]">
              Beauty is personal. So is the way we work.
            </h2>
            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-charcoal/70">
              <p>
                At NayDix Lit Makeover, we believe beauty is personal. Explore our range of beauty
                and makeover services and find the look that makes you feel confident, elegant and
                uniquely you.
              </p>
              <p>
                Our studio brings makeup, nail extensions, permanent brows, wig making, wig
                installation and styling, bridal hair styling, wig ventilation and quality makeup
                products together in one place. We also offer training in all the services we
                provide. That means you can prepare for a big day, or learn a new skill, without
                moving between different providers.
              </p>
              <p>
                We are based at Ho, HTU – Southern Gate in Ghana. If you prefer to be seen at home,
                we are available to travel for home service. Bookings are open, and you can reach us
                by phone or WhatsApp for advice before you book.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <BookNowButton className="btn-primary">Book an Appointment</BookNowButton>
              <Link href="/services" className="btn-outline">
                Explore Services
              </Link>
            </div>

            <p className="mt-6 flex items-center gap-2 text-[13px] text-charcoal/60">
              <MapPin className="h-4 w-4 text-orange" aria-hidden="true" />
              {site.address.line1}, {site.address.country}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream py-16 sm:py-24">
        <div className="shell">
          <Reveal>
            <p className="eyebrow">What guides us</p>
            <h2 className="display mt-3 max-w-2xl text-[34px] text-chocolate sm:text-[44px]">
              The NayDix approach
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 0.08}>
                <div className="h-full rounded-2xl bg-white p-6 sm:p-7">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-cream text-orange">
                    <value.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-serif text-[24px] leading-tight text-chocolate">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/70">{value.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
