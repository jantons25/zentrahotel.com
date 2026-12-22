// Habitación Residence: renders de las tres sedes, con flechas, y el equipamiento.
import { getLocale, getTranslations } from "next-intl/server";

import { Container } from "@/components/common/container";
import { Section } from "@/components/common/section";
import { siteConfig } from "@/config/site";
import { CorporateHeading } from "@/features/corporate/components/corporate-heading";
import { ResidenceRoomGallery } from "@/features/corporate/components/residence-slides";
import { fontCorporateDisplay } from "@/features/corporate/config/corporate-fonts";
import {
  corporateLocations,
  residenceEquipment,
  residenceEquipmentConfirmed,
} from "@/features/corporate/data/corporate";
import { pick } from "@/lib/i18n-pick";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export async function CorporateRoom() {
  const t = await getTranslations("corporate.room");
  const locale = await getLocale();
  // Una foto de cada sede por vez, empezando por la que mejor muestra el equipamiento.
  const slides = [2, 1, 0].flatMap((shot) =>
    corporateLocations.map(({ name, renders }) => ({
      src: renders[shot].src,
      alt: pick(renders[shot].alt, locale),
      caption: t("renderNote", { name }),
      position: renders[shot].position,
    })),
  );

  return (
    <Section
      id="habitacion"
      aria-labelledby="habitacion-titulo"
      className={`${fontCorporateDisplay.variable} bg-card text-secondary`}
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <ResidenceRoomGallery
            slides={slides}
            labels={{ prev: t("prevAria"), next: t("nextAria") }}
          />

          <div>
            <CorporateHeading
              id="habitacion-titulo"
              title={t("title")}
              lead={t("lead")}
            />
            <ul className="mt-10 space-y-7">
              {residenceEquipment.map(({ icon: Icon, title, items }) => (
                <li key={title.es} className="flex gap-4">
                  <Icon
                    className="mt-0.5 size-6 shrink-0 text-(--residence-sage-deep)"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-semibold">{pick(title, locale)}</h3>
                    <p className="mt-1 text-[0.95rem] leading-relaxed text-secondary/80">
                      {pick(items, locale)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
            {residenceEquipmentConfirmed ? null : (
              <p className="mt-9 rounded-lg bg-accent p-4 text-sm leading-relaxed">
                {t("pendingNote")}{" "}
                <a
                  href={buildWhatsAppUrl(
                    t("pendingPrefill"),
                    siteConfig.contact.residenceWhatsappNumber,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline underline-offset-4 hover:text-primary"
                >
                  {t("pendingCta")}
                </a>
              </p>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
}
