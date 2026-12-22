// Para empresas: tres problemas de los viajes largos que Residence resuelve, junto a una
// foto de Nexus que llena la mitad izquierda (en espejo con la sección Nexus).
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";

import { Section } from "@/components/common/section";
import { CorporateHeading } from "@/features/corporate/components/corporate-heading";
import { fontCorporateDisplay } from "@/features/corporate/config/corporate-fonts";
import { corporateProblems } from "@/features/corporate/data/corporate";
import { pick } from "@/lib/i18n-pick";

export async function CorporateProblem() {
  const t = await getTranslations("corporate.problem");
  const locale = await getLocale();

  return (
    <Section
      id="problema"
      aria-labelledby="problema-titulo"
      className={`${fontCorporateDisplay.variable} grid bg-(--residence-sage-deep) py-0 text-white md:py-0 lg:grid-cols-2 lg:py-0`}
    >
      <figure className="relative order-last aspect-[4/3] overflow-hidden lg:order-first lg:aspect-auto lg:min-h-[46rem]">
        <div data-reveal="image" className="absolute inset-0">
          <Image
            src="/images/nexus/sala-b.webp"
            alt={t("photo")}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-[60%_50%]"
          />
        </div>
        <figcaption className="absolute bottom-4 left-4 rounded-md bg-card px-3 py-1.5 text-xs font-medium text-secondary">
          {t("photoCaption")}
        </figcaption>
      </figure>

      <div className="px-4 py-16 sm:px-6 md:py-20 lg:self-center lg:py-24 lg:pr-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pl-14">
        <CorporateHeading
          id="problema-titulo"
          title={t("title")}
          lead={t("lead")}
          dark
        />
        <ul className="mt-10 space-y-4">
          {corporateProblems.map(
            ({ icon: Icon, title, description }, index) => (
              <li
                key={title.es}
                data-reveal=""
                style={
                  {
                    "--reveal-delay": `${index * 120}ms`,
                  } as React.CSSProperties
                }
                className="flex gap-5 rounded-lg bg-card p-6 text-secondary"
              >
                <Icon
                  className="size-7 shrink-0 text-(--residence-sage-deep)"
                  strokeWidth={1.25}
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-lg leading-snug font-semibold">
                    {pick(title, locale)}
                  </h3>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-secondary/80">
                    {pick(description, locale)}
                  </p>
                </div>
              </li>
            ),
          )}
        </ul>
      </div>
    </Section>
  );
}
