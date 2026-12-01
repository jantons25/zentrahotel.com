// Columna principal, primer bloque: descripción del hotel (con "Mostrar más") y las
// seis actividades cercanas.
import { getLocale, getTranslations } from "next-intl/server";
import { MapPin } from "lucide-react";

import { VenueExpandable } from "@/features/venues/components/venue-expandable";
import { VenueHeading } from "@/features/venues/components/venue-heading";
import { VENUE_ICONS } from "@/features/venues/components/venue-icons";
import type { VenuePage } from "@/features/venues/types";
import { pick } from "@/lib/i18n-pick";

export async function VenueOverview({ venue }: { venue: VenuePage }) {
  const t = await getTranslations("venuePage.overview");
  const locale = await getLocale();
  const [first, ...rest] = venue.description;

  return (
    <section aria-labelledby="sede-titulo" className="py-12 md:py-14">
      <VenueHeading
        id="sede-titulo"
        eyebrow={t("eyebrow")}
        title={t("title", { name: venue.name })}
      />

      <div className="mt-6 max-w-2xl text-[1.02rem] leading-relaxed text-secondary/85">
        {rest.length > 0 ? (
          <VenueExpandable
            moreLabel={t("showMore")}
            lessLabel={t("showLess")}
            className="space-y-4"
          >
            <p>{pick(first, locale)}</p>
            {rest.map((paragraph) => (
              <p key={paragraph.es} data-extra>
                {pick(paragraph, locale)}
              </p>
            ))}
          </VenueExpandable>
        ) : (
          <p>{pick(first, locale)}</p>
        )}
      </div>

      <h3 className="mt-12 text-lg font-semibold tracking-tight text-secondary">
        {t("activitiesTitle")}
      </h3>
      <ul className="mt-6 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
        {venue.activities.map((activity) => {
          const Icon = VENUE_ICONS[activity.icon];
          return (
            <li key={activity.title.es} className="flex gap-4">
              <span
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-2xl bg-accent text-secondary"
                aria-hidden="true"
              >
                <Icon className="size-5" strokeWidth={1.75} />
              </span>
              <div className="min-w-0">
                <p className="font-semibold text-secondary">{pick(activity.title, locale)}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {pick(activity.description, locale)}
                </p>
                <p className="mt-2 inline-flex items-center gap-1.5 text-[0.7rem] font-semibold tracking-[0.16em] text-primary uppercase">
                  <MapPin className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
                  {pick(activity.distance, locale)}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-6 text-xs text-muted-foreground">{t("distanceNote")}</p>
    </section>
  );
}
