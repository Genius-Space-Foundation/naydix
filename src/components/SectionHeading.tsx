import { cn } from "@/lib/utils";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <p className={cn("eyebrow", tone === "light" && "text-cream/70")}>{eyebrow}</p>
      )}
      <h2
        className={cn(
          "display mt-3 text-[34px] sm:text-[42px] lg:text-[48px]",
          tone === "light" ? "text-cream" : "text-chocolate",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-[15px] leading-relaxed sm:text-base",
            tone === "light" ? "text-cream/70" : "text-charcoal/70",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
