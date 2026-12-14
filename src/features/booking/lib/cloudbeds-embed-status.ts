// Estado compartido del buscador de Organización de Cloudbeds
// (<cb-multi-property-date-picker>). Mientras no se sepa si funciona ("unknown"), las
// barras del sitio muestran la barra propia y montan el componente de Cloudbeds oculto
// detrás; solo cuando carga las sedes ("ready") lo dejan ver. Si no llega a cargarlas
// (dominio no permitido, script bloqueado, caída de Cloudbeds) queda "failed" y se
// desmonta. El resultado se guarda en la sesión para no repetir la prueba en cada página.
import * as React from "react";

export type EmbedStatus = "unknown" | "ready" | "failed";

const STORAGE_KEY = "zentra:cloudbeds-org-picker";
const listeners = new Set<() => void>();
let current: EmbedStatus | null = null;

function read(): EmbedStatus {
  if (current) return current;
  try {
    const stored = window.sessionStorage.getItem(STORAGE_KEY);
    current = stored === "failed" || stored === "ready" ? stored : "unknown";
  } catch {
    current = "unknown";
  }
  return current;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function setStatus(status: EmbedStatus) {
  if (current === status) return;
  current = status;
  try {
    window.sessionStorage.setItem(STORAGE_KEY, status);
  } catch {
    // Sin sessionStorage (modo privado estricto) el estado vive solo en memoria.
  }
  listeners.forEach((listener) => listener());
}

// En el servidor y durante la hidratación se asume "unknown": se pinta la barra propia.
export function useCloudbedsEmbedStatus() {
  return React.useSyncExternalStore(subscribe, read, () => "unknown");
}

// Cloudbeds deshabilita el selector de sedes mientras las carga (y para siempre si no
// puede cargarlas) y lo habilita al recibirlas. Selector habilitado → "ready"; si tras
// `timeoutMs` sigue deshabilitado → "failed". Si Cloudbeds cambiara su `data-testid`,
// el resultado es "failed" y queda la barra propia, que funciona.
export function useCloudbedsEmbedWatchdog(
  ref: React.RefObject<HTMLElement | null>,
  enabled: boolean,
  timeoutMs = 10000,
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
        setStatus("ready");
      } else if (Date.now() - startedAt > timeoutMs) {
        window.clearInterval(interval);
        setStatus("failed");
      }
    }, 300);
    return () => window.clearInterval(interval);
  }, [ref, enabled, timeoutMs]);
}
