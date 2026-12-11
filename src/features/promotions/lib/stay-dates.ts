// Fechas de estadía de una promoción, en "YYYY-MM-DD" y en hora de Lima.
// Sin imports: lo prueba `tests/unit/promotions-stay-dates.test.mjs` con el runner de Node.

interface Window {
  validFrom?: string;
  validUntil: string;
  weekdays?: number[];
}

const DAY_MS = 86_400_000;

function toUTC(iso: string): number {
  const [year, month, day] = iso.split("-").map(Number);
  return Date.UTC(year, month - 1, day);
}

/** Fecha de hoy en Lima, sin importar la zona horaria del servidor o del navegador. */
export function limaToday(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Lima",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function addDaysISO(iso: string, days: number): string {
  return new Date(toUTC(iso) + days * DAY_MS).toISOString().slice(0, 10);
}

export function weekdayOf(iso: string): number {
  return new Date(toUTC(iso)).getUTCDay();
}

/**
 * Primera llegada válida desde `today`: respeta el inicio, el fin y los días
 * permitidos de la promoción. `null` si ya no queda ninguna (promoción vencida).
 */
export function firstStayDate(today: string, window: Window): string | null {
  let date =
    window.validFrom && window.validFrom > today ? window.validFrom : today;
  for (let i = 0; i < 7; i++) {
    if (date > window.validUntil) return null;
    if (!window.weekdays?.length || window.weekdays.includes(weekdayOf(date))) {
      return date;
    }
    date = addDaysISO(date, 1);
  }
  return null;
}
