"use client";

// Visor a pantalla completa de la galería de espacios.
//
// `VenueGalleryViewerProvider` recibe la lista plana de fotos (en el orden de la
// página) y pinta el visor; `VenueGalleryPhotoButton` abre el visor en su foto.
// Controles: flechas en pantalla, teclado (← → y Esc), deslizar en el celular,
// contador "3 / 24" y la descripción de la foto.
import * as React from "react";
import Image from "next/image";
import { Dialog } from "@base-ui/react/dialog";
import { useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import { cn } from "@/lib/utils";

export interface VenueGalleryPhoto {
  src: string;
  alt: string;
  /** Sección a la que pertenece (tipo de habitación o área). */
  section: string;
}

const OpenContext = React.createContext<((index: number) => void) | null>(null);

const ROUND =
  "inline-flex size-11 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-(--duration-normal) hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none";

/** Desplazamiento horizontal mínimo (px) para contar un deslizamiento. */
const SWIPE_PX = 50;

export function VenueGalleryViewerProvider({
  photos,
  children,
}: {
  photos: VenueGalleryPhoto[];
  children: React.ReactNode;
}) {
  const t = useTranslations("venuePage.gallery.viewer");
  const [index, setIndex] = React.useState<number | null>(null);
  const swipeStart = React.useRef<number | null>(null);
  const total = photos.length;
  const photo = index === null ? null : photos[index];

  const go = React.useCallback(
    (delta: number) =>
      setIndex((current) =>
        current === null ? current : (current + delta + total) % total,
      ),
    [total],
  );

  React.useEffect(() => {
    if (index === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") go(-1);
      if (event.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, go]);

  return (
    <OpenContext.Provider value={setIndex}>
      {children}

      <Dialog.Root
        open={photo !== null}
        onOpenChange={(open) => {
          if (!open) setIndex(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 z-100 bg-black transition-opacity duration-(--duration-normal) data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none" />
          <Dialog.Popup
            aria-label={t("label")}
            className="fixed inset-0 z-100 flex flex-col text-white transition-opacity duration-(--duration-normal) outline-none data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none"
          >
            {photo && index !== null ? (
              <>
                <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
                  <Dialog.Close aria-label={t("close")} className={ROUND}>
                    <X className="size-5" strokeWidth={2} aria-hidden="true" />
                  </Dialog.Close>
                  <p className="text-sm font-semibold tabular-nums" aria-live="polite">
                    {t("counter", { current: index + 1, total })}
                  </p>
                  <span className="size-11" aria-hidden="true" />
                </div>

                <div
                  className="relative flex min-h-0 flex-1 touch-pan-y items-center justify-center px-2 sm:px-20"
                  onPointerDown={(event) => {
                    swipeStart.current = event.clientX;
                  }}
                  onPointerUp={(event) => {
                    if (swipeStart.current === null) return;
                    const dx = event.clientX - swipeStart.current;
                    swipeStart.current = null;
                    if (Math.abs(dx) >= SWIPE_PX) go(dx < 0 ? 1 : -1);
                  }}
                >
                  <div className="relative h-full w-full">
                    <Image
                      key={photo.src}
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="100vw"
                      className="object-contain select-none"
                      draggable={false}
                    />
                  </div>

                  {total > 1 ? (
                    <>
                      <button
                        type="button"
                        onClick={() => go(-1)}
                        aria-label={t("prev")}
                        className={cn(ROUND, "absolute top-1/2 left-3 hidden -translate-y-1/2 sm:inline-flex")}
                      >
                        <ChevronLeft className="size-5" strokeWidth={2} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => go(1)}
                        aria-label={t("next")}
                        className={cn(ROUND, "absolute top-1/2 right-3 hidden -translate-y-1/2 sm:inline-flex")}
                      >
                        <ChevronRight className="size-5" strokeWidth={2} aria-hidden="true" />
                      </button>
                    </>
                  ) : null}
                </div>

                <div className="px-4 pt-3 pb-[calc(1.25rem+env(safe-area-inset-bottom))] text-center sm:px-6">
                  <Dialog.Title className="text-[0.68rem] font-semibold tracking-[0.24em] text-white/60 uppercase">
                    {photo.section}
                  </Dialog.Title>
                  <Dialog.Description className="mx-auto mt-1.5 max-w-2xl text-sm leading-relaxed text-white/90">
                    {photo.alt}
                  </Dialog.Description>
                  {/* En el celular las flechas van abajo (además de deslizar). */}
                  {total > 1 ? (
                    <div className="mt-3 flex justify-center gap-3 sm:hidden">
                      <button type="button" onClick={() => go(-1)} aria-label={t("prev")} className={ROUND}>
                        <ChevronLeft className="size-5" strokeWidth={2} aria-hidden="true" />
                      </button>
                      <button type="button" onClick={() => go(1)} aria-label={t("next")} className={ROUND}>
                        <ChevronRight className="size-5" strokeWidth={2} aria-hidden="true" />
                      </button>
                    </div>
                  ) : null}
                </div>
              </>
            ) : null}
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </OpenContext.Provider>
  );
}

/** Foto de la galería que abre el visor en su posición. */
export function VenueGalleryPhotoButton({
  index,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"button">, "type" | "onClick"> & { index: number }) {
  const open = React.useContext(OpenContext);
  if (!open) {
    throw new Error("VenueGalleryPhotoButton debe ir dentro de VenueGalleryViewerProvider");
  }
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => open(index)}
      className={cn("cursor-zoom-in", className)}
      {...props}
    >
      {children}
    </button>
  );
}
