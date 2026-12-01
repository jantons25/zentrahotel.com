// Encabezado común de las secciones de la página de sede: sello pequeño + título serif.
import { cn } from "@/lib/utils";

export function VenueHeading({
  id,
  eyebrow,
  title,
  className,
  size = "md",
}: {
  id: string;
  eyebrow?: string;
  title: React.ReactNode;
  className?: string;
  size?: "md" | "lg";
}) {
  return (
    <div className={cn("min-w-0", className)}>
      {eyebrow ? (
        <p className="flex items-center gap-3 text-[0.68rem] font-semibold tracking-[0.28em] text-secondary/70 uppercase">
          <span className="h-px w-8 bg-secondary/40" aria-hidden="true" />
          {eyebrow}
        </p>
      ) : null}
      <h2
        id={id}
        className={cn(
          "font-[family-name:var(--font-venues-display)] font-light tracking-[-0.02em] text-balance text-secondary",
          eyebrow && "mt-4",
          size === "lg"
            ? "text-[clamp(2.25rem,5vw,4rem)] leading-[0.98]"
            : "text-[clamp(1.75rem,3.2vw,2.5rem)] leading-tight",
        )}
      >
        {title}
      </h2>
    </div>
  );
}
