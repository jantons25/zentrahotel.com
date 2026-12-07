// Enlaces al inicio (logo, "Inicio" del menú) pulsados cuando ya se está en el inicio:
// Next.js no mueve el scroll si la página sigue a la vista, así que el clic parecería
// no hacer nada. Aquí se sube al tope a mano y se quita un ancla previa (#sedes, ...).
import type { MouseEvent } from "react";

export function scrollToTopOnHome(
  event: MouseEvent<HTMLAnchorElement>,
  pathname: string,
) {
  // Ctrl/Cmd/Shift/clic central conservan su comportamiento nativo (abrir aparte).
  if (
    pathname !== "/" ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return;
  }
  event.preventDefault();
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  if (window.location.hash) {
    window.history.replaceState(
      null,
      "",
      window.location.pathname + window.location.search,
    );
  }
}
