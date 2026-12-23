// Sedes de Residence en tres tarjetas: hasta tres fotos que se pasan con flechas y dos
// líneas por sede. Al tocar la foto se abre el visor con los renders de las tres.
import { getLocale, getTranslations } from "next-intl/server";
import { MapPin } from "lucide-react";

import { Container } from "@/components/common/container";
import { Section } from "@/components/common/section";
import { CorporateHeading } from "@/features/corporate/components/corporate-heading";
import { LocationPhotos } from "@/features/corporate/components/location-photos";
import { fontCorporateDisplay } from "@/features/corporate/config/corporate-fonts";
import { corporateLocations } from "@/features/corporate/data/corporate";
import { VenueGalleryViewerProvider } from "@/features/venues/components/gallery/venue-gallery-viewer";
import { pick } from "@/lib/i18n-pick";

export async function CorporateLocations() {
  const t = await getTranslations("corporate.locations");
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
            {corporateLocations.map((location) => (
              <li
                key={location.slug}
                data-reveal=""
                className="overflow-hidden rounded-lg bg-card shadow-card"
              >
                <LocationPhotos
                  name={location.name}
                  photos={location.renders.slice(0, 3).map((render) => ({
                    src: render.src,
                    alt: pick(render.alt, locale),
                    position: render.position,
                    index: photos.findIndex(({ src }) => src === render.src),
                  }))}
                />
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
            ))}
          </ul>
        </VenueGalleryViewerProvider>
        <p className="mt-4 text-xs">{t("renderNote")}</p>
      </Container>
    </Section>
  );
}
