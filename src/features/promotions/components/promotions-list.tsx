// Cuerpo de /promociones: las fichas vigentes una tras otra, o un aviso si no hay
// ninguna, y al final la franja con las ventajas de reservar directo.
import { getTranslations } from "next-intl/server";
import { MessageCircle, ShieldCheck, TicketPercent } from "lucide-react";

import { Container } from "@/components/common/container";
import { Section } from "@/components/common/section";
import { PromotionFeature } from "@/features/promotions/components/promotion-feature";
import type { Promotion } from "@/features/promotions/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface PromotionsListProps {
  promotions: Promotion[];
  today: string;
}

export async function PromotionsList({ promotions, today }: PromotionsListProps) {
  const t = await getTranslations("promotions");
  const whatsappHref = buildWhatsAppUrl(t("perks.whatsappPrefill"));

  const perks = [
    { icon: TicketPercent, title: t("perks.codeTitle"), text: t("perks.codeText") },
    { icon: ShieldCheck, title: t("perks.officialTitle"), text: t("perks.officialText") },
    { icon: MessageCircle, title: t("perks.helpTitle"), text: t("perks.helpText") },
  ];

  return (
    <>
      <Section aria-label={t("listAria")} className="bg-background">
        <Container>
          {promotions.length > 0 ? (
            <div className="space-y-20 md:space-y-28">
              {promotions.map((promotion, index) => (
                <PromotionFeature
                  key={promotion.slug}
                  promotion={promotion}
                  index={index}
                  today={today}
                />
              ))}
            </div>
          ) : (
            <div className="mx-auto max-w-xl py-10 text-center">
              <p className="font-[family-name:var(--font-promotions-display)] text-3xl font-light text-secondary">
                {t("empty.title")}
              </p>
              <p className="mt-4 text-muted-foreground">{t("empty.lead")}</p>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex h-11 items-center rounded-full bg-secondary px-6 text-sm font-semibold text-secondary-foreground transition-colors duration-(--duration-normal) hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary motion-reduce:transition-none"
              >
                {t("empty.cta")}
              </a>
            </div>
          )}
        </Container>
      </Section>

      <Section
        aria-labelledby="promociones-directo"
        className="border-t border-secondary/10 bg-[color-mix(in_oklab,var(--accent)_55%,white)] py-14 md:py-16 lg:py-18"
      >
        <Container>
          <h2
            id="promociones-directo"
            className="font-[family-name:var(--font-promotions-display)] text-2xl font-light text-secondary md:text-3xl"
          >
            {t("perks.title")}
          </h2>
          <ul className="mt-8 grid gap-8 sm:grid-cols-3 sm:gap-10">
            {perks.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4">
                <Icon className="mt-0.5 size-5 shrink-0 text-primary" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-secondary">{title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </li>
            ))}
          </ul>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-secondary underline decoration-primary decoration-2 underline-offset-4 transition-colors duration-(--duration-normal) hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary motion-reduce:transition-none"
          >
            {t("perks.helpCta")}
          </a>
        </Container>
      </Section>
    </>
  );
}
