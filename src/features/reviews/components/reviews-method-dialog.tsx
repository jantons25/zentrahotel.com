"use client";

// "¿Cómo calculamos la nota?": modal con la metodología de la sección de reseñas
// (mismo patrón que los modales de "Lo que debes saber").
import { Dialog } from "@base-ui/react/dialog";
import { Info, X } from "lucide-react";

export function ReviewsMethodDialog({
  labels,
  items,
  updated,
}: {
  labels: { trigger: string; title: string; close: string };
  items: { title: string; body: string }[];
  updated: string;
}) {
  return (
    <Dialog.Root>
      <Dialog.Trigger className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-secondary underline underline-offset-4 transition-colors duration-(--duration-normal) hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none">
        <Info className="size-4" strokeWidth={1.75} aria-hidden="true" />
        {labels.trigger}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-100 bg-secondary/70 backdrop-blur-sm transition-opacity duration-(--duration-normal) data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup className="fixed top-1/2 left-1/2 z-100 max-h-[88svh] w-[min(38rem,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-[1.75rem] bg-card p-6 text-card-foreground shadow-card-hover transition-[opacity,transform] duration-(--duration-normal) ease-out data-ending-style:scale-[0.97] data-ending-style:opacity-0 data-starting-style:scale-[0.97] data-starting-style:opacity-0 motion-reduce:transition-none sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <Dialog.Title className="font-[family-name:var(--font-venues-display)] text-2xl leading-tight font-light tracking-tight text-secondary">
              {labels.title}
            </Dialog.Title>
            <Dialog.Close
              aria-label={labels.close}
              className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-secondary transition-colors duration-(--duration-normal) hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
            >
              <X className="size-4" strokeWidth={2} aria-hidden="true" />
            </Dialog.Close>
          </div>
          <dl className="mt-6 space-y-5">
            {items.map((item) => (
              <div
                key={item.title}
                className="border-b border-secondary/10 pb-5 last:border-b-0 last:pb-0"
              >
                <dt className="text-[0.95rem] font-semibold text-secondary">
                  {item.title}
                </dt>
                <dd className="mt-1.5 text-[0.93rem] leading-relaxed text-secondary/80">
                  {item.body}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 rounded-2xl bg-accent px-4 py-3 text-xs leading-relaxed text-secondary/80">
            {updated}
          </p>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
