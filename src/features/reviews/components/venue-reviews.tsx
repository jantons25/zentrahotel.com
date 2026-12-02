// Sección "Opiniones" de la página de sede (docs/plan-resenas-sedes.md, D6–D7):
//
// 1. Encabezado y nota general (★ 4,2 · 689 reseñas).
// 2. Fila con la distribución 5→1 y las seis categorías (en celular, la distribución
//    arriba y las categorías en dos columnas).
// 3. Reseñas elegidas en dos columnas (en celular, 3 visibles y "Ver las N reseñas").
// 4. Franja "Reseñas reunidas de" con la nota original de cada plataforma y el modal
//    "¿Cómo calculamos la nota?".
//
// Todas las cifras se calculan desde `data/venue-reviews.ts` con `lib/normalize.ts`.
// No se publica `AggregateRating`/`Review` en JSON-LD (D8 del plan).
import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import {
  ArrowUpRight,
  BedDouble,
  Building2,
  ConciergeBell,
  MapPin,
  SprayCan,
  Star,
  Tag,
  type LucideIcon,
} from "lucide-react";

import { Container } from "@/components/common/container";
import { Section } from "@/components/common/section";
import { OtaLogo, otaNames } from "@/features/reviews/components/ota-logo";
import { ReviewText } from "@/features/reviews/components/review-text";
import { ReviewsMethodDialog } from "@/features/reviews/components/reviews-method-dialog";
import {
  REVIEWS_UPDATED_AT,
  venueReviews,
} from "@/features/reviews/data/venue-reviews";
import {
  categories,
  distribution,
  otaRatings,
  overall,
  roundToTenth,
  toFive,
} from "@/features/reviews/lib/normalize";
import type {
  GuestReview,
  OtaSource,
  RatingScale,
  VenueId,
  ZentraCategory,
} from "@/features/reviews/types";
import { VenueExpandable } from "@/features/venues/components/venue-expandable";
import { VenueHeading } from "@/features/venues/components/venue-heading";
import type { VenuePage, VenueSlug } from "@/features/venues/types";
import { pick } from "@/lib/i18n-pick";
import { cn } from "@/lib/utils";

const VENUE_BY_SLUG: Record<VenueSlug, VenueId> = {
  "sede-balta": "balta",
  "sede-plaza": "plaza",
  "sede-san-jose": "san-jose",
};

const CATEGORY_ICONS: Record<ZentraCategory, LucideIcon> = {
  cleanliness: SprayCan,
  service: ConciergeBell,
  comfort: BedDouble,
  facilities: Building2,
  location: MapPin,
  value: Tag,
};

/** Reseñas visibles en celular y tablet antes de "Ver las N reseñas". */
const VISIBLE_ON_MOBILE = 3;

type Formatter = Awaited<ReturnType<typeof getFormatter>>;

