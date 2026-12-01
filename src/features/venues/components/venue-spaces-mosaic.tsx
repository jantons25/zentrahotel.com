// Mosaico de espacios bajo el hero: 1 foto grande y 4 pequeñas. Una foto de
// habitación abre su ficha; una de un área (comedor, recepción, baño) lleva a esa
// sección de la galería. "Ver todos los espacios" abre /sede-<x>/espacios.
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { ArrowUpRight, LayoutGrid } from "lucide-react";

import { Container } from "@/components/common/container";
import { VenueHeading } from "@/features/venues/components/venue-heading";
import { VenueRoomButton } from "@/features/venues/components/venue-room-dialog";
import type { VenueMosaicItem, VenuePage } from "@/features/venues/types";
import { Link } from "@/i18n/navigation";
import { pick } from "@/lib/i18n-pick";
import { cn } from "@/lib/utils";

import styles from "./venue-sections.module.css";

const TILE =
  "group relative block h-full w-full overflow-hidden bg-secondary/10 focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white";

function TileContent({
  item,
  label,
  large,
  locale,
}: {
  item: VenueMosaicItem;
  label: string;
  large: boolean;
  locale: string;
}) {
  return (
    <>
      <Image
        src={item.photo.src}
        alt={pick(item.photo.alt, locale)}
        fill
        sizes={large ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 50vw, 25vw"}
        className={styles.media}
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-secondary/55 via-transparent to-transparent opacity-80 transition-opacity duration-(--duration-normal) group-hover:opacity-100 motion-reduce:transition-none"
      />
      <span
        className={cn(
          "absolute bottom-0 left-0 flex items-center gap-2 p-4 font-light text-white sm:p-5",
          large ? "text-lg sm:text-xl" : "text-sm sm:text-base",
        )}
      >
        {label}
        <ArrowUpRight
          className="size-4 opacity-0 transition-opacity duration-(--duration-normal) group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </span>
    </>
  );
}

export async function VenueSpacesMosaic({ venue }: { venue: VenuePage }) {
  const t = await getTranslations("venuePage.spaces");
  const locale = await getLocale();
  const galleryHref = `/${venue.slug}/espacios`;

  return (
    <section aria-labelledby="espacios-titulo" className="pt-14 md:pt-20">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <VenueHeading
              id="espacios-titulo"
              eyebrow={t("eyebrow")}
              title={t("title", { name: venue.name })}
            />
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {t("lead")}
            </p>
          </div>
          <Link
            href={galleryHref}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-secondary/25 px-5 py-2.5 text-sm font-semibold text-secondary transition-colors duration-(--duration-normal) hover:bg-secondary hover:text-secondary-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none sm:self-auto"
          >
            <LayoutGrid className="size-4" strokeWidth={1.75} aria-hidden="true" />
            {t("seeAll")}
          </Link>
        </div>

        <div className="mt-8 md:mt-10">
          <ul className="grid grid-cols-2 gap-2 overflow-hidden rounded-[1.75rem] md:h-[clamp(24rem,52vw,34rem)] md:grid-cols-4 md:grid-rows-2">
            {venue.mosaic.map((item, index) => {
              const large = index === 0;
              const label = pick(item.label, locale);
              return (
                <li
                  key={item.photo.src}
                  className={cn(
                    "aspect-[4/3] md:aspect-auto",
                    large && "col-span-2 md:row-span-2",
                  )}
                >
                  {item.roomTypeId ? (
                    <VenueRoomButton
                      roomTypeId={item.roomTypeId}
                      aria-label={t("openRoom", { room: label })}
                      className={cn(styles.tile, TILE)}
                    >
                      <TileContent item={item} label={label} large={large} locale={locale} />
                    </VenueRoomButton>
                  ) : (
                    <Link
                      href={`${galleryHref}#${item.areaId}`}
                      aria-label={t("openArea", { area: label })}
                      className={cn(styles.tile, TILE)}
                    >
                      <TileContent item={item} label={label} large={large} locale={locale} />
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>

        </div>
      </Container>
    </section>
  );
}
