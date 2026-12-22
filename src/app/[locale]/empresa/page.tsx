// Landing Zentra Residence: estadías de 30 noches para empresas y profesionales.
// La ruta sigue siendo /empresa porque el QR del anuncio apunta a /empresa#residence.
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { CorporateAdvisorButton } from "@/features/corporate/components/corporate-advisor-button";
import { CorporateCta } from "@/features/corporate/components/corporate-cta";
import { CorporateFaq } from "@/features/corporate/components/corporate-faq";
import { CorporateGallery } from "@/features/corporate/components/corporate-gallery";
import { CorporateGroups } from "@/features/corporate/components/corporate-groups";
import { CorporateHero } from "@/features/corporate/components/corporate-hero";
import { CorporateLocations } from "@/features/corporate/components/corporate-locations";
import { CorporateNexus } from "@/features/corporate/components/corporate-nexus";
import { CorporateProblem } from "@/features/corporate/components/corporate-problem";
import { CorporateResidence } from "@/features/corporate/components/corporate-residence";
import { CorporateRoom } from "@/features/corporate/components/corporate-room";
import { CorporateSectors } from "@/features/corporate/components/corporate-sectors";
import { CorporateVideo } from "@/features/corporate/components/corporate-video";
import { ResidenceMotion } from "@/features/corporate/components/residence-motion";
import { fontCorporateDisplay } from "@/features/corporate/config/corporate-fonts";
import { LocationSection } from "@/features/location/components/location-section";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "corporate.meta" });
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical: "/empresa" },
  };
}

export default async function EmpresaPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <ResidenceMotion
      data-theme="residence"
      className={fontCorporateDisplay.variable}
    >
      <CorporateHero />
      <CorporateResidence />
      <CorporateRoom />
      <CorporateNexus />
      <CorporateLocations />
      <LocationSection plain />
      <CorporateProblem />
      <CorporateSectors />
      <CorporateGallery />
      <CorporateVideo />
      <CorporateGroups />
      <CorporateFaq />
      <CorporateCta />
      <CorporateAdvisorButton />
    </ResidenceMotion>
  );
}
