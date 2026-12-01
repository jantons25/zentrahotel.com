// Página de inicio: compone todas las secciones de la home e inyecta los datos estructurados.
//
// Home recortada: hero, presentación de cada hotel (Balta, Plaza, San José) y
// ubicación. Las secciones de presentación, habitaciones, rituales, canales de
// contacto y comentarios salieron del recorrido; "Colecciones" vive ahora en /blog
// como separador de artículos.
// Promociones oculta hasta que se lancen: para reactivarla, volver a montar
// <SpecialOffersSection /> (features/offers) entre el hero y los hoteles.
import { setRequestLocale } from "next-intl/server";

import { HeroSection } from "@/features/home/components/hero-section";
import { HotelIntroSection } from "@/features/hotel-intros/components/hotel-intro-section";
import { hotelIntros } from "@/features/hotel-intros/data/hotel-intros";
import { LocationSection } from "@/features/location/components/location-section";
import { buildHotelJsonLd } from "@/lib/seo/jsonld";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildHotelJsonLd()) }}
      />
      <HeroSection />
      {hotelIntros.map((intro, index) => (
        <HotelIntroSection
          key={intro.id}
          intro={intro}
          index={index}
          total={hotelIntros.length}
          // Fotos a la izquierda, a la derecha y otra vez a la izquierda.
          reversed={index % 2 === 1}
        />
      ))}
      <LocationSection />
    </>
  );
}
