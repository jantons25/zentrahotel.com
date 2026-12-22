// Sedes de Residence en tres tarjetas: una foto y dos líneas por sede. Al tocar la foto
// se abre el visor con los renders de las tres.
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { MapPin } from "lucide-react";

import { Container } from "@/components/common/container";
import { Section } from "@/components/common/section";
import { CorporateHeading } from "@/features/corporate/components/corporate-heading";
import { fontCorporateDisplay } from "@/features/corporate/config/corporate-fonts";
import { corporateLocations } from "@/features/corporate/data/corporate";
import {
  VenueGalleryPhotoButton,
  VenueGalleryViewerProvider,
} from "@/features/venues/components/gallery/venue-gallery-viewer";
import { pick } from "@/lib/i18n-pick";

export async function CorporateLocations() {
  const t = await getTranslations("corporate.locations");
  const tGallery = await getTranslations("venuePage.gallery");
  const locale = await getLocale();

  const photos = corporateLocations.flatMap((location) =>
    location.renders.map((render) => ({
      src: render.src,
      alt: pick(render.alt, locale),
      section: `${location.name} (${t("renderNote")})`,
    })),
  );

  return (
    <Section
      id="sedes"
      aria-labelledby="sedes-titulo"
      className={`${fontCorporateDisplay.variable} bg-(--residence-sage) text-secondary`}
    >
      <Container>
        <CorporateHeading
          id="sedes-titulo"
          title={t("title")}
          lead={t("lead")}
        />

        <VenueGalleryViewerProvider photos={photos}>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {corporateLocations.map((location) => {
              const [cover] = location.renders;
              const alt = pick(cover.alt, locale);
              return (
                <li
                  key={location.slug}
                  data-reveal=""
                  className="overflow-hidden rounded-lg bg-card shadow-card"
                >
                  <VenueGalleryPhotoButton
                    index={photos.findIndex(({ src }) => src === cover.src)}
                    aria-label={tGallery("open", { alt })}
                    className="group relative block aspect-[4/3] w-full overflow-hidden focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
                  >
                    <Image
                      src={cover.src}
                      alt={alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      style={{ objectPosition: cover.position }}
                    />
                  </VenueGalleryPhotoButton>
                  <div className="p-5">
                    <h3 className="font-[family-name:var(--font-corporate-display)] text-2xl leading-tight">
                      {location.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-secondary/80">
                      {pick(location.description, locale)}
                    </p>
                    <p className="mt-3 flex items-center gap-2 text-sm font-semibold">
                      <MapPin className="size-4 shrink-0" aria-hidden="true" />
                      {location.address}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </VenueGalleryViewerProvider>
        <p className="mt-4 text-xs">{t("renderNote")}</p>
      </Container>
    </Section>
  );
}
