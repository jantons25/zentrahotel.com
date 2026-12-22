"use client";

// Buscador compacto al centro del header (entre el logo y el menú) para reservar desde
// cualquier punto de la página. Aparece cuando el buscador del hero sale de pantalla
// por arriba; en páginas sin ese buscador, al bajar 320 px. Solo en escritorio (lg+):
// en celular y tablet no cabe y reserva el botón flotante.
import * as React from "react";
import { useTranslations } from "next-intl";

import { siteConfig } from "@/config/site";
import { CloudbedsSearchBar } from "@/features/booking/components/cloudbeds-search-bar";
import { usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

const SCROLL_THRESHOLD = 320;
// Margen superior del observador: lo que tapa la barra de navegación sticky.
const HEADER_OFFSET = "-80px 0px 0px 0px";

export function HeaderBookingBar() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const heroSearch = document.querySelector("[data-booking-search]");

    if (heroSearch) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          const rootTop = entry.rootBounds?.top ?? 0;
          setVisible(
            !entry.isIntersecting && entry.boundingClientRect.top < rootTop,
          );
        },
        { rootMargin: HEADER_OFFSET },
      );
      observer.observe(heroSearch);
      return () => observer.disconnect();
    }

    const onScroll = () => setVisible(window.scrollY > SCROLL_THRESHOLD);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  // En la de agradecimiento el huésped ya reservó.
  if (pathname === "/gracias-reserva") return null;

  // La landing Residence tiene su propia reserva de 30 noches: el header lleva a ella.
  if (pathname === "/empresa") {
    return (
      <a
        href="#residence"
        className="ml-auto hidden rounded-full bg-primary px-5 py-2.5 text-[0.72rem] font-semibold tracking-[0.14em] text-primary-foreground uppercase transition-transform duration-(--duration-normal) hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:inline-flex"
      >
        {t("reservarResidence")}
      </a>
    );
  }

  // En la página de una sede (y sus subpáginas) el buscador queda fijo en ella.
  const venue = siteConfig.cloudbeds.properties.find(
    ({ path }) => pathname === path || pathname.startsWith(`${path}/`),
  );

  return (
    <div
      inert={!visible}
      className={cn(
        "hidden min-w-0 flex-1 justify-center transition-[opacity,translate] duration-(--duration-slow) ease-out motion-reduce:transition-none lg:flex",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-2 opacity-0",
      )}
    >
      <div className="w-full max-w-[44rem]">
        <CloudbedsSearchBar
          variant="compact"
          property={venue ? { code: venue.code, name: venue.name } : undefined}
        />
      </div>
    </div>
  );
}
