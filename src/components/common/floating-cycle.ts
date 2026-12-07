// Ritmo del ciclo "aparecer y desaparecer" de los flotantes: el botón "Reservar"
// (booking-floating-button.tsx) y el globo del avatar de Visito (visito-avatar.tsx).
// Vive aparte de los componentes para no romper el Fast Refresh de Next.
export const FLOATING_CYCLE = {
  firstDelay: 3200,
  hold: 2000,
  pause: 6000,
} as const;
