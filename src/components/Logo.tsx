import Link from "next/link";
import { cn } from "@/lib/utils";

export default function Logo({
  variant = "dark",
  className,
}: {
  variant?: "dark" | "light";
  className?: string;
}) {
  const isLight = variant === "light";
  return (
    <Link
      href="/"
      aria-label="NayDix Lit Makeover home"
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <span
        className={cn(
          "flex h-10 w-10 items-center justify-center rounded-full font-serif text-xl font-semibold transition-colors",
          isLight ? "bg-cream text-chocolate" : "bg-chocolate text-cream",
        )}
        aria-hidden="true"
      >
        N
      </span>
      <span className="leading-none">
        <span
          className={cn(
            "block font-serif text-[22px] font-semibold tracking-tight",
            isLight ? "text-cream" : "text-chocolate",
          )}
        >
          NayDix
        </span>
        <span
          className={cn(
            "mt-1 block text-[9px] font-semibold uppercase tracking-widest2",
            isLight ? "text-cream/70" : "text-orange",
          )}
        >
          Lit Makeover
        </span>
      </span>
    </Link>
  );
}
