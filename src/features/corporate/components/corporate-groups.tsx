// Dentro de la sección del formulario: las dos salidas para lo que no cubre la reserva
// directa, varias personas o menos de 28.
import { getTranslations } from "next-intl/server";
import { CalendarRange, Users } from "lucide-react";

import { ClaraButton } from "@/features/corporate/components/clara-button";

const CARD_CLASS = "rounded-lg bg-card p-5 shadow-card";

const CTA_CLASS =
  "mt-4 inline-flex w-fit cursor-pointer rounded-lg border border-secondary/25 px-5 py-2.5 text-sm font-semibold transition-colors duration-(--duration-normal) hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none";

export async function CorporateGroups() {
  const t = await getTranslations("corporate.groups");

  return (
    <div id="a-medida" className="text-secondary">
      <h2 className="font-[family-name:var(--font-corporate-display)] text-2xl leading-tight">
        {t("title")}
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
        <article data-reveal="" className={CARD_CLASS}>
          <h3 className="flex items-center gap-3 font-semibold">
            <Users
              className="size-5 shrink-0"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            {t("teamTitle")}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-secondary/75">
            {t("teamText")}
          </p>
          <a href="#convenio-form" className={CTA_CLASS}>
            {t("teamCta")}
          </a>
        </article>
        <article data-reveal="" className={CARD_CLASS}>
          <h3 className="flex items-center gap-3 font-semibold">
            <CalendarRange
              className="size-5 shrink-0"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            {t("shortTitle")}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-secondary/75">
            {t("shortText")}
          </p>
          <ClaraButton className={CTA_CLASS}>{t("shortCta")}</ClaraButton>
        </article>
      </div>
    </div>
  );
}
