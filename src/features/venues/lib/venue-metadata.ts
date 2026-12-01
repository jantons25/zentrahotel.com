// Metadata SEO de las páginas de sede y de sus galerías, en el idioma de la ruta.
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { venuePages } from "@/features/venues/data/venue-pages";
import type { VenueSlug } from "@/features/venues/types";
import { pick } from "@/lib/i18n-pick";

export function venueMetadata(slug: VenueSlug, locale: string): Metadata {
  const venue = venuePages[slug];
  const description = pick(venue.metaDescription, locale);
  const image = venue.heroSlides[0]?.image;
  return {
    title: venue.name,
    description,
    alternates: { canonical: `/${slug}` },
    openGraph: { title: venue.name, description, images: image ? [{ url: image }] : undefined },
  };
}

export async function venueGalleryMetadata(
  slug: VenueSlug,
  locale: string,
): Promise<Metadata> {
  const venue = venuePages[slug];
  const t = await getTranslations({ locale, namespace: "venuePage.gallery" });
  const title = t("metaTitle", { name: venue.name });
  const description = t("metaDescription", { name: venue.name });
  const image = venue.mosaic[0]?.photo.src;
  return {
    title,
    description,
    alternates: { canonical: `/${slug}/espacios` },
    openGraph: { title, description, images: image ? [{ url: image }] : undefined },
  };
}
