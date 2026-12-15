import Link from "next/link";
import { whatsappLink } from "@/lib/site";
import Reveal from "./Reveal";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-chocolate py-16 text-cream sm:py-24">
      <div
        className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full border border-cream/10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-orange/20 blur-3xl"
        aria-hidden="true"
      />
      <div className="shell relative text-center">
        <Reveal>
          <p className="eyebrow text-cream/60">Your next appointment</p>
          <h2 className="display mx-auto mt-4 max-w-3xl text-[38px] sm:text-[50px] lg:text-[58px]">
            Ready for Your Beauty Transformation?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-cream/70 sm:text-base">
            Your next beauty experience starts here. Explore our services and reserve your
            appointment with NayDix Lit Makeover.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link href="/book-appointment" className="btn-cream">
              Book an Appointment
            </Link>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-light"
            >
              Chat With Us
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
