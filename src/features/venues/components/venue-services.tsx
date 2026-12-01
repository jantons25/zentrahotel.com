// Servicios del hotel: grilla de icono y texto. Se ven los primeros diez; el resto
// aparece con "Mostrar los N servicios".
import { getLocale, getTranslations } from "next-intl/server";

import { VenueExpandable } from "@/features/venues/components/venue-expandable";
import { VenueHeading } from "@/features/venues/components/venue-heading";
import { VENUE_ICONS } from "@/features/venues/components/venue-icons";
import type { VenuePage } from "@/features/venues/types";
import { pick } from "@/lib/i18n-pick";

const VISIBLE = 10;

export async function VenueServices({ venue }: { venue: VenuePage }) {
  const t = await getTranslations("venuePage.services");
  const locale = await getLocale();
  const total = venue.services.length;

  const list = (
    <ul className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
      {venue.services.map((service, index) => {
        const Icon = VENUE_ICONS[service.icon];
        return (
          <li
            key={service.icon}
            data-extra={index >= VISIBLE ? "" : undefined}
            className="flex items-center gap-4 text-[0.98rem] text-secondary"
          >
            <Icon className="size-6 shrink-0 text-secondary/80" strokeWidth={1.5} aria-hidden="true" />
            {pick(service.label, locale)}
          </li>
        );
      })}
    </ul>
  );

  return (
    <section aria-labelledby="servicios-titulo" className="py-12 md:py-14">
      <VenueHeading id="servicios-titulo" eyebrow={t("eyebrow")} title={t("title")} />
      <div className="mt-8">
        {total > VISIBLE ? (
          <VenueExpandable moreLabel={t("showAll", { count: total })} lessLabel={t("showLess")}>
            {list}
          </VenueExpandable>
        ) : (
          list
        )}
      </div>
    </section>
  );
}
