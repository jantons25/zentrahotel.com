// Cuerpo compartido de las tres páginas de sede (docs/plan-landing-sedes.md, Fase 3):
//
// 1. Hero con el motor de reservas de la sede.
// 2. Mosaico de espacios.
// 3. Zona de dos columnas: descripción y actividades, "Tu lugar de descanso" y
//    servicios; a la derecha (lg+) la tarjeta de reserva fija.
// 4. Opiniones, a todo el ancho (docs/plan-resenas-sedes.md). Va fuera del grid para
//    que la tarjeta de reserva deje de acompañar al usuario al terminar los servicios:
//    su `sticky` está limitado a la columna del grid.
// 5. Ubicación y 6. "Lo que debes saber".
// En celular y tablet la reserva va en la barra inferior fija.
import { Container } from "@/components/common/container";
import { VenueReviews } from "@/features/reviews/components/venue-reviews";
import {
  VenueBookingBar,
  VenueBookingCard,
} from "@/features/venues/components/venue-booking-aside";
import { VenueHeroSection } from "@/features/venues/components/venue-hero-section";
import { VenueLocation } from "@/features/venues/components/venue-location";
import { VenueOverview } from "@/features/venues/components/venue-overview";
import { VenuePolicies } from "@/features/venues/components/venue-policies";
import { VenueRestSection } from "@/features/venues/components/venue-rest-section";
import { VenueRooms } from "@/features/venues/components/venue-rooms";
import { VenueServices } from "@/features/venues/components/venue-services";
import { VenueSpacesMosaic } from "@/features/venues/components/venue-spaces-mosaic";
import { fontVenuesDisplay } from "@/features/venues/config/venues-fonts";
import { venuePages } from "@/features/venues/data/venue-pages";
import type { VenueSlug } from "@/features/venues/types";

export function VenuePageView({ slug }: { slug: VenueSlug }) {
  const venue = venuePages[slug];

  return (
    <div className={fontVenuesDisplay.variable}>
      <VenueHeroSection venue={venue} />

      <VenueRooms venue={venue}>
        <VenueSpacesMosaic venue={venue} />

        <Container className="lg:grid lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-14 xl:gap-20">
          <div className="min-w-0 divide-y divide-secondary/10">
            <VenueOverview venue={venue} />
            <VenueRestSection venue={venue} />
            <VenueServices venue={venue} />
          </div>
          {/* La columna se estira a la altura de la zona; la tarjeta queda fija. */}
          <div className="hidden py-12 md:py-14 lg:block">
            <VenueBookingCard venue={venue} />
          </div>
        </Container>
      </VenueRooms>

      <VenueReviews venue={venue} />
      <VenueLocation venue={venue} />
      <VenuePolicies venue={venue} />
      <VenueBookingBar venue={venue} />
    </div>
  );
}
