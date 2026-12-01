"use client";

// "Mostrar más" de cada tarjeta de "Lo que debes saber": abre un modal con todos los
// puntos de esa política.
import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";

import { VENUE_ICONS } from "@/features/venues/components/venue-icons";
import type { VenueIconKey } from "@/features/venues/types";

export function VenuePolicyDialog({
  icon,
  title,
  details,
  labels,
}: {
  icon: VenueIconKey;
  title: string;
  details: string[];
  labels: { trigger: string; triggerAria: string; close: string };
}) {
  const Icon = VENUE_ICONS[icon];

  return (
    <Dialog.Root>
      <Dialog.Trigger
        aria-label={labels.triggerAria}
        className="mt-4 cursor-pointer self-start text-sm font-semibold text-secondary underline underline-offset-4 transition-colors duration-(--duration-normal) hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none"
      >
        {labels.trigger}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-100 bg-secondary/70 backdrop-blur-sm transition-opacity duration-(--duration-normal) data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup className="fixed top-1/2 left-1/2 z-100 max-h-[88svh] w-[min(34rem,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-[1.75rem] bg-card p-6 text-card-foreground shadow-card-hover transition-[opacity,transform] duration-(--duration-normal) ease-out data-ending-style:scale-[0.97] data-ending-style:opacity-0 data-starting-style:scale-[0.97] data-starting-style:opacity-0 motion-reduce:transition-none sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <span
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary/15 text-secondary"
              aria-hidden="true"
            >
              <Icon className="size-5" strokeWidth={1.75} />
            </span>
            <Dialog.Close
              aria-label={labels.close}
              className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full text-secondary transition-colors duration-(--duration-normal) hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
            >
              <X className="size-4" strokeWidth={2} aria-hidden="true" />
            </Dialog.Close>
          </div>
          <Dialog.Title className="mt-5 font-[family-name:var(--font-venues-display)] text-2xl leading-tight font-light tracking-tight text-secondary">
            {title}
          </Dialog.Title>
          <ul className="mt-5 space-y-3">
            {details.map((detail) => (
              <li
                key={detail}
                className="flex gap-3 border-b border-secondary/10 pb-3 text-[0.95rem] leading-relaxed text-secondary/85 last:border-b-0 last:pb-0"
              >
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                {detail}
              </li>
            ))}
          </ul>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
