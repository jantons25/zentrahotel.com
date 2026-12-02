// Notas y reseñas de cada sede, tal como las publica cada OTA en su ficha pública.
// Es la única fuente de verdad: la landing de cada sede y la fila de calificaciones
// de la home (`hotel-intros`) se calculan desde aquí con `lib/normalize.ts`.
//
// Leído el 01-dic-2026 (detalle y criterios en docs/resenas-fase1-datos.md).
// Al actualizar: copiar nota, escala, número de reseñas, etiqueta, subnotas y
// distribución tal como los muestra cada ficha, y cambiar `fetchedAt` y
// `REVIEWS_UPDATED_AT`. Las reseñas de huéspedes no se reemplazan solas: se eligen
// a mano (nota ≥ 4,5/5, últimos 24 meses, algo concreto, solo nombre de pila).
//
// Fuera a propósito:
// - El anuncio de Airbnb 997079921341217786 (suite con jacuzzi de Balta): sin reseñas.
// - Tripadvisor de Plaza (d34851168) y San José (d34851165): fichas sin opiniones.
import type { VenueId, VenueReviewsData } from "@/features/reviews/types";

/** Fecha de la última lectura de las fichas (se muestra en "¿Cómo calculamos la nota?"). */
export const REVIEWS_UPDATED_AT = "2026-12-01";

const READ = REVIEWS_UPDATED_AT;

const BOOKING_BALTA = "https://www.booking.com/hotel/pe/zentra.es.html";
const BOOKING_PLAZA = "https://www.booking.com/hotel/pe/zentra-plaza.es.html";
const BOOKING_SAN_JOSE =
  "https://www.booking.com/hotel/pe/zentra-san-jose.es.html";
const GOOGLE_BALTA =
  "https://www.google.com/maps/place/Zentra+Hotel/@-6.7690334,-79.838089,17z/data=!4m9!3m8!1s0x904ceed64d67c683:0xf4e964c8acd4868c";
const GOOGLE_PLAZA =
  "https://www.google.com/maps/place/ZENTRA+PLAZA/@-6.7717482,-79.8403072,17z/data=!4m9!3m8!1s0x904cef00728b4309:0xcfa8be2152b2312d";
const GOOGLE_SAN_JOSE =
  "https://www.google.com/maps/place/Zentra+Hotel+%26+Cowork+San+Jos%C3%A9/@-6.7710879,-79.8408979,17z/data=!4m9!3m8!1s0x904ceed8003d9d05:0xb3484e253c8161";
const TRIPADVISOR_BALTA =
  "https://www.tripadvisor.com.pe/Hotel_Review-g298439-d3165331-Reviews-Zentra_Hotel_Cowork_Balta-Chiclayo_Lambayeque_Region.html";
const AIRBNB_BALTA_CENTRO =
  "https://www.airbnb.com.pe/rooms/786949326419711853";

const PERU = { es: "Perú", en: "Peru" };

