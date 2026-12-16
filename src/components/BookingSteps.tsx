import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import BookNowButton from "./BookNowButton";

const steps = [
  {
    title: "Explore Services",
    body: "Find the beauty service you need and read what it involves.",
  },
  {
    title: "Choose Your Appointment",
    body: "Choose one or more services, then pick your preferred date and an available time.",
  },
  {
    title: "Share Your Details",
    body: "Provide the information needed to confirm your booking.",
  },
  {
    title: "Get Confirmation",
    body: "Receive your appointment confirmation from our team.",
  },
];

export default function BookingSteps() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="How booking works"
            title="Your Beauty Appointment in a Few Simple Steps"
            description="No long forms and no back-and-forth. Choose a service, pick a time and send your details."
            align="center"
          />
        </Reveal>

        <div className="relative mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <div
            className="absolute left-0 right-0 top-6 hidden border-t border-dashed border-beige lg:block"
            aria-hidden="true"
          />
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.08} className="relative">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-beige bg-white font-serif text-xl text-chocolate">
                {index + 1}
              </div>
              <h3 className="mt-5 font-serif text-[24px] leading-tight text-chocolate">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/70">{step.body}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-12 text-center">
          <BookNowButton className="btn-primary">Book Your Appointment</BookNowButton>
        </Reveal>
      </div>
    </section>
  );
}
