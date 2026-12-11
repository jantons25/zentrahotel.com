// Tipos de la página de promociones: sedes con motor propio, ventana de validez y oferta.
import type { LocalizedString } from "@/lib/i18n-pick";

/** Sedes con motor de reservas propio en Cloudbeds (ver `siteConfig.cloudbeds.properties`). */
export type PromotionSede = "balta" | "plaza" | "san-jose";

/** Fechas de llegada en las que aplica la promoción. Todas en "YYYY-MM-DD", hora de Lima. */
export interface StayWindow {
  /** Primera llegada válida. Sin ella, vale desde hoy. */
  validFrom?: string;
  /** Última llegada válida (inclusive). */
  validUntil: string;
  /** Días de llegada permitidos (0 = domingo … 6 = sábado). Sin ellos, cualquier día. */
  weekdays?: number[];
}

export interface Promotion {
  slug: string;
  /** Nombre de campaña, tal como aparece en la pieza gráfica. */
  name: LocalizedString;
  /** Titular: parte ligera + remate en itálica. */
  title: LocalizedString;
  titleEmphasis: LocalizedString;
  summary: LocalizedString;
  /** Texto corto de vigencia para la ficha ("Domingos de diciembre"). */
  validityLabel: LocalizedString;
  /** Código promocional: toda promoción debe tener uno. Se pasa ya aplicado al motor. */
  code: string;
  sedes: PromotionSede[];
  window: StayWindow;
  /** Noches que se proponen en el motor (el huésped puede cambiarlas allí). */
  nights: number;
  image: string;
  imageAlt: LocalizedString;
  conditions: LocalizedString[];
}
