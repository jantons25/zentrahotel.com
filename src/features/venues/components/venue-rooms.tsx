// Prepara en el servidor las fichas de habitación de una sede (textos ya traducidos)
// y envuelve con el proveedor del modal las secciones que pueden abrirlas.
import { getLocale, getTranslations } from "next-intl/server";

import { COMMON_ROOM_AMENITIES } from "@/features/venues/components/venue-icons";
import { roomFacts } from "@/features/venues/components/venue-room-facts";
import {
  VenueRoomDialogProvider,
  type VenueRoomSheet,
} from "@/features/venues/components/venue-room-dialog";
import type { VenueIconKey, VenuePage } from "@/features/venues/types";
import { propertyBookingUrl } from "@/lib/booking";
import { pick } from "@/lib/i18n-pick";

export async function VenueRooms({
  venue,
  children,
}: {
  venue: VenuePage;
  children: React.ReactNode;
}) {
  const t = await getTranslations("venuePage");
  const locale = await getLocale();

  const rooms: VenueRoomSheet[] = venue.roomTypes.map((room) => {
    const facts = roomFacts(room, t, locale);
    const amenityKeys: VenueIconKey[] = [...COMMON_ROOM_AMENITIES, ...room.extras];

    return {
      id: room.id,
      name: pick(room.name, locale),
      description: pick(room.description, locale),
      facts,
      amenities: amenityKeys.map((key) => ({
        icon: key,
        label: t(`amenities.${key}`),
      })),
      photos: room.photos.map((photo) => ({
        src: photo.src,
        alt: pick(photo.alt, locale),
      })),
      galleryHref: `/${venue.slug}/espacios#${room.id}`,
    };
  });

  return (
    <VenueRoomDialogProvider
      rooms={rooms}
      bookingUrl={propertyBookingUrl(venue.propertyCode)}
    >
      {children}
    </VenueRoomDialogProvider>
  );
}
