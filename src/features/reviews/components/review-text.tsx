"use client";

// Texto de una reseña: cortado a 3 líneas con "Mostrar más" (solo si de verdad se
// corta) y, si se muestra traducido, la marca "Traducido del…" con un botón para ver
// el texto original.
import * as React from "react";

import { cn } from "@/lib/utils";

export function ReviewText({
  text,
  original,
  lang,
  originalLang,
  labels,
}: {
  /** Texto en el idioma de la página. */
  text: string;
  /** Texto original, solo si `text` es una traducción. */
  original?: string;
  lang: string;
  originalLang: string;
  labels: {
    readMore: string;
    readLess: string;
    translatedFrom?: string;
    showOriginal: string;
    showTranslation: string;
  };
}) {
  const [expanded, setExpanded] = React.useState(false);
  const [showOriginal, setShowOriginal] = React.useState(false);
  const [clamped, setClamped] = React.useState(false);
  const ref = React.useRef<HTMLParagraphElement>(null);
  const id = React.useId();

  const shown = showOriginal && original ? original : text;

  // Mide si el texto pasa de 3 líneas. ResizeObserver avisa al empezar a observar y
  // cada vez que cambia el ancho.
  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const measure = () => {
      if (!expanded) setClamped(node.scrollHeight > node.clientHeight + 1);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [expanded, shown]);

  return (
    <div className="mt-4">
      <p
        id={id}
        ref={ref}
        lang={showOriginal && original ? originalLang : lang}
        className={cn(
          "text-[0.95rem] leading-relaxed text-secondary/85",
          !expanded && "line-clamp-3",
        )}
      >
        {shown}
      </p>
      {clamped || expanded ? (
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={id}
          onClick={() => setExpanded((value) => !value)}
          className="mt-2 cursor-pointer text-sm font-semibold text-secondary underline underline-offset-4 transition-colors duration-(--duration-normal) hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none"
        >
          {expanded ? labels.readLess : labels.readMore}
        </button>
      ) : null}
      {original && labels.translatedFrom ? (
        <p className="mt-3 text-xs text-muted-foreground">
          {labels.translatedFrom} ·{" "}
          <button
            type="button"
            onClick={() => setShowOriginal((value) => !value)}
            className="cursor-pointer font-semibold text-secondary underline underline-offset-4 transition-colors duration-(--duration-normal) hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none"
          >
            {showOriginal ? labels.showTranslation : labels.showOriginal}
          </button>
        </p>
      ) : null}
    </div>
  );
}
