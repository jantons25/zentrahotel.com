// Reserva directa de Zentra Residence: fechas de 30 noches y enlace al motor de Cloudbeds.
import { residenceOffer } from "@/features/corporate/data/corporate";
import {
  addDaysISO,
  firstStayDate,
} from "@/features/promotions/lib/stay-dates";
import { propertyBookingUrl } from "@/lib/booking";

// Vigencia del plan: estadías dentro de 2027 (la última llegada deja salir en diciembre).
export const residenceWindow = {
  validFrom: "2027-01-01",
  validUntil: "2027-12-01",
};

/** Primera llegada posible: mañana, o el inicio de la vigencia si aún no empieza. */
export function residenceCheckin(today: string): string | null {
  return firstStayDate(addDaysISO(today, 1), residenceWindow);
}

export function residenceCheckout(checkin: string): string {
  return addDaysISO(checkin, residenceOffer.nights);
}

export function residenceBookingUrl(code: string, checkin?: string | null) {
  const url = new URL(propertyBookingUrl(code));
  if (checkin) {
    url.searchParams.set("checkin", checkin);
    url.searchParams.set("checkout", residenceCheckout(checkin));
    url.searchParams.set("adults", "1");
    url.searchParams.set("rooms", "1");
    url.searchParams.set("kids", "0");
  }
  return url.toString();
}

/** Copia los `utm_*` de la visita (p. ej. el QR del anuncio) al enlace de reserva. */
export function withCampaign(href: string, search: string): string {
  const url = new URL(href);
  new URLSearchParams(search).forEach((value, key) => {
    if (key.startsWith("utm_")) url.searchParams.set(key, value);
  });
  return url.toString();
}

/** Evento para la etiqueta de Google; no hace nada si un bloqueador la quitó. */
export function trackResidence(event: string, params: Record<string, string>) {
  const { gtag } = window as Window & {
    gtag?: (command: string, event: string, params: object) => void;
  };
  gtag?.("event", event, params);
}
