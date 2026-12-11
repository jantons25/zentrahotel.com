// Enlace al motor de Cloudbeds de una sede, con fechas y código promocional ya puestos.
import { siteConfig } from "@/config/site";
import { propertyBookingUrl } from "@/lib/booking";
import type { Promotion, PromotionSede } from "@/features/promotions/types";

import { addDaysISO, firstStayDate } from "./stay-dates";

/** Propiedad de Cloudbeds de cada sede, tomada de la configuración del sitio. */
export function sedeProperty(sede: PromotionSede) {
  const property = siteConfig.cloudbeds.properties.find(
    (item) => item.path === `/sede-${sede}`,
  );
  if (!property) throw new Error(`Sede sin propiedad en Cloudbeds: ${sede}`);
  return property;
}

/**
 * Cloudbeds lee las fechas en la query (`checkin`, `checkout`) y el código en el
 * hash (`#promo=`), según su guía de enlaces directos. El código va también en la
 * query, que es como lo manda el buscador del hero: así sirve en ambos motores.
 */
export function promotionBookingUrl(
  promotion: Pick<Promotion, "code" | "window" | "nights">,
  sede: PromotionSede,
  today: string,
): string | null {
  const checkin = firstStayDate(today, promotion.window);
  if (!checkin) return null;

  const url = new URL(propertyBookingUrl(sedeProperty(sede).code));
  url.searchParams.set("checkin", checkin);
  url.searchParams.set("checkout", addDaysISO(checkin, promotion.nights));
  url.searchParams.set("promo", promotion.code);
  url.hash = `promo=${encodeURIComponent(promotion.code)}`;
  return url.toString();
}
