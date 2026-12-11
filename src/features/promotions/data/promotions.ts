// Promociones vigentes de Zentra Hotel. Fuente única de /promociones.
// Las piezas gráficas viven en `public/images/promociones`. Una promoción se oculta
// sola cuando ya no le queda ninguna fecha de llegada válida (`window`).
import type { Promotion, PromotionSede } from "@/features/promotions/types";
import type { LocalizedString } from "@/lib/i18n-pick";

export const sedeLabels: Record<PromotionSede, LocalizedString> = {
  balta: { es: "Balta", en: "Balta" },
  plaza: { es: "Plaza", en: "Plaza" },
  "san-jose": { es: "San José", en: "San José" },
};

const allSedes: PromotionSede[] = ["balta", "plaza", "san-jose"];

const directBooking: LocalizedString = {
  es: "Válido solo para reservas directas en zentrahotel.com",
  en: "Valid only for direct bookings on zentrahotel.com",
};

const allLocations: LocalizedString = {
  es: "Aplica en las tres sedes: Balta, Plaza y San José",
  en: "Applies at all three locations: Balta, Plaza and San José",
};

export const promotions: Promotion[] = [
  {
    slug: "domingos-de-zentra",
    name: { es: "Domingos de Zentra", en: "Zentra Sundays" },
    title: { es: "30% de descuento", en: "30% off" },
    titleEmphasis: { es: "todos los domingos.", en: "every Sunday." },
    summary: {
      es: "Llega un domingo a cualquiera de nuestras tres sedes y paga 30% menos reservando directo en la web.",
      en: "Arrive on a Sunday at any of our three locations and pay 30% less when you book direct on our site.",
    },
    validityLabel: {
      es: "Domingos de diciembre",
      en: "Sundays in December",
    },
    code: "ZENTRADOMINGO",
    sedes: allSedes,
    window: {
      validFrom: "2026-12-01",
      validUntil: "2026-12-31",
      weekdays: [0],
    },
    nights: 1,
    image: "/images/promociones/domingos-de-zentra.jpeg",
    imageAlt: {
      es: "Pieza Domingos de Zentra: huésped entrando a una habitación, 30% de descuento con el código ZENTRADOMINGO.",
      en: "Zentra Sundays artwork: guest entering a room, 30% off with code ZENTRADOMINGO.",
    },
    conditions: [
      directBooking,
      {
        es: "Solo los domingos de diciembre de 2026",
        en: "Sundays in December 2026 only",
      },
      allLocations,
    ],
  },
  {
    slug: "zentra-club-30",
    name: { es: "Zentra Club", en: "Zentra Club" },
    title: { es: "30% OFF", en: "30% OFF" },
    titleEmphasis: { es: "en todas las sedes.", en: "at every location." },
    summary: {
      es: "Una promoción exclusiva de la web: reserva cualquier día hasta fin de año y llévate 30% de descuento.",
      en: "A web-only deal: book any day until the end of the year and get 30% off.",
    },
    validityLabel: {
      es: "Hasta el 31 de diciembre",
      en: "Until December 31",
    },
    code: "ZENTRA30",
    sedes: allSedes,
    window: { validUntil: "2026-12-31" },
    nights: 1,
    image: "/images/promociones/zentra-club-30.jpeg",
    imageAlt: {
      es: "Pieza Zentra Club: huésped con una taza de café en la cama, 30% OFF en todas las sedes con el código ZENTRA30.",
      en: "Zentra Club artwork: guest holding a cup of coffee on the bed, 30% OFF at every location with code ZENTRA30.",
    },
    conditions: [
      directBooking,
      {
        es: "Válido hasta el 31 de diciembre de 2026",
        en: "Valid until December 31, 2026",
      },
      allLocations,
    ],
  },
];
