// Hero de Zentra Residence: fotos de fondo que se suceden, precio desde y acciones,
// con una franja salvia que resume la estadía. Ocupa siempre la pantalla completa.
import { getLocale, getTranslations } from "next-intl/server";
import { ArrowDown, Download, MessageCircle } from "lucide-react";

import { Container } from "@/components/common/container";
import { siteConfig } from "@/config/site";
import { ResidenceHeroSlides } from "@/features/corporate/components/residence-slides";
import { fontCorporateDisplay } from "@/features/corporate/config/corporate-fonts";
import {
  corporateHeroKpis,
  residenceHeroSlides,
  residenceOffer,
} from "@/features/corporate/data/corporate";
import { pick } from "@/lib/i18n-pick";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

import styles from "./corporate.module.css";

/** Ficha crema de cada característica sobre la franja salvia. */
const KPI_CLASS =
  "flex h-full items-center justify-center gap-1.5 rounded-lg bg-card px-2 py-2.5 sm:gap-2.5 sm:px-6 sm:py-3.5";

export async function CorporateHero() {
  const t = await getTranslations("corporate.hero");
  const locale = await getLocale();

  return (
    <section
      aria-label={t("sectionAria")}
      className={`${fontCorporateDisplay.variable} mt-[calc(var(--h-navbar)*-1)] flex min-h-svh flex-col text-white`}
    >
      <ResidenceHeroSlides
        slides={residenceHeroSlides.map((slide) => ({
          ...slide,
          alt: pick(slide.alt, locale),
          caption: pick(slide.caption, locale),
        }))}
        labels={{ prev: t("prevAria"), next: t("nextAria") }}
      >
        <div className="max-w-xl">
          <p className="text-lg font-medium">{t("eyebrow")}</p>
          <h1 className="mt-3 font-[family-name:var(--font-corporate-display)] text-[clamp(2.7rem,6vw,4.75rem)] leading-[1.04] text-balance">
            {t("title")}
          </h1>
          <p
            className={`${styles.heroLead} mt-5 max-w-lg text-base leading-relaxed text-white/90 md:text-lg`}
          >
            {t("lead")}
          </p>

          <p className="mt-7 flex flex-wrap items-baseline gap-x-2.5">
            <span>{t("priceFrom")}</span>
            <span className="font-[family-name:var(--font-corporate-display)] text-5xl leading-none">
              {residenceOffer.nightlyRate}
            </span>
            <span>{t("priceUnit")}</span>
            <span className="mt-2 w-full text-sm text-white/85">
              {t("priceNote")}
            </span>
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#residence"
              className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition-colors duration-(--duration-normal) hover:bg-[#8b3722] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none"
            >
              {t("ctaBook")}
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
            <a
              href={buildWhatsAppUrl(
                t("whatsappPrefill"),
                siteConfig.contact.residenceWhatsappNumber,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-lg border border-white/60 px-6 py-3.5 font-semibold transition-colors duration-(--duration-normal) hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              {t("ctaAdvisor")}
            </a>
          </div>
        </div>
      </ResidenceHeroSlides>

      <div
        className={`${styles.heroStrip} bg-(--residence-sage) text-secondary`}
      >
        <Container>
          <ul
            aria-label={t("kpisAria")}
            className="grid grid-cols-2 gap-2 py-3 text-xs font-semibold sm:gap-3 sm:text-base md:flex md:justify-center md:gap-4 md:py-5"
          >
            {corporateHeroKpis.map(({ icon: Icon, label }) => (
              <li key={label.es} className={KPI_CLASS}>
                <Icon
                  className="size-4 shrink-0 sm:size-5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                {pick(label, locale)}
              </li>
            ))}
            <li>
              <a
                href="/docs/Brochure%20Zentra%20General.pdf"
                download
                className={`${KPI_CLASS} transition-colors duration-(--duration-normal) hover:bg-secondary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary motion-reduce:transition-none`}
              >
                <Download
                  className="size-4 shrink-0 sm:size-5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                {t("brochure")}
              </a>
            </li>
          </ul>
        </Container>
      </div>
    </section>
  );
}
