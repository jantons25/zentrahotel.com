// Presentación de un hotel en la home: dos marcos verticales que rotan fotos, subtítulo,
// título, descripción, botón al Booking Engine de la sede y, al pie, su calificación
// en cada OTA.
//
// `reversed` manda las fotos a la derecha (en escritorio) para alternar el ritmo entre
// las tres sedes. La foto alta queda siempre del lado del texto, con un marco verde
// desfasado detrás. En móvil las fotos van siempre primero.
import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import { ArrowUpRight, Star } from "lucide-react";

import { Container } from "@/components/common/container";
import { Section } from "@/components/common/section";
import {
  HotelIntroPhotoFrame,
  type HotelIntroFramePhoto,
} from "@/features/hotel-intros/components/hotel-intro-photo-frame";
import { OtaLogo, otaNames } from "@/features/hotel-intros/components/ota-logo";
import { fontHotelIntrosDisplay } from "@/features/hotel-intros/config/hotel-intros-fonts";
import type { HotelIntro } from "@/features/hotel-intros/types";
import { propertyBookingUrl } from "@/lib/booking";
import { pick } from "@/lib/i18n-pick";
import { cn } from "@/lib/utils";

import styles from "./hotel-intro-section.module.css";

const FRAME_SIZES = "(min-width: 1280px) 26rem, (min-width: 1024px) 32vw, 50vw";
// Cada foto dura 3 s: los dos marcos de un hotel van desfasados 1.5 s (media foto) y
// cada hotel suma 0.5 s más, para que nunca cambien todos a la vez.
const FRAME_OFFSET_MS = 1500;
const HOTEL_OFFSET_MS = 500;

type Props = {
  intro: HotelIntro;
  /** Posición de la sección (0, 1, 2): numera el subtítulo y alterna el fondo. */
  index: number;
  total: number;
  reversed?: boolean;
};

export async function HotelIntroSection({
  intro,
  index,
  total,
  reversed = false,
}: Props) {
  const t = await getTranslations("home.hotelIntros");
  const locale = await getLocale();
  const format = await getFormatter();
  const titleId = `${intro.anchor}-titulo`;
  const [lowPhotos, tallPhotos]: HotelIntroFramePhoto[][] = intro.photos.map(
    (frame) =>
      frame.map((photo) => ({
        src: photo.src,
        alt: pick(photo.alt, locale),
        label: pick(photo.label, locale),
      })),
  );

  return (
    <Section
      id={intro.anchor}
      aria-labelledby={titleId}
      className={cn(
        fontHotelIntrosDisplay.variable,
        "scroll-mt-(--h-header)",
        index % 2 === 1 ? "bg-muted" : "bg-background",
      )}
    >
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Fotos: la baja hacia afuera, la alta junto al texto. */}
          <div
            className={cn(
              styles.reveal,
              "lg:col-span-7",
              reversed && "lg:order-2",
            )}
            style={{ "--reveal-delay": "0ms" } as React.CSSProperties}
          >
            <div
              className={cn(
                "flex items-center gap-4 sm:gap-6",
                reversed && "lg:flex-row-reverse",
              )}
            >
              <HotelIntroPhotoFrame
                photos={lowPhotos}
                offsetMs={index * HOTEL_OFFSET_MS}
                sizes={FRAME_SIZES}
                className="aspect-[3/4] w-[44%]"
              />
              <div className="relative w-[56%]">
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border border-primary/60 sm:translate-x-5 sm:translate-y-5",
                    reversed && "lg:-translate-x-5",
                  )}
                />
                <HotelIntroPhotoFrame
                  photos={tallPhotos}
                  offsetMs={index * HOTEL_OFFSET_MS + FRAME_OFFSET_MS}
                  sizes={FRAME_SIZES}
                  className="aspect-[2/3] w-full"
                />
              </div>
            </div>
          </div>

          {/* Texto */}
          <div
            className={cn(styles.reveal, "lg:col-span-5")}
            style={{ "--reveal-delay": "120ms" } as React.CSSProperties}
          >
            <p className="flex items-center gap-3 text-[0.72rem] font-semibold tracking-[0.28em] text-secondary/70 uppercase">
              <span className="h-px w-8 bg-primary" aria-hidden="true" />
              {pick(intro.eyebrow, locale)}
            </p>
            <h2
              id={titleId}
              className="mt-6 font-[family-name:var(--font-hotel-intros-display)] text-[clamp(2.1rem,4.2vw,3.5rem)] leading-[1.02] font-light tracking-[-0.02em] text-balance text-secondary"
            >
              {pick(intro.title, locale)}
            </h2>
            <p className="mt-6 text-[0.95rem] leading-relaxed text-muted-foreground">
              {pick(intro.description, locale)}
            </p>

            <div className="mt-9 flex items-center gap-5">
              <a
                href={propertyBookingUrl(intro.propertyCode)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("ctaAria", { name: intro.name })}
                className="group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-3.5 text-[0.72rem] font-semibold tracking-[0.2em] text-primary-foreground uppercase shadow-card transition-colors duration-(--duration-normal) hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none"
              >
                {t("ctaBook")}
                <ArrowUpRight
                  className="size-4 transition-transform duration-(--duration-normal) group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </a>
              <span
                className="font-mono text-[0.7rem] tracking-[0.18em] text-secondary/45"
                aria-hidden="true"
              >
                {(index + 1).toString().padStart(2, "0")} /{" "}
                {total.toString().padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>

        {/* Calificaciones en OTAs */}
        <ul
          aria-label={t("ratingsAria", { name: intro.name })}
          className="mt-14 flex flex-wrap justify-start gap-x-14 gap-y-6 border-t border-secondary/10 pt-10 sm:justify-center lg:mt-20"
        >
          {intro.ratings.map((rating) => {
            const decimals = rating.score === rating.scale ? 0 : 1;
            const score = format.number(rating.score, {
              minimumFractionDigits: decimals,
              maximumFractionDigits: decimals,
            });
            return (
              <li key={rating.ota} className="flex items-center gap-4">
                <OtaLogo ota={rating.ota} />
                <div>
                  <p className="flex items-center gap-2 text-secondary">
                    <span className="text-xl font-semibold tracking-tight">
                      {score}
                      <span className="text-sm font-medium text-secondary/55">
                        /{rating.scale}
                      </span>
                    </span>
                    <Star
                      className="size-4 fill-primary text-primary"
                      aria-hidden="true"
                    />
                    {rating.label ? (
                      <span className="text-sm font-semibold text-secondary">
                        {pick(rating.label, locale)}
                      </span>
                    ) : null}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {t("reviews", {
                      count: rating.reviews,
                      ota: otaNames[rating.ota],
                    })}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
