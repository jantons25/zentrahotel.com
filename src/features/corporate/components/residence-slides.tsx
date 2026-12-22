"use client";

// Fotos que se suceden en la landing Residence, con zoom suave sobre la que está visible:
// - `ResidenceHeroSlides`: fondo del hero. Avanza solo, como el hero de la portada.
// - `ResidenceRoomGallery`: habitaciones. Se pasa con las flechas o deslizando.
import * as React from "react";
import Image, { getImageProps } from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Container } from "@/components/common/container";
import { cn } from "@/lib/utils";

import styles from "./corporate.module.css";

export interface ResidenceSlide {
  src: string;
  /** Versión vertical para celular. */
  srcMobile?: string;
  alt: string;
  caption: string;
  position?: string;
}

interface SlideLabels {
  prev: string;
  next: string;
}

type Direction = "next" | "prev";

/** Tiempo que cada foto queda en el hero antes de pasar a la siguiente. */
const AUTOPLAY_MS = 6000;
/** Espera antes de volver a mirar si la siguiente foto ya cargó. */
const RETRY_MS = 400;
/** Desplazamiento horizontal mínimo (px) para contar un deslizamiento. */
const SWIPE_PX = 50;

function useSlides(total: number) {
  const [state, setState] = React.useState<{
    index: number;
    previous: number | null;
    direction: Direction;
  }>({ index: 0, previous: null, direction: "next" });

  const go = React.useCallback(
    (direction: Direction) =>
      setState(({ index }) => ({
        index: (index + (direction === "next" ? 1 : -1) + total) % total,
        previous: index,
        direction,
      })),
    [total],
  );

  const swipeStart = React.useRef<number | null>(null);
  const swipe = {
    onPointerDown: (event: React.PointerEvent) => {
      swipeStart.current = event.pointerType === "mouse" ? null : event.clientX;
    },
    onPointerUp: (event: React.PointerEvent) => {
      if (swipeStart.current === null) return;
      const dx = event.clientX - swipeStart.current;
      swipeStart.current = null;
      if (Math.abs(dx) >= SWIPE_PX) go(dx < 0 ? "next" : "prev");
    },
  };

  return { ...state, go, swipe };
}

function SlideImage({
  slide,
  alt,
  sizes,
  priority,
}: {
  slide: ResidenceSlide;
  alt: string;
  sizes: string;
  priority: boolean;
}) {
  const common = {
    alt,
    fill: true,
    sizes,
    className: cn(styles.slideImage, "object-cover"),
    style: { objectPosition: slide.position },
  };
  if (!slide.srcMobile) {
    return (
      <Image
        {...common}
        alt={alt}
        src={slide.src}
        priority={priority}
        loading={priority ? undefined : "lazy"}
      />
    );
  }
  // <picture>: el navegador descarga solo la versión que corresponde a su ancho.
  const { props } = getImageProps({
    ...common,
    src: slide.src,
    fetchPriority: priority ? "high" : undefined,
    loading: priority ? "eager" : "lazy",
  });
  const {
    props: { srcSet },
  } = getImageProps({ ...common, src: slide.srcMobile });
  return (
    <picture>
      <source media="(max-width: 767px)" srcSet={srcSet} sizes={sizes} />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- `alt` llega en `props`. */}
      <img {...props} />
    </picture>
  );
}

function SlideStack({
  slides,
  index,
  previous,
  direction,
  sizes,
  priority = false,
}: {
  slides: ResidenceSlide[];
  index: number;
  previous: number | null;
  direction: Direction;
  sizes: string;
  priority?: boolean;
}) {
  const total = slides.length;
  return slides.map((slide, position) => {
    const active = position === index;
    const leaving = position === previous && !active;
    // Solo se montan la visible, la que sale y las vecinas (para tenerlas listas).
    const near =
      position === (index + 1) % total ||
      position === (index - 1 + total) % total;
    if (!active && !leaving && !near) return null;
    return (
      <div
        key={slide.src}
        aria-hidden={!active}
        data-slide={position}
        data-direction={direction}
        className={cn(
          styles.slide,
          active && styles.slideActive,
          active && previous !== null && styles.slideEntering,
          leaving && styles.slideLeaving,
        )}
      >
        <SlideImage
          slide={slide}
          alt={active ? slide.alt : ""}
          sizes={sizes}
          priority={priority && position === 0}
        />
      </div>
    );
  });
}

