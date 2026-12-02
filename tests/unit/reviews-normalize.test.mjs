// Cotejo de los cálculos de reseñas con las cifras de docs/resenas-fase1-datos.md.
// Corre con el runner nativo de Node (que ya entiende TypeScript): npm run test:unit
import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { venueReviews } from "../../src/features/reviews/data/venue-reviews.ts";
import {
  categories,
  distribution,
  otaRatings,
  overall,
  roundToTenth,
  toFive,
} from "../../src/features/reviews/lib/normalize.ts";

const close = (actual, expected, label) =>
  assert.ok(
    Math.abs(actual - expected) < 1e-3,
    `${label}: ${actual} ≠ ${expected}`,
  );

const categoryMap = (venue) =>
  Object.fromEntries(
    categories(venueReviews[venue].sources).map((c) => [c.category, c]),
  );

describe("toFive y roundToTenth", () => {
  it("convierte las notas sobre 10", () => {
    assert.equal(toFive(9, 10), 4.5);
    assert.equal(toFive(4.8, 5), 4.8);
  });
  it("redondea las mitades hacia arriba", () => {
    assert.equal(roundToTenth(4.55), 4.6);
    assert.equal(roundToTenth(91 / 20), 4.6);
    assert.equal(roundToTenth(4.45), 4.5);
    assert.equal(roundToTenth(4.1832), 4.2);
  });
});

describe("nota general (D2)", () => {
  const expected = {
    balta: [4.1832, 689, 4.2],
    plaza: [4.5893, 28, 4.6],
    "san-jose": [4.2769, 13, 4.3],
  };
  for (const [venue, [score, reviews, shown]] of Object.entries(expected)) {
    it(venue, () => {
      const result = overall(venueReviews[venue].sources);
      close(result.score, score, venue);
      assert.equal(result.reviews, reviews);
      assert.equal(roundToTenth(result.score), shown);
    });
  }
});

describe("distribución 5→1 (D3)", () => {
  const expected = {
    balta: [395, 164, 78, 24, 28],
    plaza: [22, 4, 1, 0, 1],
    "san-jose": [8, 3, 1, 0, 1],
  };
  for (const [venue, counts] of Object.entries(expected)) {
    it(`${venue}: suma lo mismo que el total de reseñas`, () => {
      const result = distribution(venueReviews[venue].sources);
      assert.deepEqual(result.counts, counts);
      assert.equal(result.total, overall(venueReviews[venue].sources).reviews);
    });
  }
});

describe("categorías (D4)", () => {
  const expected = {
    balta: {
      cleanliness: [4.5667, 291],
      service: [4.6027, 291],
      comfort: [4.3851, 259],
      facilities: [4.1711, 204],
      location: [4.4591, 291],
      value: [4.2595, 279],
    },
    plaza: {
      cleanliness: [4.64, 20],
      service: [4.55, 20],
      comfort: [4.5, 18],
      facilities: [4.505, 20],
      location: [4.65, 18],
      value: [4.45, 18],
    },
    "san-jose": {
      cleanliness: [4.4545, 11],
      service: [4.5636, 11],
      comfort: [5, 7],
      facilities: [4.2545, 11],
      location: [5, 7],
      value: [5, 7],
    },
  };
  for (const [venue, cats] of Object.entries(expected)) {
    it(venue, () => {
      const result = categoryMap(venue);
      assert.deepEqual(Object.keys(result), Object.keys(cats));
      for (const [cat, [score, reviews]] of Object.entries(cats)) {
        close(result[cat].score, score, `${venue}.${cat}`);
        assert.equal(result[cat].reviews, reviews, `${venue}.${cat} reseñas`);
      }
    });
  }
});

describe("fila de la home (otaRatings)", () => {
  it("combina los anuncios de Airbnb de Balta", () => {
    const airbnb = otaRatings(venueReviews.balta.sources).find(
      (r) => r.ota === "airbnb",
    );
    assert.deepEqual(airbnb, {
      ota: "airbnb",
      score: 4.7,
      scale: 5,
      reviews: 20,
    });
  });
  it("mantiene el orden y las etiquetas de cada OTA", () => {
    const plaza = otaRatings(venueReviews.plaza.sources);
    assert.deepEqual(
      plaza.map((r) => [r.ota, r.score, r.reviews, r.label?.es]),
      [
        ["booking", 8.9, 18, "Fabuloso"],
        ["expedia", 10, 2, "Excepcional"],
        ["google", 4.8, 8, undefined],
      ],
    );
  });
});

describe("reseñas elegidas (D5)", () => {
  it("cada reseña tiene id único, nota ≥ 4,5/5 y texto en los dos idiomas", () => {
    const ids = new Set();
    for (const { reviews } of Object.values(venueReviews)) {
      for (const review of reviews) {
        assert.ok(!ids.has(review.id), `id repetido: ${review.id}`);
        ids.add(review.id);
        assert.ok(toFive(review.score, review.scale) >= 4.5, review.id);
        assert.ok(review.text.es && review.text.en, review.id);
        assert.ok(review.text[review.originalLocale], review.id);
      }
    }
    assert.equal(ids.size, 16);
  });
});
