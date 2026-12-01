// Props del enlace externo de reservas (Cloudbeds), compartidas por los CTAs "Reservar" del sitio.
import { siteConfig } from "@/config/site";

export const bookingLinkProps = {
  href: siteConfig.bookingUrl,
  target: "_blank",
  rel: "noopener noreferrer",
} as const;

// Páginas de sede (/sede-balta, /sede-plaza, /sede-san-jose y sus subpáginas), que
// tienen su propia reserva con los componentes de Cloudbeds.
export function isVenuePath(pathname: string) {
  return /^\/sede-[a-z-]+(\/|$)/.test(pathname);
}

// Booking Engine individual de cada propiedad (páginas de sede y fichas de habitación).
export function propertyBookingUrl(code: string) {
  return `https://hotels.cloudbeds.com/es/reservation/${code}?currency=${siteConfig.cloudbeds.currency}`;
}
