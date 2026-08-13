import { cn } from "../utils/cn";
import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  kicker?: string;
  title: string;
  description?: string;
  light?: boolean;
  className?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  kicker,
  title,
  description,
  light = false,
  className,
  align = "left",
}: SectionHeadingProps) {
  return (
    <Reveal className={cn(align === "center" && "text-center", className)}>
      {kicker && (
        <p
          className={cn(
            "mb-4 text-xs uppercase tracking-[0.22em]",
            light ? "text-gold" : "text-gold-dim"
          )}
        >
          {kicker}
        </p>
      )}
      <h2
        className={cn(
          "max-w-3xl text-3xl font-medium tracking-tight md:text-5xl",
          light ? "text-white" : "text-charcoal",
          align === "center" && "mx-auto"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-5 max-w-2xl text-base leading-relaxed md:text-lg",
            light ? "text-white/65" : "text-charcoal/65",
            align === "center" && "mx-auto"
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
