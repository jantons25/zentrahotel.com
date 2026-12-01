"use client";

// Marco de fotos que rota en bucle infinito: fundido cruzado entre fotos y el mismo
// zoom lento del banner sobre la que está visible. Al pasar el puntero, la imagen se
// acerca un poco más (el marco no cambia de tamaño). El rótulo (tipo de habitación)
// cambia con la foto.
//
// Solo avanza mientras el marco está en pantalla. `offsetMs` retrasa el primer cambio
// para que los marcos de la página no cambien todos a la vez. Con "reducir
// movimiento" queda el fundido, sin zoom (lo resuelve el CSS).
import * as React from "react";
import Image from "next/image";

import { cn } from "@/lib/utils";

import styles from "./hotel-intro-section.module.css";

export interface HotelIntroFramePhoto {
  src: string;
  alt: string;
  label: string;
}

type Props = {
  photos: HotelIntroFramePhoto[];
  /** Retraso del primer cambio, para desfasar este marco de los demás. */
  offsetMs?: number;
  sizes: string;
  className?: string;
};

/** Tiempo que cada foto queda en pantalla antes de pasar a la siguiente. */
const PHOTO_MS = 3000;
/** Fundido cruzado entre fotos (igual que `.framePhoto` en el CSS). */
const FADE_MS = 900;

export function HotelIntroPhotoFrame({
  photos,
  offsetMs = 0,
  sizes,
  className,
}: Props) {
  const ref = React.useRef<HTMLElement>(null);
  // La foto visible y la que se está desvaneciendo (para el fundido cruzado).
  const [{ index, previous }, setSlide] = React.useState<{
    index: number;
    previous: number | null;
  }>({ index: 0, previous: null });
  const [visible, setVisible] = React.useState(false);
  const total = photos.length;

  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Al entrar en pantalla el primer cambio espera el desfase del marco; luego cada
  // foto dura PHOTO_MS. Fuera de pantalla se detiene.
  React.useEffect(() => {
    if (!visible || total < 2) return;
    let interval: ReturnType<typeof setInterval> | undefined;
    const advance = () =>
      setSlide(({ index: current }) => ({
        index: (current + 1) % total,
        previous: current,
      }));
    const first = setTimeout(() => {
      advance();
      interval = setInterval(advance, PHOTO_MS);
    }, PHOTO_MS + offsetMs);
    return () => {
      clearTimeout(first);
      if (interval) clearInterval(interval);
    };
  }, [visible, total, offsetMs]);

  return (
    <figure
      ref={ref}
      data-playing={visible}
      style={
        { "--frame-zoom-ms": `${PHOTO_MS + FADE_MS}ms` } as React.CSSProperties
      }
      className={cn(
        styles.frame,
        "relative overflow-hidden rounded-2xl bg-muted shadow-card",
        className,
      )}
    >
      <div className={styles.frameZoom}>
        {photos.map((photo, position) => {
          const isActive = position === index;
          const isLeaving = position === previous && !isActive;
          return (
            <Image
              key={photo.src}
              src={photo.src}
              alt={isActive ? photo.alt : ""}
              aria-hidden={!isActive}
              fill
              sizes={sizes}
              className={cn(
                styles.framePhoto,
                "object-cover",
                isActive && styles.framePhotoActive,
                isLeaving && styles.framePhotoLeaving,
              )}
            />
          );
        })}
      </div>
      <figcaption
        key={photos[index].label}
        className={cn(
          styles.frameLabel,
          "absolute bottom-3 left-3 z-10 rounded-full bg-white/90 px-3 py-1 text-[0.62rem] font-semibold tracking-[0.16em] text-secondary uppercase backdrop-blur",
        )}
      >
        {photos[index].label}
      </figcaption>
    </figure>
  );
}
