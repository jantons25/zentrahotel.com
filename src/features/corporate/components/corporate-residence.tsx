// Oferta Residence (#residence, destino del QR del anuncio): tarifa desde, armador de
// paquete e incluidos.
import { getLocale, getTranslations } from "next-intl/server";

import { Container } from "@/components/common/container";
import { Section } from "@/components/common/section";
import { ClaraButton } from "@/features/corporate/components/clara-button";
import { CorporateHeading } from "@/features/corporate/components/corporate-heading";
import { PackageBuilder } from "@/features/corporate/components/package-builder";
import { fontCorporateDisplay } from "@/features/corporate/config/corporate-fonts";
import {
  residenceIncluded,
  residenceOffer,
} from "@/features/corporate/data/corporate";
import { pick } from "@/lib/i18n-pick";

export async function CorporateResidence() {
  const t = await getTranslations("corporate.residence");
  const locale = await getLocale();

  return (
    <Section
      id="residence"
      aria-labelledby="residence-titulo"
      className={`${fontCorporateDisplay.variable} relative overflow-hidden bg-accent text-secondary`}
    >
      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <CorporateHeading
              id="residence-titulo"
              title={t("title")}
              lead={t("lead")}
            />

            <h3 className="mt-10 text-sm font-semibold">
              {t("includedTitle")}
            </h3>
            <ul className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {residenceIncluded.map(({ icon: Icon, label, note }) => (
                <li key={label.es} className="flex items-start gap-3">
                  <span
                    className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/15"
                    aria-hidden="true"
                  >
                    <Icon className="size-5" strokeWidth={1.5} />
                  </span>
                  <span className="self-center text-sm leading-snug font-medium">
                    {pick(label, locale)}
                    {note ? (
                      <span className="mt-0.5 block text-xs font-normal text-secondary/70">
                        {pick(note, locale)}
                      </span>
                    ) : null}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 lg:self-center">
            <div className="rounded-lg border border-secondary/10 bg-card p-6 shadow-card sm:p-8">
              <p className="text-sm font-semibold text-secondary/75">
                {t("priceLabel")}
              </p>
              <p className="mt-2 flex flex-wrap items-baseline gap-x-3">
                <span className="text-base">{t("priceFrom")}</span>
                <span className="font-[family-name:var(--font-corporate-display)] text-5xl leading-none sm:text-6xl">
                  {residenceOffer.dailyRate}
                </span>
                <span className="text-base">{t("priceUnit")}</span>
              </p>
              <p className="mt-2 text-sm font-semibold">
                {t("taxNote", { min: residenceOffer.minDays })}
              </p>
              <p className="mt-6 mb-4 border-t border-secondary/12 pt-5 text-sm leading-relaxed">
                {t("builderLead")}
              </p>
              <PackageBuilder />
              <p className="mt-5 text-xs leading-relaxed text-secondary/75">
                {t("conditions")}
              </p>
            </div>
            <p className="mt-5 text-center text-sm">
              {t("shorter", { min: residenceOffer.minDays })}{" "}
              <ClaraButton className="cursor-pointer font-semibold underline underline-offset-4 hover:decoration-primary">
                {t("shorterCta")}
              </ClaraButton>
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
