// Desayuno y comedores (fotos reales): cinta continua de derecha a izquierda sobre una pared
// pintada a dos tonos. La lista va duplicada para que el bucle no corte, y se detiene al
// pasar el puntero por las fotos.
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";

import { Container } from "@/components/common/container";
import { Section } from "@/components/common/section";
import { CorporateHeading } from "@/features/corporate/components/corporate-heading";
import { fontCorporateDisplay } from "@/features/corporate/config/corporate-fonts";
import { corporateGallery } from "@/features/corporate/data/corporate";
import { pick } from "@/lib/i18n-pick";
import { cn } from "@/lib/utils";

import styles from "./corporate.module.css";

export async function CorporateGallery() {
  const t = await getTranslations("corporate.gallery");
  const locale = await getLocale();
  const total = corporateGallery.length;

  return (
    <Section
      id="galeria"
      aria-labelledby="galeria-titulo"
      className={`${fontCorporateDisplay.variable} ${styles.paintedWall} text-secondary`}
    >
      <Container>
        <CorporateHeading
          id="galeria-titulo"
          title={t("title")}
          lead={t("lead")}
        />
        <div className={cn(styles.carousel, "mt-12")}>
          <ul aria-label={t("carouselAria")} className={styles.carouselTrack}>
            {[...corporateGallery, ...corporateGallery].map(
              ({ src, alt, venue }, position) => {
                const clone = position >= total;
                return (
                  <li
                    key={position}
                    aria-hidden={clone}
                    className={cn(
                      styles.carouselSlide,
                      clone && styles.carouselClone,
                    )}
                  >
                    <figure>
                      <div className="relative aspect-[3/4] overflow-hidden rounded-lg">
                        {/* `eager`: con `lazy` cada foto entraría en blanco. */}
                        <Image
                          src={src}
                          alt={clone ? "" : pick(alt, locale)}
                          fill
                          loading="eager"
                          fetchPriority="low"
                          sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 300px"
                          className="object-cover"
                        />
                      </div>
                      <figcaption className="mt-3 text-sm font-medium">
                        {venue}
                      </figcaption>
                    </figure>
                  </li>
                );
              },
            )}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
