// CTA final "Propuesta Residence": fondo arena con el texto y las dos opciones a un lado y
// el formulario en card. En escritorio la card termina a la altura de las opciones; en el
// celular el formulario va antes que ellas.
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/common/container";
import { Section } from "@/components/common/section";
import { CorporateGroups } from "@/features/corporate/components/corporate-groups";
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

        <div className="grid gap-10 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-16">
          <div className="lg:col-span-5">
            <CorporateFormAside />
          </div>

          <div
            id="convenio-form"
            className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1"
          >
            <div className="flex h-full flex-col rounded-lg border border-secondary/10 bg-card p-6 shadow-card sm:p-8 lg:p-10">
              <p
                id="convenio-form-titulo"
                className="font-[family-name:var(--font-corporate-display)] text-2xl leading-tight text-secondary sm:text-[1.85rem]"
              >
                {t("formTitle")}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {t("formLead")}
              </p>
              <div className="mt-6 flex flex-1 flex-col">
                <CorporateForm />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:self-end">
            <CorporateGroups />
          </div>
        </div>
      </Container>
    </Section>
  );
}
