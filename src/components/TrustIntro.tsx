import Link from "next/link";
import { ArrowUpRight, MapPin, CalendarCheck, Sparkles, Home } from "lucide-react";
import EditorialPortrait from "./EditorialPortrait";
import Reveal from "./Reveal";

const points = [
  {
    icon: Sparkles,
    title: "Personalised beauty",
    body: "Looks planned around your style, your skin and your occasion.",
  },
  {
    icon: CalendarCheck,
    title: "Easy booking",
    body: "Choose one or more services, at the studio or as a home service.",
  },
  {
    icon: MapPin,
    title: "Find us in Ho",
    body: "Ho, HTU – Southern Gate, Ghana.",
  },
  {
    icon: Home,
    title: "We travel to you",
    body: "Ask for a home service when you book and share your address.",
  },
];

export default function TrustIntro() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="relative order-2 lg:order-1">
          <EditorialPortrait
            src="/images/about.jpg"
            alt="Makeup artist applying makeup to a client in the NayDix studio"
            sizes="(max-width: 1024px) 90vw, 45vw"
            className="aspect-[4/5] w-full rounded-2xl bg-sand sm:aspect-[5/6]"
          />
          <div className="absolute -bottom-6 -right-2 hidden w-48 rounded-2xl bg-chocolate p-5 text-cream sm:block lg:-right-6">
            <p className="font-serif text-3xl leading-none">NayDix</p>
            <p className="mt-2 text-[11px] uppercase tracking-widest2 text-cream/60">
              Lit Makeover
            </p>
            <p className="mt-3 text-xs leading-relaxed text-cream/70">
              Beauty, hair and makeover services in Ho.
            </p>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <p className="eyebrow">Welcome to NayDix</p>
            <h2 className="display mt-3 text-[34px] text-chocolate sm:text-[44px] lg:text-[50px]">
              Your Beauty. Your Style. Your Transformation.
            </h2>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-charcoal/70 sm:text-base">
              At NayDix Lit Makeover, we believe beauty is personal. Explore our range of beauty and
              makeover services and find the look that makes you feel confident, elegant and
              uniquely you.
            </p>
          </Reveal>

          <div className="mt-8 space-y-5">
            {points.map((point, index) => (
              <Reveal key={point.title} delay={index * 0.08}>
                <div className="flex gap-4">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream text-orange">
                    <point.icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-chocolate">{point.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-charcoal/65">{point.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <Link
              href="/about"
              className="mt-9 inline-flex items-center gap-2 text-sm font-semibold text-chocolate underline decoration-beige decoration-2 underline-offset-4 transition-colors hover:decoration-orange"
            >
              More about NayDix
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
