// Página de la sede: hero con su motor de reservas, mosaico de espacios, habitaciones,
// servicios, ubicación y políticas (ver VenuePageView).
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { VenuePageView } from "@/features/venues/components/venue-page-view";
import { venueMetadata } from "@/features/venues/lib/venue-metadata";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return venueMetadata("sede-san-jose", locale);
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <VenuePageView slug="sede-san-jose" />;
}
