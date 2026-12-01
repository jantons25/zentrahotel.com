"use client";

// Ficha (modal) de un tipo de habitación, compartida por el mosaico de espacios y el
// carrusel "Tu lugar de descanso".
//
// `VenueRoomDialogProvider` guarda qué ficha está abierta y pinta el diálogo una sola
// vez; `VenueRoomButton` abre la ficha de su tipo desde cualquier parte de la página.
// Los textos llegan ya traducidos desde el servidor (ver `venue-rooms.tsx`).
import * as React from "react";
import Image from "next/image";
import { Dialog } from "@base-ui/react/dialog";
import { useTranslations } from "next-intl";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ImageOff,
  LayoutGrid,
  X,
} from "lucide-react";

import { VENUE_ICONS } from "@/features/venues/components/venue-icons";
import type { VenueIconKey, VenueRoomTypeId } from "@/features/venues/types";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export interface VenueRoomSheet {
  id: VenueRoomTypeId;
  name: string;
  description: string;
  /** Capacidad, camas, vista y clima. */
  facts: { icon: VenueIconKey; label: string }[];
  amenities: { icon: VenueIconKey; label: string }[];
  photos: { src: string; alt: string }[];
  /** Sección de este tipo en la galería de espacios. */
  galleryHref: string;
}

type OpenRoom = (id: VenueRoomTypeId) => void;

const OpenRoomContext = React.createContext<OpenRoom | null>(null);

const ROUND_BUTTON =
  "inline-flex cursor-pointer items-center justify-center rounded-full bg-secondary/55 text-white backdrop-blur transition-colors duration-(--duration-normal) hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none";

