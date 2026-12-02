// Tipos de las secciones de presentación de cada hotel en la home.
import type { OtaRating, VenueId } from "@/features/reviews/types";
import type { LocalizedString } from "@/lib/i18n-pick";

export interface HotelIntroPhoto {
  src: string;
  alt: LocalizedString;
  /** Tipo de habitación rotulado sobre la foto. */
  label: LocalizedString;
}

export interface HotelIntro {
  id: VenueId;
  /** Id del ancla de la sección en la home. */
  anchor: string;
  name: string;
  /** Código del Booking Engine de Cloudbeds de esta sede. */
  propertyCode: string;
  eyebrow: LocalizedString;
  title: LocalizedString;
  description: LocalizedString;
  /**
   * Fotos de los dos marcos verticales: el primero más bajo, el segundo más alto.
   * Cada marco rota sus fotos en bucle. Se prefieren verticales; las horizontales
   * se recortan al centro.
   */
  photos: [HotelIntroPhoto[], HotelIntroPhoto[]];
  /** Una nota por OTA, derivada de `features/reviews/data/venue-reviews.ts`. */
  ratings: OtaRating[];
}
