// Preguntas frecuentes de Residence con <details> nativo (sin JavaScript en el cliente).
import { getLocale, getTranslations } from "next-intl/server";
import { ChevronDown } from "lucide-react";

import { Container } from "@/components/common/container";
import { Section } from "@/components/common/section";
import { CorporateHeading } from "@/features/corporate/components/corporate-heading";
import { fontCorporateDisplay } from "@/features/corporate/config/corporate-fonts";
import { residenceFaqs } from "@/features/corporate/data/corporate";
import { pick } from "@/lib/i18n-pick";

export async function CorporateFaq() {
  const t = await getTranslations("corporate.faq");
  const locale = await getLocale();

  return (
    <Section
      id="preguntas"
      aria-labelledby="preguntas-titulo"
      className={`${fontCorporateDisplay.variable} bg-card text-secondary`}
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <CorporateHeading
              id="preguntas-titulo"
              title={t("title")}
            />
          </div>
          <div className="divide-y divide-secondary/15 border-y border-secondary/15 lg:col-span-8">
            {residenceFaqs.map(({ question, answer }) => (
              <details key={question.es} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold focus-visible:outline-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
                  {pick(question, locale)}
                  <ChevronDown
                    className="size-5 shrink-0 transition-transform duration-(--duration-normal) group-open:rotate-180 motion-reduce:transition-none"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </summary>
                <p className="max-w-2xl pb-5 text-[0.95rem] leading-relaxed text-secondary/80">
                  {pick(answer, locale)}
                </p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
