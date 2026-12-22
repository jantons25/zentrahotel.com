// Sedes de Residence, con el mismo recorrido de la galería de cada sede: en escritorio los
// datos quedan fijos a la izquierda mientras avanzan las fotos, y cada foto se amplía.
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";

import { Container } from "@/components/common/container";
import { Section } from "@/components/common/section";
import { CorporateHeading } from "@/features/corporate/components/corporate-heading";
import { ResidenceBookingLink } from "@/features/corporate/components/residence-booking";
import { fontCorporateDisplay } from "@/features/corporate/config/corporate-fonts";
import { corporateLocations } from "@/features/corporate/data/corporate";
import {
  VenueGalleryPhotoButton,
  VenueGalleryViewerProvider,
} from "@/features/venues/components/gallery/venue-gallery-viewer";
import { pick } from "@/lib/i18n-pick";
import { cn } from "@/lib/utils";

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
        <CorporateHeading id="sedes-titulo" title={t("title")} lead={t("lead")} />

        <VenueGalleryViewerProvider photos={photos}>
          <ul className="mt-14 space-y-20 lg:mt-20 lg:space-y-28">
            {corporateLocations.map((location) => (
              <li
                key={location.slug}
                id={`residence-${location.slug}`}
                className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-14"
              >
                <div className="lg:sticky lg:top-[calc(var(--h-header)+1.5rem)] lg:self-start">
                  <h3 className="font-[family-name:var(--font-corporate-display)] text-3xl leading-tight sm:text-4xl">
                    {location.name}
                  </h3>
                  <p className="mt-4 leading-relaxed">
                    {pick(location.description, locale)}
                  </p>
                  <ul className="mt-6 space-y-3 text-sm font-medium">
                    {location.stats.map(({ icon: Icon, label }) => (
                      <li key={label.es} className="flex items-center gap-3">
                        <Icon
                          className="size-5 shrink-0"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                        {pick(label, locale)}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <ResidenceBookingLink
                      code={location.code}
                      name={location.name}
                    />
                  </div>
                </div>

                <figure>
                  <div className="grid grid-cols-2 gap-3">
                    {location.renders.map((render) => {
                      const alt = pick(render.alt, locale);
                      return (
                        <VenueGalleryPhotoButton
                          key={render.src}
                          index={photos.findIndex(
                            ({ src }) => src === render.src,
                          )}
                          aria-label={tGallery("open", { alt })}
                          data-reveal="image"
                          className={cn(
                            "group relative block w-full overflow-hidden rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary",
                            render.wide
                              ? "col-span-2 aspect-[3/2]"
                              : "aspect-[4/5]",
                          )}
                        >
                          <Image
                            src={render.src}
                            alt={alt}
                            fill
                            sizes={
                              render.wide
                                ? "(max-width: 1024px) 100vw, 800px"
                                : "(max-width: 1024px) 50vw, 400px"
                            }
                            className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                            style={{ objectPosition: render.position }}
                          />
                        </VenueGalleryPhotoButton>
                      );
                    })}
                  </div>
                  <figcaption className="mt-3 text-xs">
                    {t("renderNote")}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </VenueGalleryViewerProvider>
      </Container>
    </Section>
  );
}
