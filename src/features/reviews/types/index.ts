// Tipos de las reseñas de cada sede: las fichas de cada OTA tal como publican sus
// notas, y las reseñas de huéspedes que se muestran en la landing de la sede.
// Las notas unificadas (sobre 5) no se guardan: se calculan en `lib/normalize.ts`.
import type { AppLocale, LocalizedString } from "@/lib/i18n-pick";

// Plataformas (OTA y sitios de reseñas) de las que se toman notas y reseñas.
export type OtaId = "booking" | "expedia" | "airbnb" | "tripadvisor" | "google";

// Sede, con el mismo id que `HotelIntro.id`.
export type VenueId = "balta" | "plaza" | "san-jose";

// Booking y Expedia califican sobre 10; Airbnb, Tripadvisor y Google, sobre 5.
export type RatingScale = 5 | 10;

/**
 * Subnotas que publica cada OTA, con su nombre original (en inglés para el código):
 * - Booking: Personal, Instalaciones y servicios, Limpieza, Confort, Relación
 *   calidad-precio, Ubicación, WiFi gratis.
 * - Expedia: Cleanliness, Staff & service, Amenities, Property conditions &
 *   facilities, Location, Room comfort.
 * - Airbnb: Limpieza, Exactitud, Check-in, Comunicación, Ubicación, Precio.
 * - Tripadvisor: Habitaciones, Servicio, Calidad/precio, Limpieza, Ubicación, Sueño.
 * - Google no publica notas agregadas por aspecto (solo dentro de cada reseña).
 */
export interface OtaSubscoreKeys {
  booking:
    | "staff"
    | "facilities"
    | "cleanliness"
    | "comfort"
    | "value"
    | "location"
    | "wifi";
  expedia:
    | "cleanliness"
    | "staff"
    | "amenities"
    | "condition"
    | "location"
    | "roomComfort";
  airbnb:
    | "cleanliness"
    | "accuracy"
    | "checkin"
    | "communication"
    | "location"
    | "value";
  tripadvisor:
    "rooms" | "service" | "value" | "cleanliness" | "location" | "sleep";
  google: never;
}

/**
 * Conteo de reseñas por nivel, de 5 a 1: `[n5, n4, n3, n2, n1]`.
 * Cada OTA se lleva a 5 niveles así (D3 del plan):
 * - Google y Airbnb: estrellas 5→1 (Airbnb publica porcentajes por anuncio; se
 *   guardan convertidos a conteos sobre su total de reseñas).
 * - Tripadvisor: Excelente, Muy bueno, Normal, Malo, Pésimo.
 * - Expedia: notas 10, 8, 6, 4, 2.
 * - Booking: filtros de puntuación 9+, 7–9, 5–7, 3–5, 1–3.
 */
export type RatingDistribution = [number, number, number, number, number];

interface OtaSourceBase {
  /** Nombre de la ficha en la OTA ("Zentra Hotel & Cowork - Balta"). */
  name: string;
  /** Enlace público a la ficha (sin parámetros de búsqueda). */
  url: string;
  /** Nota global tal como la muestra la OTA, en su escala. */
  score: number;
  scale: RatingScale;
  /** Número de reseñas u opiniones que muestra la OTA. */
  reviews: number;
  /** Etiqueta que la OTA pone junto a la nota ("Muy bien"). No todas la publican. */
  label?: LocalizedString;
  distribution?: RatingDistribution;
  /** Fecha de lectura de la ficha (AAAA-MM-DD). */
  fetchedAt: string;
}

/** Una ficha de una OTA. Airbnb puede tener varias por sede (un anuncio por tipo de habitación). */
export type OtaSource = {
  [O in OtaId]: OtaSourceBase & {
    ota: O;
    /** Subnotas en la escala de la OTA, con las claves de `OtaSubscoreKeys`. */
    subscores: Partial<Record<OtaSubscoreKeys[O], number>>;
  };
}[OtaId];

// Las seis categorías unificadas que se muestran en la landing (D4 del plan).
export type ZentraCategory =
  "cleanliness" | "service" | "comfort" | "facilities" | "location" | "value";

// Tipo de viaje, según lo publique la OTA. Airbnb no lo publica.
export type TripType =
  "solo" | "couple" | "family" | "friends" | "group" | "business";

/** Una reseña de huésped elegida para la landing (D5 del plan). */
export interface GuestReview {
  /** Id estable dentro de la sede ("balta-booking-nataly"). */
  id: string;
  ota: OtaId;
  /** Solo el nombre de pila, como lo muestra la OTA. */
  firstName: string;
  /** País o ciudad, si la OTA lo muestra. */
  origin?: LocalizedString;
  /**
   * Fecha de la estadía (Booking, Tripadvisor, Airbnb) o de la reseña (Google,
   * Expedia): "AAAA-MM". Google solo da fechas relativas ("hace un año"): ahí se
   * guarda el año, "AAAA".
   */
  date: string;
  tripType?: TripType;
  /** Nota del huésped en la escala de la OTA. */
  score: number;
  scale: RatingScale;
  /**
   * Texto tal como lo escribió el huésped (en Booking, la parte de "lo que gustó"),
   * en `originalLocale`, más su traducción al otro idioma. "[…]" marca un recorte.
   */
  text: LocalizedString;
  originalLocale: AppLocale;
  /** Enlace a la reseña o, si la OTA no da enlace por reseña, a la ficha. */
  url: string;
}

export interface VenueReviewsData {
  venue: VenueId;
  /** En el orden en que se muestran (franja de fuentes y fila de la home). */
  sources: OtaSource[];
  /** En el orden en que se muestran. */
  reviews: GuestReview[];
}

/** Nota de una OTA para una sede, con sus fichas ya combinadas (fila de la home). */
export interface OtaRating {
  ota: OtaId;
  /** Nota en la escala de la OTA. Si hay varias fichas, su promedio ponderado. */
  score: number;
  scale: RatingScale;
  /** Solo cuando la OTA tiene una única ficha en la sede. */
  label?: LocalizedString;
  reviews: number;
}
