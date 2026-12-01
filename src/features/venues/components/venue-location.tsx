// Ubicación de la sede: el mismo diseño que la sección del home, pero con un mapa de
// Google Maps de esta sede sola y, como tarjetas, las 4 actividades marcadas `onMap`.
import { getLocale, getTranslations } from "next-intl/server";
import { ArrowUpRight, MapPin } from "lucide-react";

import { Container } from "@/components/common/container";
import { Section } from "@/components/common/section";
import { VENUE_ICONS } from "@/features/venues/components/venue-icons";
import type { VenuePage } from "@/features/venues/types";
import { pick } from "@/lib/i18n-pick";

import styles from "./venue-sections.module.css";

export async function VenueLocation({ venue }: { venue: VenuePage }) {
  const t = await getTranslations("venuePage.location");
  const locale = await getLocale();
  const highlights = venue.activities.filter((activity) => activity.onMap);
  const query = encodeURIComponent(venue.mapQuery);

  return (
    <Section
      aria-labelledby="ubicacion-sede-titulo"
      className="relative overflow-hidden bg-accent text-foreground"
    >
      <div
        className="pointer-events-none absolute -top-32 -right-24 size-[26rem] rounded-full bg-primary/12 blur-3xl"
        aria-hidden="true"
      />
      <Container className="relative">
        <header className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 text-[0.72rem] font-semibold tracking-[0.28em] text-secondary/70 uppercase">
              <span className="h-px w-8 bg-secondary/40" aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2
              id="ubicacion-sede-titulo"
              className="mt-6 font-[family-name:var(--font-venues-display)] text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[0.95] font-light tracking-[-0.02em] text-balance text-secondary"
            >
              {t("titleA")}{" "}
              <span className="font-normal text-primary italic">
                {t("titleEmphasis")}
              </span>
            </h2>
            <p className="mt-5 max-w-xl text-[0.95rem] leading-relaxed text-muted-foreground">
              {t("lead", { name: venue.name, address: venue.address })}
            </p>
          </div>

          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${query}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex shrink-0 items-center gap-3 self-start rounded-full border border-secondary/30 px-6 py-3 text-sm font-semibold tracking-wide text-secondary uppercase transition-colors duration-(--duration-normal) hover:bg-secondary hover:text-secondary-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary motion-reduce:transition-none md:self-auto"
          >
            {t("ctaDirections")}
            <ArrowUpRight
              className="size-4 transition-transform duration-(--duration-normal) group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
              strokeWidth={2}
              aria-hidden="true"
            />
          </a>
        </header>

        <div className="mt-12 overflow-hidden rounded-[1.75rem] border border-secondary/10 bg-card shadow-card lg:mt-16">
          <iframe
            src={`https://www.google.com/maps?q=${query}&z=16&output=embed`}
            title={t("mapTitle", { name: venue.name })}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="block h-80 w-full border-0 md:h-[28rem]"
          />
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-6">
          {highlights.map((activity, index) => {
            const Icon = VENUE_ICONS[activity.icon];
            return (
              <li key={activity.title.es}>
                <article
                  className={`${styles.card} flex h-full flex-col rounded-[1.5rem] border border-secondary/10 bg-card p-6 shadow-card sm:p-7`}
                >
                  <span
                    className="grid size-12 place-items-center rounded-2xl bg-primary/15 text-secondary"
                    aria-hidden="true"
                  >
                    <Icon className="size-5" strokeWidth={1.75} />
                  </span>
                  <p className="mt-6 font-mono text-[0.68rem] tracking-[0.22em] text-secondary/55 uppercase">
                    {(index + 1).toString().padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 font-[family-name:var(--font-venues-display)] text-xl leading-tight font-normal tracking-tight text-balance text-secondary sm:text-[1.5rem]">
                    {pick(activity.title, locale)}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {pick(activity.description, locale)}
                  </p>
                  <p className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                    <MapPin className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
                    {pick(activity.distance, locale)}
                  </p>
                </article>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
