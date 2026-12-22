// Oferta Residence (#residence, destino del QR del anuncio): tarifa, reserva e incluidos.
import { getLocale, getTranslations } from "next-intl/server";

import { Container } from "@/components/common/container";
import { Section } from "@/components/common/section";
import { siteConfig } from "@/config/site";
import { CorporateHeading } from "@/features/corporate/components/corporate-heading";
import { ResidenceBookingForm } from "@/features/corporate/components/residence-booking";
import { fontCorporateDisplay } from "@/features/corporate/config/corporate-fonts";
import {
  residenceIncluded,
  residenceOffer,
} from "@/features/corporate/data/corporate";
import { pick } from "@/lib/i18n-pick";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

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

          <div className="lg:col-span-5">
            <div className="rounded-lg border border-secondary/10 bg-card p-6 shadow-card sm:p-8">
              <p className="text-sm font-semibold text-secondary/75">
                {t("priceLabel")}
              </p>
              <p className="mt-2 flex flex-wrap items-baseline gap-x-3">
                <span className="font-[family-name:var(--font-corporate-display)] text-6xl leading-none">
                  {residenceOffer.nightlyRate}
                </span>
                <span className="text-base">{t("priceUnit")}</span>
              </p>
              <dl className="mt-5 flex items-baseline justify-between gap-4 border-y border-secondary/12 py-3 text-sm">
                <dt>
                  {t("totalLabel", { nights: residenceOffer.nights })}
                  <span className="block text-xs text-secondary/70">
                    {t("taxNote")}
                  </span>
                </dt>
                <dd className="text-xl font-semibold">
                  {residenceOffer.stayTotal}
                </dd>
              </dl>
              <div className="mt-6">
                <ResidenceBookingForm />
              </div>
              <p className="mt-5 border-t border-secondary/12 pt-4 text-xs leading-relaxed text-secondary/75">
                {t("minNote", { min: residenceOffer.minNights })}
              </p>
            </div>
            <p className="mt-5 text-center text-sm">
              {t("shorter")}{" "}
              <a
                href={buildWhatsAppUrl(
                  t("shorterPrefill"),
                  siteConfig.contact.residenceWhatsappNumber,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline underline-offset-4 hover:decoration-primary"
              >
                {t("shorterCta")}
              </a>
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
