// "Lo que debes saber": cuatro tarjetas (horarios, reglas, pagos y documentos) con un
// resumen y "Mostrar más", que abre el detalle en un modal.
import { getLocale, getTranslations } from "next-intl/server";

import { Container } from "@/components/common/container";
import { Section } from "@/components/common/section";
import { VenueHeading } from "@/features/venues/components/venue-heading";
import { VENUE_ICONS } from "@/features/venues/components/venue-icons";
import { VenuePolicyDialog } from "@/features/venues/components/venue-policy-dialog";
import type { VenuePage } from "@/features/venues/types";
import { pick } from "@/lib/i18n-pick";

import styles from "./venue-sections.module.css";

export async function VenuePolicies({ venue }: { venue: VenuePage }) {
  const t = await getTranslations("venuePage.policies");
  const locale = await getLocale();

  return (
    <Section aria-labelledby="politicas-titulo">
      <Container>
        <VenueHeading id="politicas-titulo" eyebrow={t("eyebrow")} title={t("title")} />
        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {venue.policies.map((policy) => {
            const Icon = VENUE_ICONS[policy.icon];
            const title = pick(policy.title, locale);
            return (
              <li key={policy.id}>
                <article
                  className={`${styles.card} flex h-full flex-col rounded-[1.5rem] border border-secondary/10 bg-card p-6 shadow-card`}
                >
                  <span
                    className="grid size-12 place-items-center rounded-2xl bg-primary/15 text-secondary"
                    aria-hidden="true"
                  >
                    <Icon className="size-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-secondary">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {pick(policy.summary, locale)}
                  </p>
                  <VenuePolicyDialog
                    icon={policy.icon}
                    title={title}
                    details={policy.details.map((detail) => pick(detail, locale))}
                    labels={{
                      trigger: t("showMore"),
                      triggerAria: t("showMoreAria", { title }),
                      close: t("close"),
                    }}
                  />
                </article>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