export const venueReviews: Record<VenueId, VenueReviewsData> = {
  balta: {
    venue: "balta",
    sources: [
      {
        ota: "booking",
        name: "Zentra Hotel",
        url: BOOKING_BALTA,
        score: 8.1,
        scale: 10,
        reviews: 172,
        label: { es: "Muy bien", en: "Very good" },
        subscores: {
          staff: 9.1,
          facilities: 8.3,
          cleanliness: 8.8,
          comfort: 8.3,
          value: 8.2,
          location: 8.9,
          wifi: 7.3,
        },
        distribution: [90, 57, 16, 5, 4],
        fetchedAt: READ,
      },
      {
        ota: "expedia",
        name: "Zentra Hotel",
        url: "https://www.expedia.com/Chiclayo-Hotels-Zentra-Hotel.h37106687.Hotel-Information",
        score: 7.2,
        scale: 10,
        reviews: 12,
        label: { es: "Bueno", en: "Good" },
        subscores: {
          cleanliness: 8.6,
          staff: 9.2,
          amenities: 6.6,
          condition: 7.8,
          location: 6.0,
        },
        distribution: [4, 3, 2, 2, 1],
        fetchedAt: READ,
      },
      {
        ota: "airbnb",
        name: "Habitación en el centro de Chiclayo · Desayuno",
        url: AIRBNB_BALTA_CENTRO,
        score: 4.77,
        scale: 5,
        reviews: 13,
        subscores: {
          cleanliness: 4.8,
          accuracy: 4.5,
          checkin: 4.8,
          communication: 5.0,
          location: 5.0,
          value: 4.8,
        },
        // 85 % · 8 % · 8 % de 13.
        distribution: [11, 1, 1, 0, 0],
        fetchedAt: READ,
      },
      {
        ota: "airbnb",
        name: "Habitación a 5 min de la Catedral · Desayuno",
        url: "https://www.airbnb.com.pe/rooms/791901979242665406",
        score: 5.0,
        scale: 5,
        reviews: 3,
        subscores: {
          cleanliness: 5.0,
          accuracy: 5.0,
          checkin: 5.0,
          communication: 5.0,
          location: 5.0,
          value: 4.7,
        },
        distribution: [3, 0, 0, 0, 0],
        fetchedAt: READ,
      },
      {
        ota: "airbnb",
        name: "Habitación triple en el centro · Desayuno",
        url: "https://www.airbnb.com.pe/rooms/646250449694188729",
        score: 4.0,
        scale: 5,
        reviews: 4,
        subscores: {
          cleanliness: 4.2,
          accuracy: 4.2,
          checkin: 4.0,
          communication: 3.0,
          location: 4.0,
          value: 3.8,
        },
        // 25 % · 50 % · 25 % de 4.
        distribution: [1, 2, 1, 0, 0],
        fetchedAt: READ,
      },
      {
        ota: "tripadvisor",
        name: "Zentra Hotel & Cowork - Balta",
        url: TRIPADVISOR_BALTA,
        score: 4.8,
        scale: 5,
        reviews: 87,
        subscores: {
          rooms: 4.8,
          service: 4.7,
          value: 4.5,
          cleanliness: 4.9,
          location: 4.6,
          sleep: 4.9,
        },
        distribution: [79, 5, 1, 0, 2],
        fetchedAt: READ,
      },
      {
        ota: "google",
        name: "Zentra Hotel",
        url: GOOGLE_BALTA,
        score: 4.1,
        scale: 5,
        reviews: 398,
        subscores: {},
        distribution: [207, 96, 57, 17, 21],
        fetchedAt: READ,
      },
    ],
    reviews: [
      {
        id: "balta-booking-nataly",
        ota: "booking",
        firstName: "Nataly",
        origin: PERU,
        date: "2026-11",
        tripType: "couple",
        score: 10,
        scale: 10,
        text: {
          es: "La habitación limpia y moderna. El baño limpio. La atención del personal muy amable. El desayuno completo y rico.",
          en: "The room was clean and modern. The bathroom was clean. The staff were very friendly. The breakfast was complete and tasty.",
        },
        originalLocale: "es",
        url: BOOKING_BALTA,
      },
      {
        id: "balta-google-luis",
        ota: "google",
        firstName: "Luis",
        date: "2025",
        score: 5,
        scale: 5,
        text: {
          es: "Muy buena atención! Incluso al salir deje mis audífonos en el comedor y no había caminado una cuadra cuando me llamaron para avisarme que los había olvidado! Excelente personal !",
          en: "Very good service! When I left I forgot my earphones in the dining room, and I hadn't even walked a block when they called to tell me I'd left them behind! Excellent staff!",
        },
        originalLocale: "es",
        url: GOOGLE_BALTA,
      },
      {
        id: "balta-booking-mariela",
        ota: "booking",
        firstName: "Mariela",
        origin: { es: "España", en: "Spain" },
        date: "2025-08",
        tripType: "family",
        score: 10,
        scale: 10,
        text: {
          es: "La localización muy buena, cerca del centro, a unos pasos del mercado central. Todo tipo de comercios cerca. Aunque esta cerca de una avenida principal, sus ventanas están bien insonorizadas",
          en: "Very good location, close to the centre, a few steps from the central market. All kinds of shops nearby. Although it's near a main avenue, its windows are well soundproofed.",
        },
        originalLocale: "es",
        url: BOOKING_BALTA,
      },
      {
        id: "balta-tripadvisor-sheyla",
        ota: "tripadvisor",
        firstName: "Sheyla",
        date: "2025-02",
        tripType: "couple",
        score: 5,
        scale: 5,
        text: {
          es: "Es un hotel céntrico a unas pocas cuadras de la plaza de armas, es un muy acogedor, el personal es amable y gentil , es un hotel muy lindo, cuentan con servicio a la habitación y sobre todo es muy limpio y puedes descansar como si estuvieras. En casa",
          en: "It's a central hotel a few blocks from the Plaza de Armas. It's very cosy, the staff are kind and friendly, it's a lovely hotel, they have room service and above all it's very clean and you can rest as if you were at home.",
        },
        originalLocale: "es",
        url: TRIPADVISOR_BALTA,
      },
      {
        id: "balta-airbnb-frank-diego",
        ota: "airbnb",
        firstName: "Frank Diego",
        origin: { es: "Madrid, España", en: "Madrid, Spain" },
        date: "2025-01",
        score: 5,
        scale: 5,
        text: {
          es: "Totalmente recomendable. Ubicación en pleno centro de la ciudad. Habitación limpia. Todo el staff muy amable. En especial Emilia. Volveríamos a quedarnos con ellos. Feliz 2025",
          en: "Highly recommended. Location right in the city centre. Clean room. All the staff very friendly, especially Emilia. We'd stay with them again. Happy 2025",
        },
        originalLocale: "es",
        url: AIRBNB_BALTA_CENTRO,
      },
      {
        id: "balta-booking-robin",
        ota: "booking",
        firstName: "Robin",
        origin: { es: "Reino Unido", en: "United Kingdom" },
        date: "2025-06",
        tripType: "solo",
        score: 9,
        scale: 10,
        text: {
          en: "It's a beautiful place to stay. The rooms are very new, with new furniture and a comfortable bed, the bathroom is like new. The location is great, two minutes from the square. […] But it's the staff that make the difference, attentive and industrious.",
          es: "Es un lugar precioso para alojarse. Las habitaciones son muy nuevas, con muebles nuevos y una cama cómoda, y el baño está como nuevo. La ubicación es excelente, a dos minutos de la plaza. […] Pero lo que marca la diferencia es el personal, atento y trabajador.",
        },
        originalLocale: "en",
        url: BOOKING_BALTA,
      },
    ],
  },

  plaza: {
    venue: "plaza",
    sources: [
      {
        ota: "booking",
        name: "Zentra Plaza Hotel & Cowork",
        url: BOOKING_PLAZA,
        score: 8.9,
        scale: 10,
        reviews: 18,
        label: { es: "Fabuloso", en: "Fabulous" },
        subscores: {
          staff: 9.0,
          facilities: 8.9,
          cleanliness: 9.2,
          comfort: 9.0,
          value: 8.9,
          location: 9.3,
          wifi: 10,
        },
        distribution: [13, 4, 0, 0, 1],
        fetchedAt: READ,
      },
      {
        ota: "expedia",
        name: "Zentra Plaza",
        url: "https://www.expedia.com/Chiclayo-Hotels-Zentra-Plaza.h133051300.Hotel-Information",
        score: 10,
        scale: 10,
        reviews: 2,
        label: { es: "Excepcional", en: "Exceptional" },
        subscores: {
          cleanliness: 10,
          staff: 10,
          amenities: 10,
          condition: 10,
        },
        distribution: [2, 0, 0, 0, 0],
        fetchedAt: READ,
      },
      {
        ota: "google",
        name: "ZENTRA PLAZA",
        url: GOOGLE_PLAZA,
        score: 4.8,
        scale: 5,
        reviews: 8,
        subscores: {},
        distribution: [7, 0, 1, 0, 0],
        fetchedAt: READ,
      },
    ],
    reviews: [
      {
        id: "plaza-booking-anthony",
        ota: "booking",
        firstName: "Anthony",
        origin: PERU,
        date: "2026-11",
        tripType: "group",
        score: 10,
        scale: 10,
        text: {
          es: "La cercanía del hotel a la catedral, su desayuno buffet y su área de cowork. Excelente atención y cómodas habitaciones. Espero volver pronto.",
          en: "How close the hotel is to the cathedral, its breakfast buffet and its cowork area. Excellent service and comfortable rooms. I hope to be back soon.",
        },
        originalLocale: "es",
        url: BOOKING_PLAZA,
      },
      {
        id: "plaza-booking-ro",
        ota: "booking",
        firstName: "Ro",
        origin: PERU,
        date: "2026-11",
        tripType: "couple",
        score: 10,
        scale: 10,
        text: {
          es: "Incluye desayuno, tiene varias cosas para elegir y el café estaba muy rico. El cuarto tenía aire acondicionado, lo cual fue excelente para las temperaturas de Chiclayo, estuvimos como a 35 grados Celsius.",
          en: "Breakfast is included, there are several things to choose from and the coffee was delicious. The room had air conditioning, which was excellent for Chiclayo's temperatures; it was about 35 degrees Celsius.",
        },
        originalLocale: "es",
        url: BOOKING_PLAZA,
      },
      {
        id: "plaza-google-miriam",
        ota: "google",
        firstName: "Miriam",
        date: "2026-11",
        tripType: "family",
        score: 5,
        scale: 5,
        text: {
          es: "Lugar muy agradable para pasar en familia, además muy cerca del centro histórico de Chiclayo. Volveremos con gusto.",
          en: "A very pleasant place to stay with the family, and very close to Chiclayo's historic centre. We'll gladly be back.",
        },
        originalLocale: "es",
        url: GOOGLE_PLAZA,
      },
      {
        id: "plaza-booking-nataly",
        ota: "booking",
        firstName: "Nataly",
        origin: PERU,
        date: "2026-11",
        tripType: "solo",
        score: 10,
        scale: 10,
        text: {
          es: "Me agradó el buen ambiente, trato y el buen desayuno que brinda . Mucha amabilidad y buen trato . Buen hotel para llegar a conocer o viaje de negocios",
          en: "I liked the good atmosphere, the way they treat you and the good breakfast they serve. Very friendly and kind. A good hotel for sightseeing or a business trip.",
        },
        originalLocale: "es",
        url: BOOKING_PLAZA,
      },
      {
        id: "plaza-booking-walter",
        ota: "booking",
        firstName: "Walter",
        origin: PERU,
        date: "2026-11",
        tripType: "couple",
        score: 10,
        scale: 10,
        text: {
          es: "Su ubicación a pocos metros de la Catedral Santa Maria y el parque principal.",
          en: "Its location, a few metres from the Santa María Cathedral and the main park.",
        },
        originalLocale: "es",
        url: BOOKING_PLAZA,
      },
      {
        id: "plaza-booking-nathali",
        ota: "booking",
        firstName: "Nathali",
        origin: PERU,
        date: "2026-11",
        tripType: "solo",
        score: 10,
        scale: 10,
        text: {
          es: "La atención de todos fue increíble, siempre preocupados y atentos.",
          en: "Everyone's service was incredible, always caring and attentive.",
        },
        originalLocale: "es",
        url: BOOKING_PLAZA,
      },
    ],
  },

  "san-jose": {
    venue: "san-jose",
    sources: [
      {
        ota: "booking",
        name: "Zentra San José Hotel & Cowork",
        url: BOOKING_SAN_JOSE,
        score: 9.6,
        scale: 10,
        reviews: 7,
        label: { es: "Excepcional", en: "Exceptional" },
        subscores: {
          staff: 10,
          facilities: 9.6,
          cleanliness: 10,
          comfort: 10,
          value: 10,
          location: 10,
        },
        distribution: [6, 1, 0, 0, 0],
        fetchedAt: READ,
      },
      {
        ota: "expedia",
        name: "Zentra Hotel & Cowork San José",
        url: "https://www.expedia.com/Chiclayo-Hotels-Zentra-Hotel-Cowork-San-Jose.h129134618.Hotel-Information",
        score: 6.0,
        scale: 10,
        reviews: 4,
        subscores: {
          cleanliness: 7.0,
          staff: 7.6,
          amenities: 6.6,
          condition: 6.6,
        },
        distribution: [0, 2, 1, 0, 1],
        fetchedAt: READ,
      },
      {
        ota: "google",
        name: "Zentra Hotel & Cowork San José",
        url: GOOGLE_SAN_JOSE,
        score: 5.0,
        scale: 5,
        reviews: 2,
        subscores: {},
        distribution: [2, 0, 0, 0, 0],
        fetchedAt: READ,
      },
    ],
    reviews: [
      {
        id: "san-jose-booking-diego",
        ota: "booking",
        firstName: "Diego",
        origin: PERU,
        date: "2026-11",
        tripType: "solo",
        score: 10,
        scale: 10,
        text: {
          es: "Buen lugar, super cómodo con aire acondicionado, ubicación céntrica.",
          en: "A good place, very comfortable, with air conditioning and a central location.",
        },
        originalLocale: "es",
        url: BOOKING_SAN_JOSE,
      },
      {
        id: "san-jose-google-elizabeth",
        ota: "google",
        firstName: "Elizabeth",
        date: "2026-11",
        score: 5,
        scale: 5,
        text: {
          es: "Una muy buena atención, el personal es muy, muy amable, te dan un buen trato. Lo único que cambiaría es el colchón de la habitación donde me aloje, por lo demás todo bien, la habitación es amplia ventilada, muy comoda.",
          en: "Very good service, the staff are very, very friendly and treat you well. The only thing I'd change is the mattress in the room I stayed in; otherwise everything was fine, the room is spacious, airy and very comfortable.",
        },
        originalLocale: "es",
        url: GOOGLE_SAN_JOSE,
      },
      {
        id: "san-jose-booking-gerardo",
        ota: "booking",
        firstName: "Gerardo",
        origin: PERU,
        date: "2026-11",
        tripType: "solo",
        score: 10,
        scale: 10,
        text: {
          es: "La ubicación y la atención fueron excelentes",
          en: "The location and the service were excellent.",
        },
        originalLocale: "es",
        url: BOOKING_SAN_JOSE,
      },
      {
        id: "san-jose-booking-luis",
        ota: "booking",
        firstName: "Luis",
        origin: PERU,
        date: "2026-11",
        tripType: "solo",
        score: 10,
        scale: 10,
        text: {
          es: "Las habitaciones muy cómodas",
          en: "Very comfortable rooms.",
        },
        originalLocale: "es",
        url: BOOKING_SAN_JOSE,
      },
    ],
  },
};
