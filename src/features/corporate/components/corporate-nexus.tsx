// Zona flex de Nexus Cowork incluida en Residence: horario, límite de uso y servicios.
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";

import { Section } from "@/components/common/section";
import { CorporateHeading } from "@/features/corporate/components/corporate-heading";
import { fontCorporateDisplay } from "@/features/corporate/config/corporate-fonts";
import { residenceNexusFeatures } from "@/features/corporate/data/corporate";
import { pick } from "@/lib/i18n-pick";

export async function CorporateNexus() {
  const t = await getTranslations("corporate.nexus");
  const locale = await getLocale();

  return (
    <Section
      id="nexus"
      aria-labelledby="nexus-titulo"
      className={`${fontCorporateDisplay.variable} grid bg-secondary py-0 text-white md:py-0 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:py-0`}
    >
      <div className="px-4 py-16 sm:px-6 md:py-20 lg:self-center lg:py-24 lg:pr-14 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
        <div>
          <CorporateHeading id="nexus-titulo" title={t("title")} dark />
          <p className="mt-6 inline-flex rounded-md bg-(--residence-sage) px-4 py-1.5 text-sm font-semibold text-secondary">
            {t("badge")}
          </p>
          <p className="mt-5 max-w-xl text-[0.95rem] leading-relaxed text-white/80">
            {t("lead")}
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5">
            {residenceNexusFeatures.map(({ icon: Icon, label, note }) => (
              <li key={label.es} className="flex items-start gap-3 text-sm">
                <Icon
                  className="size-5 shrink-0 text-(--residence-sage)"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>
                  {pick(label, locale)}
                  {note ? (
                    <span className="block text-xs text-white/70">
                      {pick(note, locale)}
                    </span>
                  ) : null}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div
        data-reveal="image"
        className="relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:min-h-[46rem]"
      >
        <Image
          src="/images/nexus/sala-flex.webp"
          alt={t("photo")}
          fill
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="object-cover"
        />
      </div>
    </Section>
  );
}
