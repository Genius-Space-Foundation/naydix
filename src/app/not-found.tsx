import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-cream">
      <div className="shell flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <p className="eyebrow">404</p>
        <h1 className="display mt-3 text-[40px] text-chocolate sm:text-[52px]">
          This page is not here
        </h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-charcoal/70">
          The page may have moved. Explore our services or book an appointment instead.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary">
            Back to Home
          </Link>
          <Link href="/services" className="btn-outline">
            Explore Services
          </Link>
        </div>
      </div>
    </section>
  );
}
