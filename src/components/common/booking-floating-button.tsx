"use client";

// Botón flotante de reservas: círculo persistente que se expande a píldora
// para recordar la acción "Reservar" del header, en un ciclo suave e infinito.
// Va en la esquina inferior derecha, la base de la pila flotante.
import * as React from "react";
import { useTranslations } from "next-intl";
import { CalendarCheck } from "lucide-react";

import { FLOATING_CYCLE } from "@/components/common/floating-cycle";
import { usePathname } from "@/i18n/navigation";
import { bookingLinkProps, isVenuePath } from "@/lib/booking";
import { cn } from "@/lib/utils";

export function BookingFloatingButton() {
  const t = useTranslations("common.bookingFloat");
  const pathname = usePathname();
  const [autoExpanded, setAutoExpanded] = React.useState(false);
  const [interacting, setInteracting] = React.useState(false);

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let timer: ReturnType<typeof setTimeout>;

    const scheduleExpand = (delay: number) => {
      timer = setTimeout(() => {
        setAutoExpanded(true);
        timer = setTimeout(() => {
          setAutoExpanded(false);
          scheduleExpand(FLOATING_CYCLE.pause);
        }, FLOATING_CYCLE.hold);
      }, delay);
    };

    scheduleExpand(FLOATING_CYCLE.firstDelay);
    return () => clearTimeout(timer);
  }, []);

  const expanded = autoExpanded || interacting;

  // En la landing Residence (/empresa) se sustituye por el botón "Hablar con un asesor";
  // en la de agradecimiento el huésped ya reservó y la acción es pagar. En las
  // páginas de sede reservan la tarjeta lateral y la barra inferior de Cloudbeds.
  if (
    pathname === "/empresa" ||
    pathname === "/gracias-reserva" ||
    isVenuePath(pathname)
  )
    return null;

  return (
    <a
      {...bookingLinkProps}
      aria-label={t("aria")}
      // Base de la pila flotante: el avatar de Visito se apoya encima (globals.css).
      data-floating="base"
      onMouseEnter={() => setInteracting(true)}
      onMouseLeave={() => setInteracting(false)}
      onFocus={() => setInteracting(true)}
      onBlur={() => setInteracting(false)}
      className={cn(
        "fixed right-4 bottom-4 z-(--z-floating) inline-flex h-12 items-center overflow-hidden rounded-full bg-primary pl-3.5 text-primary-foreground shadow-card transition-[max-width,padding-right,transform,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:scale-105 hover:shadow-card-hover focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100 md:right-6 md:bottom-6 md:h-14 md:pl-4",
        expanded
          ? "max-w-[10rem] pr-5 md:max-w-[10.5rem] md:pr-6"
          : "max-w-12 pr-3.5 md:max-w-14 md:pr-4",
      )}
    >
      <CalendarCheck className="size-5 shrink-0 md:size-6" aria-hidden="true" />
      <span
        aria-hidden="true"
        className={cn(
          "overflow-hidden text-[0.72rem] font-semibold tracking-[0.14em] whitespace-nowrap uppercase transition-[max-width,opacity,margin-left] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
          expanded ? "ml-2 max-w-[6rem] opacity-100" : "ml-0 max-w-0 opacity-0",
        )}
      >
        {t("label")}
      </span>
    </a>
  );
}
