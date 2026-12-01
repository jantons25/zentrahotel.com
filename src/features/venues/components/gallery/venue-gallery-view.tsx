// Página /sede-<x>/espacios: galería de la sede al estilo de un recorrido fotográfico.
//
// - Barra superior: volver a la landing y "Compartir".
// - "Recorrido fotográfico": una miniatura por categoría que baja a su sección.
// - Secciones: título y línea de servicios a la izquierda; fotos a la derecha (una
//   ancha y luego pares). Cada foto abre el visor a pantalla completa.
// - Botón flotante "Reservar" abajo al centro (motor de Cloudbeds en ventana emergente).
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { ChevronLeft } from "lucide-react";

import { Container } from "@/components/common/container";
import { VenueFloatingBook } from "@/features/venues/components/venue-booking-aside";
import { roomFacts } from "@/features/venues/components/venue-room-facts";
import {
  VenueGalleryPhotoButton,
  VenueGalleryViewerProvider,
  type VenueGalleryPhoto,
} from "@/features/venues/components/gallery/venue-gallery-viewer";
import { VenueShareButton } from "@/features/venues/components/gallery/venue-share-button";
import { fontVenuesDisplay } from "@/features/venues/config/venues-fonts";
import { venuePages } from "@/features/venues/data/venue-pages";
import type { VenuePhoto, VenueSlug } from "@/features/venues/types";
import { Link } from "@/i18n/navigation";
import { pick } from "@/lib/i18n-pick";
import { cn } from "@/lib/utils";

import styles from "../venue-sections.module.css";

interface GallerySection {
  id: string;
  name: string;
  features: string;
  photos: VenuePhoto[];
  /** Posición de la primera foto de la sección en la lista plana del visor. */
  offset: number;
}

type Row =
  | { kind: "wide"; items: [number] }
  | { kind: "single"; items: [number] }
  | { kind: "pair"; items: [number, number] };

// Una foto ancha (si la primera es horizontal) y después pares. La que queda sola
// va ancha si es horizontal o a media columna si es vertical.
function toRows(photos: VenuePhoto[]): Row[] {
  const rows: Row[] = [];
  let i = 0;
  if (photos[0]?.orientation === "landscape") {
    rows.push({ kind: "wide", items: [0] });
    i = 1;
  }
  while (i < photos.length) {
    if (i + 1 < photos.length) {
      rows.push({ kind: "pair", items: [i, i + 1] });
      i += 2;
    } else {
      rows.push({
        kind: photos[i].orientation === "landscape" ? "wide" : "single",
        items: [i],
      });
      i += 1;
    }
  }
  return rows;
}

