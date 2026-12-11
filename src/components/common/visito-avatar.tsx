"use client";

// Avatar de Clara, la asistente virtual de Zentra, que invita a abrir su chat (webchat
// de Visito). Es un busto ilustrado que asoma por encima de un círculo azul: cambia de
// pose según lo que pasa (saluda, presenta, piensa, mira a un lado), parpadea, respira,
// flota y se inclina hacia el cursor. Su globo de invitación aparece y desaparece sin
// fin, con el mismo ritmo y la misma curva que el botón flotante "Reservar".
//
// Visito no ofrece API para abrir su chat ni para cambiar su botón. Su widget vive en
// un shadow DOM abierto (`[data-visito-webchat-widget]`), así que el avatar:
//   1. oculta el botón propio de Visito y coloca su panel a la izquierda de la pila
//      flotante (estilos inyectados en ese shadow DOM, ver VISITO_OVERRIDES);
//   2. abre y cierra el chat pulsando ese botón oculto.
// Si Visito cambia su widget y el botón no aparece, el avatar no se pinta y el botón
// de Visito queda visible como siempre: el chat nunca se queda sin acceso.
import * as React from "react";
import Image from "next/image";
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

// Poses de Clara (public/images/clara, 320×272, mismo encuadre y escala). "blink" no es
// una pose: es la de frente con los ojos cerrados, que se superpone para parpadear.
const CLARA_POSES = ["idle", "wave", "present", "think", "profile"] as const;
type ClaraPose = (typeof CLARA_POSES)[number];

// Gestos sueltos mientras no pasa nada: saluda una vez al llegar y luego, entre globo y
// globo, mira hacia la página o se queda pensando.
const IDLE_GESTURES: ClaraPose[] = ["profile", "think"];
const GESTURE = {
  greetDelay: 700,
  hold: 1600,
  afterBubble: 2400,
  pause: 7000,
} as const;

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
  const [gesture, setGesture] = React.useState<ClaraPose | null>(null);
  const bubbleShows = React.useRef(0);
  const gestureCount = React.useRef(0);
  const greeted = React.useRef(false);
  const buttonRef = React.useRef<HTMLButtonElement>(null);
  const tiltRef = React.useRef<HTMLSpanElement>(null);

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

  // Gestos sueltos: solo cuando no hay chat abierto, cursor encima ni globo a la vista,
  // y nunca con "reducir movimiento".
  React.useEffect(() => {
    if (!launcher || open || hovered || bubbleCycleOn) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer: ReturnType<typeof setTimeout>;

    const scheduleGesture = (delay: number) => {
      timer = setTimeout(() => {
        if (greeted.current) {
          setGesture(
            IDLE_GESTURES[gestureCount.current % IDLE_GESTURES.length],
          );
          gestureCount.current += 1;
        } else {
          greeted.current = true;
          setGesture("wave");
        }
        timer = setTimeout(() => {
          setGesture(null);
          scheduleGesture(GESTURE.pause);
        }, GESTURE.hold);
      }, delay);
    };

    scheduleGesture(greeted.current ? GESTURE.afterBubble : GESTURE.greetDelay);
    return () => {
      clearTimeout(timer);
      setGesture(null);
    };
  }, [launcher, open, hovered, bubbleCycleOn]);

  // Se inclina hacia el cursor (solo con mouse y sin "reducir movimiento").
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
        const tilt = tiltRef.current;
        if (!button || !tilt) return;
        const rect = button.getBoundingClientRect();
        const dx = event.clientX - (rect.left + rect.width / 2);
        const lean = Math.max(-1, Math.min(1, dx / 320));
        tilt.style.rotate = `${(lean * 5).toFixed(2)}deg`;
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
  const pose: ClaraPose = open
    ? "think"
    : hovered
      ? "wave"
      : bubbleVisible
        ? "present"
        : (gesture ?? "idle");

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
          "absolute top-1/2 right-full mr-3 w-max max-w-[15rem] origin-right -translate-y-1/2 rounded-2xl rounded-br-md bg-white px-4 py-2.5 text-left text-secondary shadow-card-hover ring-1 ring-secondary/10 transition-[opacity,scale,translate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
          bubbleVisible
            ? "translate-x-0 scale-100 opacity-100"
            : "pointer-events-none translate-x-2 scale-95 opacity-0",
        )}
      >
        <span className="block text-xs text-secondary/70">
          <span className="font-bold text-secondary">{t("name")}</span> |{" "}
          {t("role")}
        </span>
        <span className="mt-1 block text-sm leading-snug font-medium">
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
        className="group relative block size-14 rounded-full bg-linear-to-b from-[#0a6694] to-[#004c72] shadow-card-hover ring-2 ring-white transition-transform duration-(--duration-normal) hover:scale-105 focus-visible:ring-3 focus-visible:ring-ring/60 focus-visible:outline-none motion-reduce:transition-none motion-reduce:hover:scale-100 md:size-16"
      >
        <ClaraFigure pose={pose} tiltRef={tiltRef} />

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

// Busto de Clara. La caja mide 1,7 × 1,56 veces el círculo y apoya su borde inferior en
// el del botón; `zentra-avatar-figure` (globals.css) recorta lo que queda por debajo del
// ecuador del círculo y deja asomar la cabeza y los gestos por arriba. Las poses
// (1,6 × 1,36 círculos) se apoyan abajo y al centro: el resto de la caja es aire para
// que el flote, el saltito, la respiración y la inclinación no corten la cabeza ni las
// manos contra el borde de la máscara. Capas, de fuera adentro: flote, inclinación
// hacia el cursor (`tiltRef`) y saltito al saludar, respiración, y las poses apiladas
// que se funden entre sí.
function ClaraFigure({
  pose,
  tiltRef,
}: {
  pose: ClaraPose;
  tiltRef: React.RefObject<HTMLSpanElement | null>;
}) {
  return (
    <span
      aria-hidden="true"
      className="zentra-avatar-figure pointer-events-none absolute bottom-0 left-1/2 aspect-[170/156] w-[170%] -translate-x-1/2"
    >
      <span className="block size-full animate-[zentra-avatar-float_3.6s_ease-in-out_infinite] motion-reduce:animate-none">
        <span
          ref={tiltRef}
          className={cn(
            "relative block size-full origin-bottom transition-[rotate] duration-300 ease-out",
            pose === "wave" &&
              "animate-[zentra-avatar-hop_0.7s_ease-out] motion-reduce:animate-none",
          )}
        >
          <span className="absolute bottom-0 left-1/2 block aspect-[320/272] w-[94.12%] origin-bottom -translate-x-1/2 animate-[zentra-avatar-breathe_4.2s_ease-in-out_infinite] motion-reduce:animate-none">
            {CLARA_POSES.map((name) => (
              <Image
                key={name}
                src={`/images/clara/${name}.webp`}
                alt=""
                width={320}
                height={272}
                unoptimized
                className={cn(
                  "absolute inset-0 size-full transition-opacity duration-300 ease-out motion-reduce:transition-none",
                  name === pose ? "opacity-100" : "opacity-0",
                  // De perfil mira hacia la página, no hacia el borde de la pantalla.
                  name === "profile" && "-scale-x-100",
                )}
              />
            ))}
            <Image
              src="/images/clara/blink.webp"
              alt=""
              width={320}
              height={272}
              unoptimized
              className={cn(
                "absolute inset-0 size-full opacity-0",
                pose === "idle" &&
                  "animate-[zentra-avatar-blink_4.8s_linear_infinite] motion-reduce:animate-none",
              )}
            />
          </span>
        </span>
      </span>
    </span>
  );
}