/** Nota en su escala, como la muestra la OTA: sin decimales si es la máxima. */
function formatScore(format: Formatter, score: number, scale: RatingScale) {
  const decimals = score === scale ? 0 : 1;
  return format.number(score, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/** Nota unificada sobre 5, siempre con un decimal ("4,2"). */
function formatFive(format: Formatter, score: number) {
  return format.number(roundToTenth(score), {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
}

/** "2026-11" → "noviembre de 2026"; "2025" se deja como está. */
function formatReviewDate(format: Formatter, date: string) {
  const [year, month] = date.split("-").map(Number);
  if (!month) return String(year);
  return format.dateTime(new Date(Date.UTC(year, month - 1, 15)), {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function Stars({ value, label }: { value: number; label: string }) {
  const stars = Array.from({ length: 5 }, (_, index) => (
    <Star
      key={index}
      className="size-3.5 shrink-0 fill-current"
      strokeWidth={0}
    />
  ));
  return (
    <span role="img" aria-label={label} className="relative inline-flex">
      <span className="flex gap-0.5 text-secondary/15" aria-hidden="true">
        {stars}
      </span>
      <span
        className="absolute inset-y-0 left-0 flex gap-0.5 overflow-hidden text-primary"
        style={{ width: `${(value / 5) * 100}%` }}
        aria-hidden="true"
      >
        {stars}
      </span>
    </span>
  );
}

export async function VenueReviews({ venue }: { venue: VenuePage }) {
  const data = venueReviews[VENUE_BY_SLUG[venue.slug]];
  const summary = overall(data.sources);
  if (!summary) return null;

  const t = await getTranslations("venuePage.reviews");
  const locale = await getLocale();
  const format = await getFormatter();

  const bars = distribution(data.sources);
  const categoryRatings = categories(data.sources);
  const platforms = otaRatings(data.sources);
  const reviews = data.reviews;

  // Ficha a la que enlaza cada plataforma: la de más reseñas (Airbnb tiene varias).
  const mainSource = (ota: OtaSource["ota"]) =>
    data.sources
      .filter((source) => source.ota === ota)
      .sort((a, b) => b.reviews - a.reviews)[0];
  const listingsOf = (ota: OtaSource["ota"]) =>
    data.sources.filter((source) => source.ota === ota && source.reviews > 0)
      .length;

  const overallScore = formatFive(format, summary.score);
  const updated = format.dateTime(new Date(`${REVIEWS_UPDATED_AT}T12:00:00Z`), {
    dateStyle: "long",
    timeZone: "UTC",
  });

  const renderReview = (review: GuestReview, index: number) => {
    const translated = review.originalLocale !== locale;
    const text = pick(review.text, locale);
    const ota = otaNames[review.ota];
    const score = formatScore(format, review.score, review.scale);
    const scoreFive = toFive(review.score, review.scale);

    return (
      <li
        key={review.id}
        data-extra={index >= VISIBLE_ON_MOBILE ? "" : undefined}
        className="lg:block!"
      >
        <article className="flex h-full flex-col">
          <div className="flex items-center gap-4">
            <span
              className="relative grid size-12 shrink-0 place-items-center rounded-full bg-primary/15 font-[family-name:var(--font-venues-display)] text-xl text-secondary"
              aria-hidden="true"
            >
              {review.firstName.charAt(0)}
              <OtaLogo
                ota={review.ota}
                size="xs"
                className="absolute -right-1 -bottom-1"
              />
            </span>
            <div className="min-w-0">
              <h3 className="font-semibold text-secondary">
                {review.firstName}
              </h3>
              {review.origin ? (
                <p className="text-sm text-muted-foreground">
                  {pick(review.origin, locale)}
                </p>
              ) : null}
            </div>
          </div>

          <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-secondary/75">
            <Stars
              value={scoreFive}
              label={t("starsAria", { score: formatFive(format, scoreFive) })}
            />
            <span aria-hidden="true">·</span>
            <time dateTime={review.date}>
              {formatReviewDate(format, review.date)}
            </time>
            {review.tripType ? (
              <>
                <span aria-hidden="true">·</span>
                <span>{t(`tripType.${review.tripType}`)}</span>
              </>
            ) : null}
          </p>

          <ReviewText
            text={text}
            original={
              translated ? review.text[review.originalLocale] : undefined
            }
            lang={locale}
            originalLang={review.originalLocale}
            labels={{
              readMore: t("readMore"),
              readLess: t("readLess"),
              translatedFrom: translated
                ? t(`translatedFrom.${review.originalLocale}`)
                : undefined,
              showOriginal: t("showOriginal"),
              showTranslation: t("showTranslation"),
            }}
          />

          <a
            href={review.url}
            target="_blank"
            rel="noopener noreferrer nofollow"
            aria-label={t("guestScoreAria", {
              score,
              scale: review.scale,
              ota,
            })}
            className="mt-auto inline-flex items-center gap-1.5 self-start pt-4 text-xs font-semibold text-muted-foreground transition-colors duration-(--duration-normal) hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none"
          >
            {t("guestScore", { score, scale: review.scale, ota })}
            <ArrowUpRight
              className="size-3.5"
              strokeWidth={2}
              aria-hidden="true"
            />
          </a>
        </article>
      </li>
    );
  };

  const reviewList = (
    <ul
      aria-label={t("listAria", { name: venue.name })}
      className="grid grid-cols-1 gap-x-16 gap-y-12 lg:grid-cols-2"
    >
      {reviews.map(renderReview)}
    </ul>
  );

  return (
    <Section
      aria-labelledby="resenas-titulo"
      id="resenas"
      className="bg-background pt-0 md:pt-0 lg:pt-0"
    >
      {/* La línea cierra la zona de dos columnas (servicios y tarjeta de reserva). */}
      <Container>
        <div className="border-t border-secondary/10 pt-14 md:pt-16 lg:pt-20">
          <VenueHeading
            id="resenas-titulo"
            size="lg"
            eyebrow={t("eyebrow")}
            title={
              <>
                {t("titleA")}{" "}
                <span className="font-normal text-primary italic">
                  {t("titleEmphasis")}
                </span>
              </>
            }
          />

          {/* Nota general */}
          <div className="mt-10 flex flex-wrap items-end gap-x-5 gap-y-2">
            <p className="flex items-center gap-3 font-[family-name:var(--font-venues-display)] text-[clamp(2.5rem,5vw,3.75rem)] leading-none font-light text-secondary">
              <span className="sr-only">
                {t("summaryAria", {
                  score: overallScore,
                  count: summary.reviews,
                })}
              </span>
              <Star
                className="size-[0.7em] fill-primary text-primary"
                strokeWidth={0}
                aria-hidden="true"
              />
              <span aria-hidden="true">{overallScore}</span>
              <span className="text-secondary/30" aria-hidden="true">
                ·
              </span>
              <span aria-hidden="true">
                {t("reviewsCount", { count: summary.reviews })}
              </span>
            </p>
            <p className="pb-1 text-sm text-muted-foreground">
              {t("platforms", { count: platforms.length })}
            </p>
          </div>

          {/* Distribución y categorías */}
          <div
            style={
              { "--categories": categoryRatings.length } as React.CSSProperties
            }
            className="mt-10 grid grid-cols-2 border-y border-secondary/10 sm:grid-cols-3 lg:grid-cols-[minmax(13rem,1.7fr)_repeat(var(--categories),minmax(0,1fr))] lg:divide-x lg:divide-secondary/10"
          >
            <div className="col-span-2 border-b border-secondary/10 py-6 sm:col-span-3 lg:col-span-1 lg:border-b-0 lg:pr-8">
              <p className="text-sm font-semibold text-secondary">
                {t("overall")}
              </p>
              <ul className="mt-3 space-y-1.5">
                {/* Las barras de 1 y 2 estrellas se muestran vacías. Sus reseñas
                    cuentan igual en la nota general y en el total de cada %. */}
                {bars.counts.map((count, index) => {
                  const level = 5 - index;
                  const shown = level >= 3;
                  const percent =
                    shown && bars.total
                      ? Math.round((count / bars.total) * 100)
                      : 0;
                  return (
                    <li key={level} className="flex items-center gap-3">
                      {shown ? (
                        <span className="sr-only">
                          {t("barAria", { level, percent })}
                        </span>
                      ) : null}
                      <span
                        className="w-2 text-right text-xs text-secondary/70 tabular-nums"
                        aria-hidden="true"
                      >
                        {level}
                      </span>
                      <span
                        className="h-1 flex-1 overflow-hidden rounded-full bg-secondary/10"
                        aria-hidden="true"
                      >
                        <span
                          className="block h-full rounded-full bg-secondary"
                          style={{ width: `${percent}%` }}
                        />
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            {categoryRatings.map((rating, index) => {
              const Icon = CATEGORY_ICONS[rating.category];
              const label = t(`categories.${rating.category}`);
              const score = formatFive(format, rating.score);
              return (
                <div
                  key={rating.category}
                  className={cn(
                    "flex flex-col gap-1 py-6 pr-4 lg:px-6",
                    // En celular y tablet, una línea fina entre filas de categorías.
                    index >= 2 && "max-sm:border-t max-sm:border-secondary/10",
                    index >= 3 &&
                      "sm:max-lg:border-t sm:max-lg:border-secondary/10",
                  )}
                >
                  <p className="sr-only">
                    {t("categoryAria", { category: label, score })}
                  </p>
                  <p
                    className="text-sm font-semibold text-secondary"
                    aria-hidden="true"
                  >
                    {label}
                  </p>
                  <p
                    className="text-xl font-semibold tracking-tight text-secondary tabular-nums"
                    aria-hidden="true"
                  >
                    {score}
                  </p>
                  <Icon
                    className="mt-3 size-7 text-secondary/80 lg:mt-auto"
                    strokeWidth={1.4}
                    aria-hidden="true"
                  />
                </div>
              );
            })}
          </div>

          {/* Reseñas */}
          <div className="mt-14">
            {reviews.length > VISIBLE_ON_MOBILE ? (
              <VenueExpandable
                moreLabel={t("showAll", { count: reviews.length })}
                lessLabel={t("showLess")}
                buttonClassName="mt-10 lg:hidden"
              >
                {reviewList}
              </VenueExpandable>
            ) : (
              reviewList
            )}
          </div>

          {/* Fuentes y metodología */}
          <div className="mt-16 border-t border-secondary/10 pt-10">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <h3 className="flex items-center gap-3 text-[0.68rem] font-semibold tracking-[0.28em] text-secondary/70 uppercase">
                <span className="h-px w-8 bg-secondary/40" aria-hidden="true" />
                {t("sourcesTitle")}
              </h3>
              <ReviewsMethodDialog
                labels={{
                  trigger: t("method.trigger"),
                  title: t("method.title"),
                  close: t("method.close"),
                }}
                items={[
                  {
                    title: t("method.scaleTitle"),
                    body: t("method.scaleBody"),
                  },
                  {
                    title: t("method.weightTitle"),
                    body: t("method.weightBody"),
                  },
                  {
                    title: t("method.categoriesTitle"),
                    body: t("method.categoriesBody"),
                  },
                  {
                    title: t("method.selectionTitle"),
                    body: t("method.selectionBody"),
                  },
                ]}
                updated={t("method.updated", { date: updated })}
              />
            </div>

            <ul
              aria-label={t("sourcesAria", { name: venue.name })}
              className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(12rem,1fr))]"
            >
              {platforms.map((rating) => {
                const source = mainSource(rating.ota);
                const listings = listingsOf(rating.ota);
                const ota = otaNames[rating.ota];
                const score = formatScore(format, rating.score, rating.scale);
                return (
                  <li key={rating.ota}>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      aria-label={t("sourceLinkAria", {
                        ota,
                        score,
                        scale: rating.scale,
                        count: rating.reviews,
                      })}
                      className="group flex h-full items-center gap-4 rounded-2xl border border-secondary/10 bg-card p-4 transition-colors duration-(--duration-normal) hover:border-primary/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none"
                    >
                      <OtaLogo ota={rating.ota} size="sm" />
                      <span className="min-w-0 flex-1" aria-hidden="true">
                        <span className="block text-sm font-semibold text-secondary">
                          {ota}
                        </span>
                        <span className="block text-sm text-secondary/80">
                          <span className="font-semibold tabular-nums">
                            {score}/{rating.scale}
                          </span>
                          {rating.label
                            ? ` · ${pick(rating.label, locale)}`
                            : null}
                        </span>
                        <span className="block text-xs text-muted-foreground">
                          {t("reviewsCount", { count: rating.reviews })}
                          {listings > 1
                            ? ` · ${t("sourceListings", { count: listings })}`
                            : null}
                        </span>
                      </span>
                      <ArrowUpRight
                        className="size-4 shrink-0 text-secondary/50 transition-transform duration-(--duration-normal) group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary motion-reduce:transition-none"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}
