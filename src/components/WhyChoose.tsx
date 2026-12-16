import { Sparkles, Layers, Wand2, CalendarCheck, HeartHandshake } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const benefits = [
  {
    icon: Sparkles,
    title: "Personalised Beauty Experience",
    body: "Every appointment starts with your ideas. We plan the look around your face, your style and the occasion.",
  },
  {
    icon: Layers,
    title: "A Range of Beauty Services",
    body: "Makeup, nails, brows, wigs and bridal hair in one place. We offer training in every service we provide, and we can travel to you for home service.",
  },
  {
    icon: Wand2,
    title: "Creative Styling and Transformation",
    body: "From a soft everyday look to a full transformation, we enjoy the creative work behind each style.",
  },
  {
    icon: CalendarCheck,
    title: "Convenient Appointment Booking",
    body: "Choose one or more services, date and time online, then send your details in a few steps.",
  },
  {
    icon: HeartHandshake,
    title: "Customer-Focused Service",
    body: "Clear communication before your visit, a calm appointment and honest advice on what suits you.",
  },
];

export default function WhyChoose() {
  return (
    <section className="bg-cream py-16 sm:py-24">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Why NayDix"
            title="The NayDix Beauty Experience"
            description="A beauty appointment should feel calm, personal and worth your time. This is what we focus on."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => (
            <Reveal key={benefit.title} delay={index * 0.06}>
              <div className="flex h-full flex-col rounded-2xl bg-white p-6 sm:p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-cream text-orange">
                  <benefit.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-serif text-[24px] leading-tight text-chocolate">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/70">{benefit.body}</p>
              </div>
            </Reveal>
          ))}

          <Reveal delay={0.3}>
            <div className="flex h-full flex-col justify-between rounded-2xl bg-chocolate p-6 text-cream sm:p-7">
              <p className="font-serif text-[26px] leading-tight">
                Not sure which service you need?
              </p>
              <p className="mt-3 text-sm leading-relaxed text-cream/70">
                Send us a message and we will help you choose the right appointment.
              </p>
              <a
                href={`https://wa.me/233540458370?text=${encodeURIComponent(
                  "Hello NayDix Lit Makeover. I would like help choosing the right service.",
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cream mt-6 w-full"
              >
                Ask on WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
