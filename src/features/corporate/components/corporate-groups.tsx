// Salida para lo que no cubre la reserva directa: varias personas o menos de 30 noches.
import { getTranslations } from "next-intl/server";
import { CalendarRange, Users } from "lucide-react";

import { Container } from "@/components/common/container";
import { Section } from "@/components/common/section";
import { siteConfig } from "@/config/site";
import { CorporateHeading } from "@/features/corporate/components/corporate-heading";
import { fontCorporateDisplay } from "@/features/corporate/config/corporate-fonts";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const CTA_CLASS =
  "mt-6 inline-flex w-fit rounded-lg border border-secondary/25 px-5 py-2.5 text-sm font-semibold transition-colors duration-(--duration-normal) hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none";

export async function CorporateGroups() {
  const t = await getTranslations("corporate.groups");
  const tResidence = await getTranslations("corporate.residence");

  return (
    <Section
      id="a-medida"
      aria-labelledby="a-medida-titulo"
      className={`${fontCorporateDisplay.variable} bg-accent text-secondary`}
    >
      <Container>
        <CorporateHeading id="a-medida-titulo" title={t("title")} />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <article
            data-reveal=""
            className="flex flex-col rounded-lg bg-card p-6 shadow-card sm:p-8"
          >
            <Users className="size-6" strokeWidth={1.5} aria-hidden="true" />
            <h3 className="mt-5 text-xl font-semibold">{t("teamTitle")}</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-secondary/75">
              {t("teamText")}
            </p>
            <a href="#convenio" className={CTA_CLASS}>
              {t("teamCta")}
            </a>
          </article>
          <article
            data-reveal=""
            className="flex flex-col rounded-lg bg-card p-6 shadow-card sm:p-8"
          >
            <CalendarRange
              className="size-6"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <h3 className="mt-5 text-xl font-semibold">{t("shortTitle")}</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-secondary/75">
              {t("shortText")}
            </p>
            <a
              href={buildWhatsAppUrl(
                tResidence("shorterPrefill"),
                siteConfig.contact.residenceWhatsappNumber,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className={CTA_CLASS}
            >
              {t("shortCta")}
            </a>
          </article>
        </div>
      </Container>
    </Section>
  );
}
