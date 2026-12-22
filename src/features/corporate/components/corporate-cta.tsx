// CTA final "Propuesta Residence": banner accent (cream) con aside + formulario en card blanca.
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/common/container";
import { Section } from "@/components/common/section";
import { fontCorporateDisplay } from "@/features/corporate/config/corporate-fonts";
import {
  CorporateForm,
  CorporateFormAside,
} from "@/features/corporate/components/corporate-form";

export async function CorporateCta() {
  const t = await getTranslations("corporate.cta");

  return (
    <Section
      id="convenio"
      aria-labelledby="convenio-titulo"
      className={`${fontCorporateDisplay.variable} relative overflow-hidden bg-accent`}
    >
      <Container className="relative">
        <p className="sr-only" id="convenio-titulo">
          {t("srTitle")}
        </p>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="lg:col-span-5">
            <CorporateFormAside />
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-lg border border-secondary/10 bg-card p-6 shadow-card sm:p-8 lg:p-10">
              <p
                id="convenio-form-titulo"
                className="font-[family-name:var(--font-corporate-display)] text-2xl leading-tight text-secondary sm:text-[1.85rem]"
              >
                {t("formTitle")}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {t("formLead")}
              </p>
              <div className="mt-6">
                <CorporateForm />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
