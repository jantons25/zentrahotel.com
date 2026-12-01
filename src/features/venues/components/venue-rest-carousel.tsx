"use client";

// Carril horizontal de "Tu lugar de descanso": las tarjetas llegan del servidor como
// `children` (cada una un <li>) y aquí solo se manejan las flechas y el contador
// "1 / 3", que se calcula por páginas del ancho visible.
import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";

import styles from "./venue-sections.module.css";

const ARROW =
  "inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-secondary/15 bg-background text-secondary transition-colors duration-(--duration-normal) hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-default disabled:opacity-35 disabled:hover:bg-background motion-reduce:transition-none";

export function VenueRestCarousel({
  heading,
  labels,
  children,
}: {
  heading: React.ReactNode;
  labels: { prev: string; next: string; region: string };
  children: React.ReactNode;
}) {
  const trackRef = React.useRef<HTMLUListElement>(null);
  const [page, setPage] = React.useState({ current: 1, total: 1 });

  const measure = React.useCallback(() => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    // Páginas del ancho visible (el último salto puede ser más corto).
    const total =
      Math.round((track.scrollWidth - track.clientWidth) / track.clientWidth) + 1;
    const atEnd = track.scrollLeft >= track.scrollWidth - track.clientWidth - 8;
    const current = atEnd
      ? total
      : Math.min(total, Math.round(track.scrollLeft / track.clientWidth) + 1);
    setPage((prev) =>
      prev.current === current && prev.total === total ? prev : { current, total },
    );
  }, []);

  React.useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    track.addEventListener("scroll", measure, { passive: true });
    return () => {
      observer.disconnect();
      track.removeEventListener("scroll", measure);
    };
  }, [measure]);

  const scroll = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({
      left: direction * track.clientWidth,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        {heading}
        {page.total > 1 ? (
          <div className="flex shrink-0 items-center gap-2">
            <span className="mr-1 text-sm text-secondary/70 tabular-nums" aria-hidden="true">
              {page.current} / {page.total}
            </span>
            <button
              type="button"
              onClick={() => scroll(-1)}
              disabled={page.current === 1}
              aria-label={labels.prev}
              className={ARROW}
            >
              <ChevronLeft className="size-4" strokeWidth={2} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              disabled={page.current === page.total}
              aria-label={labels.next}
              className={ARROW}
            >
              <ChevronRight className="size-4" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        ) : null}
      </div>

      <ul
        ref={trackRef}
        aria-label={labels.region}
        className={cn(
          styles.track,
          "-mx-4 mt-6 flex snap-x snap-mandatory scroll-px-4 gap-5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:scroll-px-0 sm:px-0",
        )}
      >
        {children}
      </ul>
    </div>
  );
}
