// Comunicación de Residence con Clara, la asistente virtual (webchat de Visito).
//
// Visito no ofrece API para abrir el chat ni para enviarle un mensaje, y el chat vive en
// un iframe de otro dominio. Por eso: se abre pulsando su botón (oculto, dentro de un
// shadow DOM) y el texto se copia para que la persona lo pegue y lo envíe.
const WIDGET_SELECTOR = "[data-visito-webchat-widget]";
const CLARA_CHAT_URL = "https://chat.visitoai.com/c/zentrahotel";

/** Abre el chat de Clara. Si el widget no cargó, lo abre en otra pestaña. */
export function openClaraChat() {
  const shadow =
    document.querySelector<HTMLElement>(WIDGET_SELECTOR)?.shadowRoot;
  const launcher = shadow?.querySelector<HTMLElement>(".vw-launcher");
  const root = shadow?.querySelector<HTMLElement>(".vw-root");

  if (launcher && root) {
    if (!root.classList.contains("open")) launcher.click();
    return;
  }
  window.open(CLARA_CHAT_URL, "_blank", "noopener,noreferrer");
}

/** Evento para la etiqueta de Google; no hace nada si un bloqueador la quitó. */
export function trackResidence(
  event: string,
  params: Record<string, string> = {},
) {
  const { gtag } = window as Window & {
    gtag?: (command: string, event: string, params: object) => void;
  };
  gtag?.("event", event, params);
}
