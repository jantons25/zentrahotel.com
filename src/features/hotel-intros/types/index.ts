// Tipos de las secciones de presentación de cada hotel en la home.
import type { LocalizedString } from "@/lib/i18n-pick";

// Plataformas (OTA y sitios de reseñas) cuya calificación se muestra bajo cada hotel.
export type OtaId = "booking" | "expedia" | "airbnb" | "tripadvisor" | "google";

export interface OtaRating {
  ota: OtaId;
  /** Nota tal como la publica la OTA, en su propia escala. */
  score: number;
  /** Escala de la OTA: Booking y Expedia califican sobre 10; Airbnb, Tripadvisor y Google sobre 5. */
  scale: 10 | 5;
  /** Etiqueta que la OTA pone junto a la nota ("Muy bien"). Airbnb no publica una. */
  label?: LocalizedString;
  /** Número de reseñas u opiniones. */
  reviews: number;
}

export interface HotelIntroPhoto {
  src: string;
  alt: LocalizedString;
  /** Tipo de habitación rotulado sobre la foto. */
  label: LocalizedString;
}

export interface HotelIntro {
  id: "balta" | "plaza" | "san-jose";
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
  ratings: OtaRating[];
}
