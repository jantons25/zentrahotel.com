// Cálculos de la sección de reseñas a partir de las notas tal como las publica cada
// OTA (`data/venue-reviews.ts`). Funciones puras; las reglas son las del plan
// (docs/plan-resenas-sedes.md):
// - D1: todo se lleva a una escala única sobre 5 (las notas sobre 10 se dividen por 2).
// - D2: la nota general es el promedio ponderado por número de reseñas de cada ficha.
// - D3: la distribución 5→1 suma los conteos por nivel de cada ficha.
// - D4: seis categorías unificadas; cada una es el promedio ponderado de las fichas
//   que publican alguna de sus subnotas equivalentes.
//
// Solo importa tipos, para que los tests de `tests/unit` puedan cargarlo con Node.
import type {
  OtaId,
  OtaRating,
  OtaSource,
  OtaSubscoreKeys,
  RatingDistribution,
  RatingScale,
  ZentraCategory,
} from "@/features/reviews/types";

/** Orden en que se muestran las categorías. */
export const ZENTRA_CATEGORIES: readonly ZentraCategory[] = [
  "cleanliness",
  "service",
  "comfort",
  "facilities",
  "location",
  "value",
];

/**
 * Subnotas de cada OTA que alimentan cada categoría (D4). Si una categoría toma
 * varias subnotas de la misma OTA (Airbnb: Comunicación y Check-in), se promedian.
 * Se descartan el WiFi de Booking y las "Amenities" de Expedia.
 */
const CATEGORY_SOURCES: {
  [O in OtaId]: Partial<Record<ZentraCategory, readonly OtaSubscoreKeys[O][]>>;
} = {
  booking: {
    cleanliness: ["cleanliness"],
    service: ["staff"],
    comfort: ["comfort"],
    facilities: ["facilities"],
    location: ["location"],
    value: ["value"],
  },
  expedia: {
    cleanliness: ["cleanliness"],
    service: ["staff"],
    comfort: ["roomComfort"],
    facilities: ["condition"],
    location: ["location"],
  },
  airbnb: {
    cleanliness: ["cleanliness"],
    service: ["communication", "checkin"],
    facilities: ["accuracy"],
    location: ["location"],
    value: ["value"],
  },
  tripadvisor: {
    cleanliness: ["cleanliness"],
    service: ["service"],
    comfort: ["rooms", "sleep"],
    location: ["location"],
    value: ["value"],
  },
  google: {},
};

/** Nota en la escala de la OTA → nota sobre 5. */
export function toFive(score: number, scale: RatingScale): number {
  return scale === 10 ? score / 2 : score;
}

/**
 * Redondea a un decimal, con las mitades hacia arriba sobre el valor exacto
 * (4,55 → 4,6). Sin la tolerancia, 4,55 en coma flotante (4,5499…) bajaría a 4,5.
 */
export function roundToTenth(value: number): number {
  return Math.round(value * 10 + 1e-9) / 10;
}

/** Promedio ponderado; `null` si no hay pesos. */
function weightedMean(
  items: { value: number; weight: number }[],
): number | null {
  const weight = items.reduce((sum, item) => sum + item.weight, 0);
  if (weight === 0) return null;
  return (
    items.reduce((sum, item) => sum + item.value * item.weight, 0) / weight
  );
}

function rated(sources: readonly OtaSource[]): OtaSource[] {
  return sources.filter((source) => source.reviews > 0);
}

export interface OverallRating {
  /** Sobre 5, sin redondear. */
  score: number;
  reviews: number;
}

/** Nota general de la sede (D2). `null` si ninguna ficha tiene reseñas. */
export function overall(sources: readonly OtaSource[]): OverallRating | null {
  const withReviews = rated(sources);
  const score = weightedMean(
    withReviews.map((source) => ({
      value: toFive(source.score, source.scale),
      weight: source.reviews,
    })),
  );
  if (score === null) return null;
  return {
    score,
    reviews: withReviews.reduce((sum, source) => sum + source.reviews, 0),
  };
}

export interface CombinedDistribution {
  /** Conteos 5→1 sumados. */
  counts: RatingDistribution;
  /** Total de reseñas con distribución (puede ser menor que el total general). */
  total: number;
}

/** Distribución 5→1 de la sede (D3). Solo suma las fichas que publican distribución. */
export function distribution(
  sources: readonly OtaSource[],
): CombinedDistribution {
  const counts: RatingDistribution = [0, 0, 0, 0, 0];
  for (const source of sources) {
    source.distribution?.forEach((count, level) => {
      counts[level] += count;
    });
  }
  return { counts, total: counts.reduce((sum, count) => sum + count, 0) };
}

/** Subnotas de una ficha para una categoría, ya promediadas y en su escala. */
function categorySubscore(
  source: OtaSource,
  category: ZentraCategory,
): number | null {
  const keys = (
    CATEGORY_SOURCES[source.ota] as Partial<
      Record<ZentraCategory, readonly string[]>
    >
  )[category];
  if (!keys) return null;
  const subscores = source.subscores as Partial<Record<string, number>>;
  const values = keys
    .map((key) => subscores[key])
    .filter((value): value is number => value !== undefined);
  if (values.length === 0) return null;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

export interface CategoryRating {
  category: ZentraCategory;
  /** Sobre 5, sin redondear. */
  score: number;
  /** Reseñas de las fichas que aportan a la categoría. */
  reviews: number;
}

/**
 * Notas por categoría (D4), en el orden de `ZENTRA_CATEGORIES`. Una categoría sin
 * ninguna ficha que la publique no aparece.
 */
export function categories(sources: readonly OtaSource[]): CategoryRating[] {
  const withReviews = rated(sources);
  return ZENTRA_CATEGORIES.flatMap((category) => {
    const items = withReviews.flatMap((source) => {
      const value = categorySubscore(source, category);
      return value === null
        ? []
        : [{ value: toFive(value, source.scale), weight: source.reviews }];
    });
    const score = weightedMean(items);
    if (score === null) return [];
    return [
      {
        category,
        score,
        reviews: items.reduce((sum, item) => sum + item.weight, 0),
      },
    ];
  });
}

/**
 * Una nota por OTA, en su escala, para la fila de calificaciones de la home. Si una
 * OTA tiene varias fichas en la sede (Airbnb), se combinan con su promedio ponderado
 * y se suman sus reseñas; la etiqueta solo se conserva con una ficha.
 */
export function otaRatings(sources: readonly OtaSource[]): OtaRating[] {
  const byOta = new Map<OtaId, OtaSource[]>();
  for (const source of rated(sources)) {
    byOta.set(source.ota, [...(byOta.get(source.ota) ?? []), source]);
  }
  return [...byOta.entries()].map(([ota, group]) => {
    const reviews = group.reduce((sum, source) => sum + source.reviews, 0);
    const score =
      weightedMean(
        group.map((source) => ({
          value: source.score,
          weight: source.reviews,
        })),
      ) ?? 0;
    return {
      ota,
      score: roundToTenth(score),
      scale: group[0].scale,
      ...(group.length === 1 && group[0].label
        ? { label: group[0].label }
        : {}),
      reviews,
    };
  });
}
