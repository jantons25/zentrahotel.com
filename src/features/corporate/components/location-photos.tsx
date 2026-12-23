"use client";

// Fotos de una sede: se pasan con las flechas (la habitación desde distintos ángulos) y
// al tocar la foto se abre el visor a pantalla completa en esa misma imagen.
import * as React from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { VenueGalleryPhotoButton } from "@/features/venues/components/gallery/venue-gallery-viewer";
import { cn } from "@/lib/utils";

export interface LocationPhoto {
  src: string;
  alt: string;
  /** Encuadre (`object-position`) al recortar. */
  position?: string;
  /** Posición de la foto en el visor. */
  index: number;
}

const ARROW =
  "absolute top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-card/90 text-secondary shadow-card transition-colors duration-(--duration-fast) hover:bg-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none";

export function LocationPhotos({
  name,
  photos,
}: {
  name: string;
  photos: LocationPhoto[];
}) {
  const tGallery = useTranslations("venuePage.gallery");
  const tViewer = useTranslations("venuePage.gallery.viewer");
  const [current, setCurrent] = React.useState(0);
  const total = photos.length;
  const go = (delta: number) =>
    setCurrent((value) => (value + delta + total) % total);

  return (
    <div className="relative aspect-[4/3] overflow-hidden">
      <div
        className="flex h-full transition-transform duration-500 ease-out motion-reduce:transition-none"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {photos.map(({ src, alt, position, index }, slide) => (
          // `inert`: las fotos que no se ven no reciben foco ni se leen.
          <div
            key={src}
            className="h-full w-full shrink-0"
            inert={slide !== current}
          >
            <VenueGalleryPhotoButton
              index={index}
              aria-label={tGallery("open", { alt })}
              className="relative block h-full w-full focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
            >
              <Image
                src={src}
                alt={alt}
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover"
                style={{ objectPosition: position }}
              />
            </VenueGalleryPhotoButton>
          </div>
        ))}
      </div>

      {total > 1 ? (
        <>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label={`${tViewer("prev")} · ${name}`}
            className={cn(ARROW, "left-3")}
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label={`${tViewer("next")} · ${name}`}
            className={cn(ARROW, "right-3")}
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
          <p
            aria-live="polite"
            className="pointer-events-none absolute top-3 right-3 rounded-full bg-[#3b271a]/75 px-2.5 py-1 text-xs font-semibold text-white tabular-nums"
          >
            {current + 1} / {total}
          </p>
        </>
      ) : null}
    </div>
  );
}