function Arrows({
  labels,
  go,
  className,
  buttonClassName,
}: {
  labels: SlideLabels;
  go: (direction: Direction) => void;
  className?: string;
  buttonClassName: string;
}) {
  const button = cn(
    "grid size-11 place-items-center rounded-full transition-colors duration-(--duration-normal) focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none",
    buttonClassName,
  );
  return (
    <div className={cn("gap-2", className)}>
      <button
        type="button"
        onClick={() => go("prev")}
        aria-label={labels.prev}
        className={button}
      >
        <ChevronLeft className="size-5" strokeWidth={1.75} aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => go("next")}
        aria-label={labels.next}
        className={button}
      >
        <ChevronRight
          className="size-5"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </button>
    </div>
  );
}

export function ResidenceHeroSlides({
  slides,
  labels,
  children,
}: {
  slides: ResidenceSlide[];
  labels: SlideLabels;
  /** Texto y botones del hero, que no cambian con la foto. */
  children: React.ReactNode;
}) {
  const { index, previous, direction, go, swipe } = useSlides(slides.length);

  const stack = React.useRef<HTMLDivElement>(null);
  const total = slides.length;

  // Depende de `index`: pasar la foto a mano reinicia la cuenta.
  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setTimeout>;
    const advance = () => {
      // Con la conexión lenta espera: si no, la foto siguiente entraría vacía.
      const next = stack.current?.querySelector<HTMLImageElement>(
        `[data-slide="${(index + 1) % total}"] img`,
      );
      if (next && !next.complete) timer = setTimeout(advance, RETRY_MS);
      else go("next");
    };
    timer = setTimeout(advance, AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [go, index, total]);

  return (
    <div
      className="relative isolate flex flex-1 touch-pan-y flex-col overflow-hidden bg-secondary"
      {...swipe}
    >
      <div ref={stack} className="absolute inset-0 -z-20">
        <SlideStack
          slides={slides}
          index={index}
          previous={previous}
          direction={direction}
          sizes="100vw"
          priority
        />
      </div>
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-secondary/85 via-secondary/70 to-secondary/55 lg:bg-gradient-to-r lg:from-secondary/90 lg:via-secondary/65 lg:to-secondary/0"
        aria-hidden="true"
      />

      <Container
        className={cn(
          styles.heroBody,
          "flex flex-1 flex-col justify-end pt-[calc(var(--h-navbar)+1.5rem)] pb-6 sm:pb-10 lg:justify-center",
        )}
      >
        {children}
        <div
          className={cn(styles.heroControls, "mt-6 flex items-center gap-4")}
        >
          <Arrows
            labels={labels}
            go={go}
            className="hidden lg:flex"
            buttonClassName="border border-white/50 hover:bg-white hover:text-secondary focus-visible:outline-white"
          />
          <ol className="flex items-center gap-1.5" aria-hidden="true">
            {slides.map((slide, position) => (
              <li
                key={slide.src}
                className={cn(
                  "h-1 rounded-full transition-all duration-(--duration-slow) motion-reduce:transition-none",
                  position === index ? "w-6 bg-white" : "w-2 bg-white/45",
                )}
              />
            ))}
          </ol>
          <p className="text-xs text-white/85">{slides[index].caption}</p>
        </div>
      </Container>
    </div>
  );
}

export function ResidenceRoomGallery({
  slides,
  labels,
}: {
  slides: ResidenceSlide[];
  labels: SlideLabels;
}) {
  const { index, previous, direction, go, swipe } = useSlides(slides.length);

  return (
    <figure>
      <div
        className="relative isolate aspect-[4/5] touch-pan-y overflow-hidden rounded-lg bg-accent"
        {...swipe}
      >
        <SlideStack
          slides={slides}
          index={index}
          previous={previous}
          direction={direction}
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        <Arrows
          labels={labels}
          go={go}
          className="absolute bottom-4 left-4 z-10 flex lg:right-4 lg:left-auto"
          buttonClassName="bg-card text-secondary hover:bg-primary hover:text-primary-foreground focus-visible:outline-card"
        />
      </div>
      <figcaption
        aria-live="polite"
        className="mt-3 flex justify-between gap-4 text-xs text-secondary/80"
      >
        <span>{slides[index].caption}</span>
        <span className="tabular-nums">
          {index + 1} / {slides.length}
        </span>
      </figcaption>
    </figure>
  );
}
