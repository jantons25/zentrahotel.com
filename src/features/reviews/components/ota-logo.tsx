// Distintivo compacto de cada OTA (fila de calificaciones de la home y sección de
// reseñas de las sedes): inicial sobre el color de la marca, sin reproducir su
// logotipo. El nombre completo va en el texto.
import type { OtaId } from "@/features/reviews/types";
import { cn } from "@/lib/utils";

export const otaNames: Record<OtaId, string> = {
  booking: "Booking.com",
  expedia: "Expedia",
  airbnb: "Airbnb",
  tripadvisor: "Tripadvisor",
  google: "Google",
};

const otaStyles: Record<OtaId, { tile: string; mark: React.ReactNode }> = {
  booking: {
    tile: "bg-[#003580] text-white",
    mark: (
      <span className="flex items-baseline text-[1.35rem] leading-none font-bold">
        B<span className="ml-0.5 size-1.5 rounded-full bg-[#5bbaff]" />
      </span>
    ),
  },
  expedia: {
    tile: "bg-[#191e3b] text-[#fddb32]",
    mark: <span className="text-[1.35rem] leading-none font-bold">e</span>,
  },
  airbnb: {
    tile: "bg-[#ff385c] text-white",
    mark: <span className="text-[1.35rem] leading-none font-bold">a</span>,
  },
  tripadvisor: {
    tile: "bg-[#34e0a1] text-black",
    // Dos círculos que evocan los ojos del búho, sin copiar el logotipo.
    mark: (
      <span className="flex items-center gap-0.5">
        <span className="size-3 rounded-full border-[2.5px] border-black" />
        <span className="size-3 rounded-full border-[2.5px] border-black" />
      </span>
    ),
  },
  google: {
    tile: "bg-white ring-1 ring-secondary/10",
    mark: (
      <span className="bg-[conic-gradient(from_-45deg,#ea4335_0_25%,#4285f4_25%_50%,#34a853_50%_75%,#fbbc05_75%_100%)] bg-clip-text text-[1.4rem] leading-none font-bold text-transparent">
        G
      </span>
    ),
  },
};

const SIZES = {
  // Fila de la home y franja de fuentes.
  md: { tile: "size-12 rounded-[0.7rem]", mark: "" },
  // Franja de fuentes en celular.
  sm: { tile: "size-9 rounded-[0.55rem]", mark: "scale-[0.75]" },
  // Distintivo sobre el avatar de cada reseña.
  xs: { tile: "size-5 rounded-[0.3rem]", mark: "scale-[0.42]" },
} as const;

export function OtaLogo({
  ota,
  size = "md",
  className,
}: {
  ota: OtaId;
  size?: keyof typeof SIZES;
  className?: string;
}) {
  const { tile, mark } = otaStyles[ota];
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center shadow-card",
        SIZES[size].tile,
        tile,
        className,
      )}
    >
      <span className={cn("inline-flex", SIZES[size].mark)}>{mark}</span>
    </span>
  );
}
