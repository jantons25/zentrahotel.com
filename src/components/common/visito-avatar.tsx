"use client";

// Avatar que invita a abrir el webchat de Visito (asistente de reservas): la cara de
// un conserje con gorro de botones, en los colores de la marca. Parpadea, flota, sigue
// el cursor con la mirada y su globo de invitación aparece y desaparece sin fin, con el
// mismo ritmo y la misma curva que el botón flotante "Reservar".
//
// Visito no ofrece API para abrir su chat ni para cambiar su botón. Su widget vive en
// un shadow DOM abierto (`[data-visito-webchat-widget]`), así que el avatar:
//   1. oculta el botón propio de Visito y coloca su panel a la izquierda de la pila
//      flotante (estilos inyectados en ese shadow DOM, ver VISITO_OVERRIDES);
//   2. abre y cierra el chat pulsando ese botón oculto.
// Si Visito cambia su widget y el botón no aparece, el avatar no se pinta y el botón
// de Visito queda visible como siempre: el chat nunca se queda sin acceso.
import * as React from "react";
import { useTranslations } from "next-intl";
import { X } from "lucide-react";

import { FLOATING_CYCLE } from "@/components/common/floating-cycle";
import { usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

const WIDGET_SELECTOR = "[data-visito-webchat-widget]";
// Tiempo máximo de espera a que Visito monte su widget.
const CONNECT_TIMEOUT = 20000;

// Estilos dentro del shadow DOM de Visito. Sin botón propio: el panel se abre a la
// izquierda de la pila flotante, alineado abajo. En celular (≤ 640 px) Visito abre a
// pantalla completa (`.mobile-fullscreen`) y no se toca.
const VISITO_OVERRIDES = `
.vw-launcher { display: none !important; }
.vw-root.vw-root:not(.mobile-fullscreen) {
  left: auto;
  right: 104px;
  bottom: 24px;
  transform: none;
}
.vw-root:not(.mobile-fullscreen) .vw-panel { transform-origin: right bottom; }
@media (max-width: 767px) {
  .vw-root.vw-root:not(.mobile-fullscreen) { right: 84px; bottom: 16px; }
}
`;

type BubblePrompt = "promptBooking" | "promptQuestions";
const BUBBLE_PROMPTS: BubblePrompt[] = ["promptBooking", "promptQuestions"];

export function VisitoAvatar() {
  const t = useTranslations("common.visitoAvatar");
  const pathname = usePathname();
  const [launcher, setLauncher] = React.useState<HTMLElement | null>(null);
  const [open, setOpen] = React.useState(false);
  // El texto se guarda aparte de la visibilidad para que no cambie mientras se desvanece.
  const [bubblePrompt, setBubblePrompt] =
    React.useState<BubblePrompt>("promptBooking");
  const [bubbleCycleOn, setBubbleCycleOn] = React.useState(false);
  const [hovered, setHovered] = React.useState(false);
  const [heroSearchInView, setHeroSearchInView] = React.useState(false);
  const bubbleShows = React.useRef(0);
  const buttonRef = React.useRef<HTMLButtonElement>(null);
  const pupilsRef = React.useRef<SVGGElement>(null);

  // Conecta con el widget de Visito en cuanto lo monta (carga async + fetch de config).
  React.useEffect(() => {
    let style: HTMLStyleElement | null = null;
    let rootObserver: MutationObserver | null = null;
    let bodyObserver: MutationObserver | null = null;
    let timeout: ReturnType<typeof setTimeout> | undefined;

    const connect = () => {
      const shadow =
        document.querySelector<HTMLElement>(WIDGET_SELECTOR)?.shadowRoot;
      const button = shadow?.querySelector<HTMLElement>(".vw-launcher");
      const root = shadow?.querySelector<HTMLElement>(".vw-root");
      if (!shadow || !button || !root) return false;

      style = document.createElement("style");
      style.textContent = VISITO_OVERRIDES;
      shadow.appendChild(style);

      // El chat también se cierra desde dentro (botón del panel, Escape).
      const syncOpen = () => setOpen(root.classList.contains("open"));
      rootObserver = new MutationObserver(syncOpen);
      rootObserver.observe(root, {
        attributes: true,
        attributeFilter: ["class"],
      });
      syncOpen();
      setLauncher(button);
      return true;
    };

    if (!connect()) {
      bodyObserver = new MutationObserver(() => {
        if (connect()) bodyObserver?.disconnect();
      });
      bodyObserver.observe(document.body, { childList: true });
      timeout = setTimeout(() => bodyObserver?.disconnect(), CONNECT_TIMEOUT);
    }

    return () => {
      clearTimeout(timeout);
      bodyObserver?.disconnect();
      rootObserver?.disconnect();
      // Sin avatar, el botón de Visito vuelve a verse.
      style?.remove();
    };
  }, []);

  // El buscador del hero (home y sedes) ocupa la zona del globo: mientras se vea, el
  // globo no aparece solo, así no tapa el buscador ni las flechas del carrusel.
  React.useEffect(() => {
    const heroSearch = document.querySelector("[data-booking-search]");
    if (!heroSearch) return;
    const observer = new IntersectionObserver(([entry]) =>
      setHeroSearchInView(entry.isIntersecting),
    );
    observer.observe(heroSearch);
    return () => {
      observer.disconnect();
      setHeroSearchInView(false);
    };
  }, [pathname]);

  // Globo de invitación en ciclo infinito, igual que "Reservar": aparece, se queda,
  // desaparece y vuelve, alternando los dos mensajes. Se pausa con el chat abierto y,
  // como "Reservar", no corre solo con "reducir movimiento" (sí al pasar el cursor).
  React.useEffect(() => {
    if (!launcher || open || heroSearchInView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer: ReturnType<typeof setTimeout>;

    const scheduleShow = (delay: number) => {
      timer = setTimeout(() => {
        setBubblePrompt(
          BUBBLE_PROMPTS[bubbleShows.current % BUBBLE_PROMPTS.length],
        );
        bubbleShows.current += 1;
        setBubbleCycleOn(true);
        timer = setTimeout(() => {
          setBubbleCycleOn(false);
          scheduleShow(FLOATING_CYCLE.pause);
        }, FLOATING_CYCLE.hold);
      }, delay);
    };

    scheduleShow(FLOATING_CYCLE.firstDelay);
    return () => {
      clearTimeout(timer);
      setBubbleCycleOn(false);
    };
  }, [launcher, open, heroSearchInView]);

  // La mirada sigue al cursor (solo con mouse y sin "reducir movimiento").
  React.useEffect(() => {
    if (!launcher) return;
    if (
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let frame = 0;
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const button = buttonRef.current;
        const pupils = pupilsRef.current;
        if (!button || !pupils) return;
        const rect = button.getBoundingClientRect();
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        const distance = Math.hypot(dx, dy) || 1;
        const reach = Math.min(1, distance / 240);
        pupils.style.transform = `translate(${((dx / distance) * 1.4 * reach).toFixed(2)}px, ${((dy / distance) * 1.2 * reach).toFixed(2)}px)`;
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, [launcher]);

  if (!launcher) return null;

  const toggleChat = () => launcher.click();

  // Al pasar el cursor el globo también aparece, con el último mensaje mostrado.
  const bubbleVisible = !open && (bubbleCycleOn || hovered);
  const smiling = hovered || bubbleVisible;

  return (
    <div
      data-floating="avatar"
      className="fixed right-4 bottom-21 z-(--z-floating) md:right-6 md:bottom-24"
    >
      {/* Globo de invitación, a la izquierda del avatar. */}
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        onClick={toggleChat}
        className={cn(
          "absolute top-1/2 right-full mr-3 w-max max-w-[14rem] origin-right -translate-y-1/2 rounded-2xl rounded-br-md bg-white px-4 py-2.5 text-left text-secondary shadow-card-hover ring-1 ring-secondary/10 transition-[opacity,scale,translate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
          bubbleVisible
            ? "translate-x-0 scale-100 opacity-100"
            : "pointer-events-none translate-x-2 scale-95 opacity-0",
        )}
      >
        <span className="block text-[0.7rem] font-semibold tracking-[0.12em] text-primary uppercase">
          {t("greeting")}
        </span>
        <span className="mt-0.5 block text-sm leading-snug font-medium">
          {t(bubblePrompt)}
        </span>
        <span
          aria-hidden="true"
          className="absolute top-1/2 -right-1.5 size-3 -translate-y-1/2 rotate-45 bg-white"
        />
      </button>

      <button
        ref={buttonRef}
        type="button"
        onClick={toggleChat}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        aria-label={open ? t("close") : t("open")}
        aria-expanded={open}
        className="group relative block size-14 rounded-full shadow-card-hover ring-2 ring-white transition-transform duration-(--duration-normal) hover:scale-105 focus-visible:ring-3 focus-visible:ring-ring/60 focus-visible:outline-none motion-reduce:transition-none motion-reduce:hover:scale-100 md:size-16"
      >
        <span className="block size-full animate-[zentra-avatar-float_3.6s_ease-in-out_infinite] motion-reduce:animate-none">
          <ConciergeFace pupilsRef={pupilsRef} smiling={smiling} />
        </span>

        {/* "En línea" o, con el chat abierto, la X para cerrarlo. */}
        {open ? (
          <span className="absolute -top-1 -right-1 flex size-6 items-center justify-center rounded-full bg-secondary text-white ring-2 ring-white">
            <X className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
          </span>
        ) : (
          <span className="absolute right-0.5 bottom-0.5 flex size-3.5">
            <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
            <span className="relative size-3.5 rounded-full bg-emerald-500 ring-2 ring-white" />
          </span>
        )}
      </button>
    </div>
  );
}

// Cara del conserje (64×64). Las pupilas se mueven con `pupilsRef`; los ojos
// parpadean con `zentra-avatar-blink` (globals.css); la boca se abre al sonreír.
function ConciergeFace({
  pupilsRef,
  smiling,
}: {
  pupilsRef: React.RefObject<SVGGElement | null>;
  smiling: boolean;
}) {
  const id = React.useId();
  const clip = `${id}-clip`;
  const bg = `${id}-bg`;

  return (
    <svg
      viewBox="0 0 64 64"
      className="block size-full"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <clipPath id={clip}>
          <circle cx="32" cy="32" r="32" />
        </clipPath>
        <linearGradient id={bg} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a6694" />
          <stop offset="1" stopColor="#004c72" />
        </linearGradient>
      </defs>

      <g clipPath={`url(#${clip})`}>
        <circle cx="32" cy="32" r="32" fill={`url(#${bg})`} />

        {/* Personaje algo más grande que el lienzo para que la cara llene el círculo. */}
        <g transform="translate(32 46) scale(1.12) translate(-32 -46)">
          {/* Uniforme: hombros, cuello de camisa y corbatín de marca. */}
          <path d="M8 66c2-11 11-16 24-16s22 5 24 16z" fill="#00344f" />
          <path d="M26 50l6 7 6-7z" fill="#ffffff" />
          <path d="M29 52.5l3 2 3-2-3 4z" fill="#b9bc31" />
          <rect x="28.5" y="44" width="7" height="7" rx="2" fill="#eab48d" />

          {/* Orejas y cara. */}
          <circle cx="19.5" cy="34" r="3.2" fill="#f2c29c" />
          <circle cx="44.5" cy="34" r="3.2" fill="#f2c29c" />
          <ellipse cx="32" cy="33" rx="13" ry="14" fill="#f5cba6" />

          {/* Pelo bajo el gorro. */}
          <path
            d="M19.2 31c-.6-8.2 5.2-13.4 12.8-13.4S45.4 22.8 44.8 31c-2.2-4.4-6.4-6.6-12.8-6.6S21.4 26.6 19.2 31z"
            fill="#3a2a22"
          />

          {/* Gorro de botones, ladeado, con banda verde de marca. */}
          <g transform="rotate(-9 32 16)">
            <rect
              x="22.5"
              y="10.5"
              width="19"
              height="8.5"
              rx="2.2"
              fill="#002f47"
            />
            <rect x="22.5" y="15.4" width="19" height="2.4" fill="#b9bc31" />
            <ellipse cx="32" cy="10.6" rx="9.5" ry="1.8" fill="#0a6694" />
            <circle cx="32" cy="8.6" r="1.5" fill="#b9bc31" />
          </g>

          {/* Cejas: se levantan al sonreír. */}
          <g
            className="transition-transform duration-(--duration-normal) motion-reduce:transition-none"
            style={{ transform: smiling ? "translateY(-0.8px)" : undefined }}
          >
            <path
              d="M24.6 27.6q2.4-1.6 4.8 0"
              stroke="#3a2a22"
              strokeWidth="1.3"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M34.6 27.6q2.4-1.6 4.8 0"
              stroke="#3a2a22"
              strokeWidth="1.3"
              strokeLinecap="round"
              fill="none"
            />
          </g>

          {/* Ojos: el grupo parpadea; las pupilas siguen al cursor. */}
          <g
            className="animate-[zentra-avatar-blink_4.8s_ease-in-out_infinite] motion-reduce:animate-none"
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
          >
            <g
              ref={pupilsRef}
              className="transition-transform duration-150 ease-out"
            >
              <ellipse cx="27" cy="32.4" rx="2" ry="2.5" fill="#1d2730" />
              <ellipse cx="37" cy="32.4" rx="2" ry="2.5" fill="#1d2730" />
              <circle cx="27.7" cy="31.5" r="0.7" fill="#ffffff" />
              <circle cx="37.7" cy="31.5" r="0.7" fill="#ffffff" />
            </g>
          </g>

          {/* Mejillas. */}
          <circle cx="23.6" cy="38" r="2.3" fill="#f0907f" opacity="0.45" />
          <circle cx="40.4" cy="38" r="2.3" fill="#f0907f" opacity="0.45" />

          {/* Boca: sonrisa cerrada / abierta. */}
          <path
            d="M28 39.4q4 3.4 8 0"
            stroke="#8a3d2c"
            strokeWidth="1.6"
            strokeLinecap="round"
            fill="none"
            className="transition-opacity duration-(--duration-fast)"
            opacity={smiling ? 0 : 1}
          />
          <g
            className="transition-opacity duration-(--duration-fast)"
            opacity={smiling ? 1 : 0}
          >
            <path d="M27.2 38.8q4.8 6.2 9.6 0z" fill="#8a3d2c" />
            <path d="M29.6 41.6q2.4 1.6 4.8 0q-2.4-1.2-4.8 0z" fill="#f08a83" />
          </g>
        </g>
      </g>
    </svg>
  );
}
