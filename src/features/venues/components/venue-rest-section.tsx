// "Tu lugar de descanso": una tarjeta por tipo de habitación (foto, nombre, camas y
// capacidad) en un carrusel horizontal. Cada tarjeta abre la ficha del tipo.
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { ImageOff } from "lucide-react";

import { VenueHeading } from "@/features/venues/components/venue-heading";
import { VenueRestCarousel } from "@/features/venues/components/venue-rest-carousel";
import { VenueRoomButton } from "@/features/venues/components/venue-room-dialog";
import type { VenuePage } from "@/features/venues/types";
import { pick } from "@/lib/i18n-pick";
import { cn } from "@/lib/utils";

import styles from "./venue-sections.module.css";

export async function VenueRestSection({ venue }: { venue: VenuePage }) {
  const t = await getTranslations("venuePage");
  const locale = await getLocale();

  return (
    <section aria-labelledby="descanso-titulo" className="py-12 md:py-14">
      <VenueRestCarousel
        heading={
          <VenueHeading
            id="descanso-titulo"
            eyebrow={t("rest.eyebrow", { count: venue.roomTypes.length })}
            title={t("rest.title")}
          />
        }
        labels={{
          prev: t("rest.prev"),
          next: t("rest.next"),
          region: t("rest.region"),
        }}
      >
        {venue.roomTypes.map((room) => {
          const name = pick(room.name, locale);
          const capacity = t("room.capacity", { count: room.capacity });
          const cover = room.photos[0];
          return (
            <li
              key={room.id}
              className="w-[80%] shrink-0 snap-start sm:w-[calc((100%-1.25rem)/2)]"
            >
              <VenueRoomButton
                roomTypeId={room.id}
                className={cn(
                  styles.tile,
                  "group block w-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary",
                )}
              >
                <span className="relative block aspect-[3/2] overflow-hidden rounded-2xl bg-secondary/10">
                  {cover ? (
                    <Image
                      src={cover.src}
                      alt={pick(cover.alt, locale)}
                      fill
                      sizes="(max-width: 640px) 80vw, (max-width: 1024px) 45vw, 22rem"
                      className={styles.media}
                    />
                  ) : (
                    <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-accent text-secondary/65">
                      <ImageOff className="size-6" strokeWidth={1.5} aria-hidden="true" />
                      <span className="text-xs">{t("rest.noPhotos")}</span>
                    </span>
                  )}
                </span>
                <span className="mt-4 block text-lg font-semibold tracking-tight text-secondary group-hover:text-primary">
                  {name}
                </span>
                <span className="mt-1 block text-sm text-muted-foreground">
                  {room.beds ? `${pick(room.beds, locale)} · ${capacity}` : capacity}
                </span>
              </VenueRoomButton>
            </li>
          );
        })}
      </VenueRestCarousel>
    </section>
  );
}
