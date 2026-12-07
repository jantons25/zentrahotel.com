// Estado compartido del buscador de Organización de Cloudbeds
// (<cb-multi-property-date-picker>): si en esta sesión no llegó a cargar las sedes
// (dominio no permitido como localhost, script bloqueado, caída de Cloudbeds), todas
// las barras del sitio —hero y header— pasan a la barra propia sin volver a probar.
import * as React from "react";

type EmbedStatus = "unknown" | "failed";

const STORAGE_KEY = "zentra:cloudbeds-org-picker";
const listeners = new Set<() => void>();
let current: EmbedStatus | null = null;

function read(): EmbedStatus {
  if (current) return current;
  try {
    current =
      window.sessionStorage.getItem(STORAGE_KEY) === "failed"
        ? "failed"
        : "unknown";
  } catch {
    current = "unknown";
  }
  return current;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function markCloudbedsEmbedFailed() {
  current = "failed";
  try {
    window.sessionStorage.setItem(STORAGE_KEY, "failed");
  } catch {
    // Sin sessionStorage (modo privado estricto) el estado vive solo en memoria.
  }
  listeners.forEach((listener) => listener());
}

// En el servidor y durante la hidratación se asume que el componente funciona.
export function useCloudbedsEmbedFailed() {
  return (
    React.useSyncExternalStore(subscribe, read, () => "unknown") === "failed"
  );
}

// Cloudbeds deshabilita el selector de sedes cuando no pudo cargarlas y lo habilita al
// recibirlas. Si tras `timeoutMs` no hay selector habilitado, se da por fallido. Si
// Cloudbeds cambiara su `data-testid`, el resultado es la barra propia, que funciona.
export function useCloudbedsEmbedWatchdog(
  ref: React.RefObject<HTMLElement | null>,
  enabled: boolean,
  timeoutMs = 8000,
) {
  React.useEffect(() => {
    if (!enabled) return;
    const startedAt = Date.now();
    const interval = window.setInterval(() => {
      const selector = ref.current?.querySelector<HTMLInputElement>(
        '[data-testid$="property-selector"]',
      );
      if (selector && !selector.disabled) {
        window.clearInterval(interval);
      } else if (Date.now() - startedAt > timeoutMs) {
        window.clearInterval(interval);
        markCloudbedsEmbedFailed();
      }
    }, 400);
    return () => window.clearInterval(interval);
  }, [ref, enabled, timeoutMs]);
}