export async function VenueGalleryView({ slug }: { slug: VenueSlug }) {
  const venue = venuePages[slug];
  const t = await getTranslations("venuePage");
  const locale = await getLocale();

  // Secciones: cada tipo de habitación con fotos y luego las áreas comunes.
  const sections: GallerySection[] = [];
  let offset = 0;
  const add = (section: Omit<GallerySection, "offset">) => {
    sections.push({ ...section, offset });
    offset += section.photos.length;
  };
  for (const room of venue.roomTypes) {
    if (room.photos.length === 0) continue;
    const features = [
      ...roomFacts(room, t, locale).map((fact) => fact.label),
      ...room.extras.map((key) => t(`amenities.${key}`)),
    ];
    add({
      id: room.id,
      name: pick(room.name, locale),
      features: features.join(" · "),
      photos: room.photos,
    });
  }
  for (const area of venue.areas) {
    add({
      id: area.id,
      name: pick(area.name, locale),
      features: pick(area.features, locale),
      photos: area.photos,
    });
  }

  const viewerPhotos: VenueGalleryPhoto[] = sections.flatMap((section) =>
    section.photos.map((photo) => ({
      src: photo.src,
      alt: pick(photo.alt, locale),
      section: section.name,
    })),
  );

  return (
    <div className={cn(fontVenuesDisplay.variable, "pb-32")}>
      <VenueGalleryViewerProvider photos={viewerPhotos}>
        {/* Franja oscura bajo la barra de navegación (que es transparente arriba,
            como sobre el hero de las demás páginas). */}
        <header className="mt-[calc(var(--h-navbar)*-1)] bg-secondary pt-[var(--h-navbar)] text-white">
          <Container className="pt-5 pb-12 md:pb-16">
            <div className="flex items-center justify-between gap-4">
              <Link
                href={`/${venue.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full py-2 pr-3 pl-1 text-sm font-semibold text-white/90 transition-colors duration-(--duration-normal) hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
              >
                <ChevronLeft className="size-5" strokeWidth={2} aria-hidden="true" />
                {t("gallery.back", { name: venue.name })}
              </Link>
              <VenueShareButton
                title={t("gallery.metaTitle", { name: venue.name })}
                labels={{ share: t("gallery.share"), copied: t("gallery.copied") }}
              />
            </div>
            <p className="mt-8 flex items-center gap-3 text-[0.68rem] font-semibold tracking-[0.28em] text-white/70 uppercase md:mt-12">
              <span className="h-px w-8 bg-primary" aria-hidden="true" />
              {venue.name}
            </p>
            <h1 className="mt-4 font-[family-name:var(--font-venues-display)] text-[clamp(2.25rem,5vw,3.75rem)] leading-[1] font-light tracking-[-0.02em]">
              {t("gallery.title")}
            </h1>
            <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-white/80">
              {t("gallery.lead", { name: venue.name, count: viewerPhotos.length })}
            </p>
          </Container>
        </header>

        <Container>
          <nav aria-label={t("gallery.indexAria")} className="mt-10">
            <ul className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className={cn(
                      styles.tile,
                      "group block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary",
                    )}
                  >
                    <span className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-secondary/10">
                      <Image
                        src={section.photos[0].src}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 200px"
                        className={styles.media}
                      />
                    </span>
                    <span className="mt-2.5 block text-sm leading-snug font-medium text-secondary group-hover:text-primary">
                      {section.name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Container>

        <Container className="mt-16 space-y-16 md:mt-24 md:space-y-24">
          {sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-titulo`}
              className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12"
            >
              <div className="lg:sticky lg:top-[calc(var(--h-header)+1.5rem)] lg:self-start">
                <h2
                  id={`${section.id}-titulo`}
                  className="font-[family-name:var(--font-venues-display)] text-[clamp(1.6rem,2.6vw,2.25rem)] leading-tight font-light tracking-tight text-secondary"
                >
                  {section.name}
                </h2>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-muted-foreground">
                  {section.features}
                </p>
                <p className="mt-3 text-xs font-semibold tracking-[0.18em] text-secondary/55 uppercase">
                  {t("gallery.photos", { count: section.photos.length })}
                </p>
              </div>

              <div className="space-y-2.5">
                {toRows(section.photos).map((row) => (
                  <div
                    key={row.items.join("-")}
                    className={cn(
                      "grid gap-2.5",
                      row.kind === "pair" ? "grid-cols-2" : "grid-cols-1",
                      row.kind === "single" && "w-1/2",
                    )}
                  >
                    {row.items.map((photoIndex) => {
                      const photo = section.photos[photoIndex];
                      const alt = pick(photo.alt, locale);
                      const bothPortrait =
                        row.kind === "pair" &&
                        row.items.every((i) => section.photos[i].orientation === "portrait");
                      return (
                        <VenueGalleryPhotoButton
                          key={photo.src}
                          index={section.offset + photoIndex}
                          aria-label={t("gallery.open", { alt })}
                          className={cn(
                            styles.tile,
                            "relative block w-full overflow-hidden rounded-xl bg-secondary/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary",
                            row.kind === "wide" && "aspect-[3/2]",
                            row.kind === "single" && "aspect-[4/5]",
                            row.kind === "pair" && (bothPortrait ? "aspect-[4/5]" : "aspect-[4/3]"),
                          )}
                        >
                          <Image
                            src={photo.src}
                            alt={alt}
                            fill
                            sizes={
                              row.kind === "wide"
                                ? "(max-width: 1024px) 100vw, 800px"
                                : "(max-width: 1024px) 50vw, 400px"
                            }
                            className={styles.media}
                          />
                        </VenueGalleryPhotoButton>
                      );
                    })}
                  </div>
                ))}
              </div>
            </section>
          ))}
        </Container>
      </VenueGalleryViewerProvider>

      <VenueFloatingBook venue={venue} />
    </div>
  );
}