export function VenueRoomDialogProvider({
  rooms,
  bookingUrl,
  children,
}: {
  rooms: VenueRoomSheet[];
  /** Booking Engine de la sede (CTA "Ver disponibilidad"). */
  bookingUrl: string;
  children: React.ReactNode;
}) {
  const t = useTranslations("venuePage.room");
  const [openId, setOpenId] = React.useState<VenueRoomTypeId | null>(null);
  const [index, setIndex] = React.useState(0);

  const room = rooms.find((item) => item.id === openId) ?? null;
  const total = room?.photos.length ?? 0;

  const open = React.useCallback<OpenRoom>((id) => {
    setOpenId(id);
    setIndex(0);
  }, []);

  const go = (delta: number) => {
    if (total < 2) return;
    setIndex((current) => (current + delta + total) % total);
  };

  return (
    <OpenRoomContext.Provider value={open}>
      {children}

      <Dialog.Root
        open={room !== null}
        onOpenChange={(next) => {
          if (!next) setOpenId(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 z-100 bg-secondary/70 backdrop-blur-sm transition-opacity duration-(--duration-normal) data-ending-style:opacity-0 data-starting-style:opacity-0" />
          <Dialog.Popup className="fixed top-1/2 left-1/2 z-100 flex max-h-[92svh] w-[min(48rem,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-[1.75rem] bg-card text-card-foreground shadow-card-hover transition-[opacity,transform] duration-(--duration-normal) ease-out data-ending-style:scale-[0.97] data-ending-style:opacity-0 data-starting-style:scale-[0.97] data-starting-style:opacity-0 motion-reduce:transition-none">
            {room ? (
              <>
                {/* Fotos: una visible, flechas y puntos. Es el único bloque elástico:
                    cede altura para que la ficha entre en pantalla. */}
                <div className="relative min-h-[8rem] w-full shrink grow basis-[clamp(11rem,38svh,24rem)] overflow-hidden bg-secondary/10">
                  {total > 0 ? (
                    room.photos.map((photo, i) => (
                      <Image
                        key={photo.src}
                        src={photo.src}
                        alt={i === index ? photo.alt : ""}
                        aria-hidden={i !== index}
                        fill
                        sizes="(max-width: 768px) 100vw, 48rem"
                        className={cn(
                          "object-cover transition-opacity duration-(--duration-slow) motion-reduce:transition-none",
                          i === index ? "opacity-100" : "opacity-0",
                        )}
                      />
                    ))
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-accent px-6 text-center text-secondary/70">
                      <ImageOff className="size-7" strokeWidth={1.5} aria-hidden="true" />
                      <p className="text-sm">{t("noPhotos")}</p>
                    </div>
                  )}

                  <Dialog.Close
                    aria-label={t("close")}
                    className={cn(ROUND_BUTTON, "absolute top-4 right-4 size-9")}
                  >
                    <X className="size-4" strokeWidth={2} aria-hidden="true" />
                  </Dialog.Close>

                  {total > 1 ? (
                    <>
                      <button
                        type="button"
                        onClick={() => go(-1)}
                        aria-label={t("prev")}
                        className={cn(ROUND_BUTTON, "absolute top-1/2 left-4 size-10 -translate-y-1/2")}
                      >
                        <ChevronLeft className="size-5" strokeWidth={2} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => go(1)}
                        aria-label={t("next")}
                        className={cn(ROUND_BUTTON, "absolute top-1/2 right-4 size-10 -translate-y-1/2")}
                      >
                        <ChevronRight className="size-5" strokeWidth={2} aria-hidden="true" />
                      </button>
                      <div className="absolute inset-x-0 bottom-4 flex items-center justify-center gap-2">
                        {room.photos.map((photo, i) => (
                          <button
                            key={`dot-${photo.src}`}
                            type="button"
                            onClick={() => setIndex(i)}
                            aria-label={t("goTo", { index: i + 1, total })}
                            aria-current={i === index}
                            className={cn(
                              "h-1.5 cursor-pointer rounded-full transition-all duration-(--duration-normal) motion-reduce:transition-none",
                              i === index ? "w-6 bg-white" : "w-1.5 bg-white/55 hover:bg-white/80",
                            )}
                          />
                        ))}
                      </div>
                    </>
                  ) : null}
                </div>

                {/* Ficha: título, datos, descripción, servicios y CTA. Si la pantalla
                    es baja, esta parte hace scroll. */}
                <div className="flex min-h-0 shrink flex-col overflow-y-auto p-5 sm:p-7">
                  <Dialog.Title className="font-[family-name:var(--font-venues-display)] text-2xl leading-tight font-light tracking-tight text-secondary sm:text-[1.85rem]">
                    {room.name}
                  </Dialog.Title>

                  <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-secondary/80">
                    {room.facts.map((fact) => {
                      const Icon = VENUE_ICONS[fact.icon];
                      return (
                        <li key={fact.label} className="inline-flex items-center gap-1.5">
                          <Icon className="size-4 text-primary" strokeWidth={1.75} aria-hidden="true" />
                          {fact.label}
                        </li>
                      );
                    })}
                  </ul>

                  <Dialog.Description className="mt-4 text-[0.95rem] leading-relaxed text-muted-foreground">
                    {room.description}
                  </Dialog.Description>

                  <p className="mt-6 text-[0.62rem] font-semibold tracking-[0.28em] text-secondary/55 uppercase">
                    {t("amenitiesTitle")}
                  </p>
                  <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2.5 text-sm text-secondary sm:grid-cols-2">
                    {room.amenities.map((amenity) => {
                      const Icon = VENUE_ICONS[amenity.icon];
                      return (
                        <li key={amenity.label} className="flex items-center gap-3">
                          <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-accent text-secondary" aria-hidden="true">
                            <Icon className="size-4" strokeWidth={1.75} />
                          </span>
                          {amenity.label}
                        </li>
                      );
                    })}
                  </ul>

                  <div className="mt-6 flex flex-col gap-3 border-t border-secondary/12 pt-5 sm:flex-row sm:items-center sm:justify-between">
                    {total > 0 ? (
                      <Link
                        href={room.galleryHref}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-secondary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                      >
                        <LayoutGrid className="size-4" strokeWidth={1.75} aria-hidden="true" />
                        {t("gallery")}
                      </Link>
                    ) : (
                      <span />
                    )}
                    <a
                      href={bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-[0.72rem] font-semibold tracking-[0.2em] text-primary-foreground uppercase transition-colors duration-(--duration-normal) hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none"
                    >
                      {t("cta")}
                      <ArrowUpRight className="size-4" strokeWidth={2} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </>
            ) : null}
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </OpenRoomContext.Provider>
  );
}

/** Botón que abre la ficha de un tipo de habitación. */
export function VenueRoomButton({
  roomTypeId,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"button">, "type" | "onClick"> & {
  roomTypeId: VenueRoomTypeId;
}) {
  const open = React.useContext(OpenRoomContext);
  if (!open) {
    throw new Error("VenueRoomButton debe ir dentro de VenueRoomDialogProvider");
  }
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => open(roomTypeId)}
      className={cn("cursor-pointer text-left", className)}
      {...props}
    >
      {children}
    </button>
  );
}
