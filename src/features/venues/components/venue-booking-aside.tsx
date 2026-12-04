// Reserva de las páginas de sede con los componentes oficiales de Cloudbeds
// (Immersive Experience 2.0, Premium Embeds):
//
// - `VenueBookingCard` (escritorio, lg+): tarjeta lateral que queda fija al hacer
//   scroll, con el selector de fechas vertical de una propiedad
//   (<cb-property-date-picker layout="vertical">). La búsqueda abre el Booking Engine
//   de la sede en una pestaña nueva, como el resto de botones "Reservar" del sitio.
// - `VenueBookingBar` (celular y tablet): barra inferior fija con el nombre de la sede
//   y <cb-book-now-button>, que abre el motor completo en una ventana emergente.
// - `VenueFloatingBook` (galería de espacios): el mismo botón, flotante al centro.
//
// Los web components se registran con el cargador del layout raíz. Dentro de cada uno
// va un enlace de respaldo al Booking Engine: el navegador lo muestra mientras el
// script no cargue (o si falla) y deja de verse cuando el componente se activa.
// Cloudbeds solo autoriza los dominios aprobados en Motor de reservas → Componentes →
// Premium; en `localhost` es normal ver solo el respaldo.
import { getLocale, getTranslations } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";

import { siteConfig } from "@/config/site";
import type { VenuePage } from "@/features/venues/types";
import { propertyBookingUrl } from "@/lib/booking";
import { cn } from "@/lib/utils";

type Props = { venue: Pick<VenuePage, "name" | "address" | "propertyCode"> };

function FallbackLink({
  venue,
  label,
  className,
}: Props & { label: string; className?: string }) {
  return (
    <a
      href={propertyBookingUrl(venue.propertyCode)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-[0.72rem] font-semibold tracking-[0.2em] text-primary-foreground uppercase transition-colors duration-(--duration-normal) hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none",
        className,
      )}
    >
      {label}
      <ArrowUpRight className="size-4" strokeWidth={2} aria-hidden="true" />
    </a>
  );
}

export async function VenueBookingCard({ venue }: Props) {
  const t = await getTranslations("venuePage.booking");
  const locale = await getLocale();

  return (
    <aside
      aria-label={t("aria", { name: venue.name })}
      className="sticky top-[calc(var(--h-header)+1.5rem)] hidden rounded-3xl border border-secondary/10 bg-background p-6 shadow-card lg:block"
    >
      <p className="flex items-center gap-3 text-[0.66rem] font-semibold tracking-[0.26em] text-secondary/70 uppercase">
        <span className="h-px w-6 bg-primary" aria-hidden="true" />
        {t("eyebrow")}
      </p>
      <p className="mt-3 text-xl font-semibold tracking-tight text-secondary">
        {venue.name}
      </p>
      <p className="mt-1 text-sm text-muted-foreground">{venue.address}</p>

      <div className="cb-embed mt-5">
        <cb-property-date-picker
          property-code={venue.propertyCode}
          layout="vertical"
          button-label={t("submit")}
          lang={locale}
          currency={siteConfig.cloudbeds.currency}
          open-in-new-tab="true"
          class-name="zentra-date-picker"
        >
          <FallbackLink venue={venue} label={t("submit")} className="w-full" />
        </cb-property-date-picker>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
        {t("note")}
      </p>
      {/* Respaldo siempre visible: si el selector no carga (dominio no autorizado,
          bloqueador, red), el motor sigue a un clic. */}
      <a
        href={propertyBookingUrl(venue.propertyCode)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-secondary underline underline-offset-4 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        {t("openEngine")}
        <ArrowUpRight className="size-3.5" strokeWidth={2} aria-hidden="true" />
      </a>
    </aside>
  );
}

export async function VenueBookingBar({ venue }: Props) {
  const t = await getTranslations("venuePage.booking");
  const locale = await getLocale();

  return (
    <div
      data-venue-booking-bar
      className="fixed inset-x-0 bottom-0 z-(--z-floating) border-t border-secondary/10 bg-background/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_-12px_rgb(0_0_0/0.18)] backdrop-blur lg:hidden"
    >
      {/* pl-20: deja libre la esquina inferior izquierda, donde va el botón del
          webchat de Visito (en móvil el widget ignora la separación inferior). */}
      <div className="mx-auto flex h-18 max-w-3xl items-center justify-between gap-4 pr-4 pl-20 sm:pr-6">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-secondary">
            {venue.name}
          </p>
          <p className="truncate text-xs text-muted-foreground">
            {t("barLead")}
          </p>
        </div>
        <cb-book-now-button
          property-code={venue.propertyCode}
          label={t("bookNow")}
          close-label={t("close")}
          height="90vh"
          width="100vw"
          lang={locale}
          currency={siteConfig.cloudbeds.currency}
          class-name="zentra-book-now"
        >
          <FallbackLink venue={venue} label={t("bookNow")} />
        </cb-book-now-button>
      </div>
    </div>
  );
}

// Galería de espacios: botón flotante "Reservar" abajo al centro, en todos los anchos.
export async function VenueFloatingBook({ venue }: Props) {
  const t = await getTranslations("venuePage.booking");
  const locale = await getLocale();

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[calc(1.25rem+env(safe-area-inset-bottom))] z-(--z-floating) flex justify-center">
      <div className="pointer-events-auto rounded-full shadow-card-hover">
        <cb-book-now-button
          property-code={venue.propertyCode}
          label={t("bookNow")}
          close-label={t("close")}
          height="90vh"
          width="100vw"
          lang={locale}
          currency={siteConfig.cloudbeds.currency}
          class-name="zentra-book-now"
        >
          <FallbackLink venue={venue} label={t("bookNow")} />
        </cb-book-now-button>
      </div>
    </div>
  );
}
