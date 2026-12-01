"use client";

// "Mostrar más" en línea: los hijos marcados con `data-extra` quedan ocultos hasta que
// se pulsa el botón (lo resuelve el CSS de `.expandable`).
import * as React from "react";

import { cn } from "@/lib/utils";

import styles from "./venue-sections.module.css";

export function VenueExpandable({
  moreLabel,
  lessLabel,
  className,
  buttonClassName,
  children,
}: {
  moreLabel: string;
  lessLabel: string;
  className?: string;
  buttonClassName?: string;
  children: React.ReactNode;
}) {
  const [expanded, setExpanded] = React.useState(false);
  const id = React.useId();

  return (
    <>
      <div
        id={id}
        data-expanded={expanded}
        className={cn(styles.expandable, className)}
      >
        {children}
      </div>
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={id}
        onClick={() => setExpanded((value) => !value)}
        className={cn(
          "mt-6 inline-flex cursor-pointer items-center rounded-full border border-secondary/25 px-6 py-3 text-sm font-semibold text-secondary transition-colors duration-(--duration-normal) hover:bg-secondary hover:text-secondary-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none",
          buttonClassName,
        )}
      >
        {expanded ? lessLabel : moreLabel}
      </button>
    </>
  );
}
