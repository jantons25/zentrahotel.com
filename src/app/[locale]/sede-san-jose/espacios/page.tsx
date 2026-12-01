// Galería de espacios de la sede: recorrido fotográfico por tipo de habitación y
// áreas comunes, con visor a pantalla completa.
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { VenueGalleryView } from "@/features/venues/components/gallery/venue-gallery-view";
import { venueGalleryMetadata } from "@/features/venues/lib/venue-metadata";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return venueGalleryMetadata("sede-san-jose", locale);
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <VenueGalleryView slug="sede-san-jose" />;
}
