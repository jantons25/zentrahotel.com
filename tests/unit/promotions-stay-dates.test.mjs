// Fechas de llegada que /promociones manda al motor de Cloudbeds: npm run test:unit
import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  addDaysISO,
  firstStayDate,
  limaToday,
  weekdayOf,
} from "../../src/features/promotions/lib/stay-dates.ts";

const sundaysOfDecember = {
  validFrom: "2026-12-01",
  validUntil: "2026-12-31",
  weekdays: [0],
};
const untilNewYear = { validUntil: "2026-12-31" };

describe("utilidades de fecha", () => {
  it("suma días cruzando el cambio de mes y de año", () => {
    assert.equal(addDaysISO("2026-12-31", 1), "2027-01-01");
    assert.equal(addDaysISO("2026-02-28", 1), "2026-03-01");
  });
  it("reconoce el domingo", () => {
    assert.equal(weekdayOf("2026-12-13"), 0);
    assert.equal(weekdayOf("2026-12-11"), 5);
  });
  it("toma el día de Lima y no el de UTC", () => {
    // 03:00 UTC del 12-dic todavía es 22:00 del 11-dic en Lima.
    assert.equal(limaToday(new Date("2026-12-12T03:00:00Z")), "2026-12-11");
    assert.equal(limaToday(new Date("2026-12-12T05:00:00Z")), "2026-12-12");
  });
});

describe("Domingos de Zentra", () => {
  it("un viernes propone el domingo siguiente", () => {
    assert.equal(firstStayDate("2026-12-11", sundaysOfDecember), "2026-12-13");
  });
  it("un domingo propone ese mismo día", () => {
    assert.equal(firstStayDate("2026-12-20", sundaysOfDecember), "2026-12-20");
  });
  it("antes de diciembre espera al primer domingo de diciembre", () => {
    assert.equal(firstStayDate("2026-11-20", sundaysOfDecember), "2026-12-06");
  });
  it("vence después del último domingo del mes", () => {
    assert.equal(firstStayDate("2026-12-27", sundaysOfDecember), "2026-12-27");
    assert.equal(firstStayDate("2026-12-28", sundaysOfDecember), null);
  });
});

describe("Ventana sin día de la semana (hasta fin de año)", () => {
  it("propone llegar hoy mientras esté vigente", () => {
    assert.equal(firstStayDate("2026-12-11", untilNewYear), "2026-12-11");
    assert.equal(firstStayDate("2026-12-31", untilNewYear), "2026-12-31");
  });
  it("vence el 1 de enero", () => {
    assert.equal(firstStayDate("2027-01-01", untilNewYear), null);
  });
});
