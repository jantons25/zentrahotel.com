// Contenido de las tres páginas de sede y de sus galerías de espacios.
//
// Perfil de cada sede (guía el tono de los textos): Balta, ejecutivo; Plaza, familiar
// y turista; San José, corporativo (es la única con coworking).
//
// Pendientes de confirmar (no se inventan):
// - Camas de las dobles estándar (las tres sedes) y de las triples (Balta y San José):
//   sin dato, la ficha muestra solo la capacidad.
// - Plaza Individual estándar: sin fotos propias; usa las de la doble estándar en otro
//   orden (ver venue-photos.ts).
// - Distancias de las actividades: estimadas sobre el croquis del centro; verificar
//   en Google Maps antes de publicar.
import { baltaPhotos, plazaPhotos, sanJosePhotos } from "@/features/venues/data/venue-photos";
import type {
  VenueGalleryArea,
  VenuePage,
  VenuePhoto,
  VenuePolicy,
  VenueRoomType,
  VenueRoomTypeId,
  VenueService,
  VenueSlug,
} from "@/features/venues/types";
import type { LocalizedString } from "@/lib/i18n-pick";

// --- Habitaciones -------------------------------------------------------------

const ROOM_NAMES: Record<VenueRoomTypeId, LocalizedString> = {
  "individual-standard": { es: "Individual Estándar", en: "Standard Single" },
  "doble-standard": { es: "Doble Estándar", en: "Standard Double" },
  "doble-confort": { es: "Doble Confort", en: "Comfort Double" },
  twin: { es: "Twin Estándar", en: "Standard Twin" },
  "triple-standard": { es: "Triple Estándar", en: "Standard Triple" },
  "cuadruple-standard": { es: "Cuádruple Estándar", en: "Standard Quadruple" },
  "quintuple-standard": { es: "Quíntuple Estándar", en: "Standard Quintuple" },
  suite: { es: "Suite con Jacuzzi", en: "Jacuzzi Suite" },
};

const BEDS = {
  single15: { es: "1 cama de 1.5 plazas", en: "1 single bed (1.5 seats)" },
  single2: { es: "1 cama de 2 plazas", en: "1 double bed (2 seats)" },
  queen: { es: "1 cama Queen", en: "1 Queen bed" },
  king: { es: "1 cama King", en: "1 King bed" },
  twin: { es: "2 camas de 1.5 plazas", en: "2 single beds (1.5 seats)" },
  bunk: {
    es: "Camas de 1.5 plazas y un camarote",
    en: "Single beds (1.5 seats) and a bunk bed",
  },
} satisfies Record<string, LocalizedString>;

type RoomInput = Omit<VenueRoomType, "name" | "photos">;

function rooms(
  photos: Record<string, VenuePhoto[]>,
  list: RoomInput[],
): VenueRoomType[] {
  return list.map((room) => ({
    ...room,
    name: ROOM_NAMES[room.id],
    photos: photos[room.id] ?? [],
  }));
}

// --- Áreas de la galería ------------------------------------------------------

function areas(photos: Record<string, VenuePhoto[]>): VenueGalleryArea[] {
  const all: Omit<VenueGalleryArea, "photos">[] = [
    {
      id: "comedor",
      name: { es: "Comedor y desayuno", en: "Dining room and breakfast" },
      features: {
        es: "Desayuno buffet incluido · Comedor · Atención cada mañana",
        en: "Breakfast buffet included · Dining room · Served every morning",
      },
    },
    {
      id: "recepcion",
      name: { es: "Recepción y áreas comunes", en: "Front desk and common areas" },
      features: {
        es: "Recepción 24 horas · Guardaequipaje · Wi-Fi",
        en: "24-hour front desk · Luggage storage · Wi-Fi",
      },
    },
    {
      id: "bano",
      name: { es: "Baño", en: "Bathroom" },
      features: {
        es: "Baño privado · Agua caliente · Toallas",
        en: "Private bathroom · Hot water · Towels",
      },
    },
  ];
  return all
    .map((area) => ({ ...area, photos: photos[area.id] ?? [] }))
    .filter((area) => area.photos.length > 0);
}

// --- Servicios ----------------------------------------------------------------

const SERVICE: Record<string, VenueService> = {
  breakfast: { icon: "breakfast", label: { es: "Desayuno buffet incluido", en: "Breakfast buffet included" } },
  wifi: { icon: "wifi", label: { es: "Wi-Fi", en: "Wi-Fi" } },
  reception: { icon: "reception", label: { es: "Recepción 24 horas", en: "24-hour front desk" } },
  parking: {
    icon: "parking",
    label: {
      es: "Estacionamiento a una cuadra como máximo (no está en el hotel)",
      en: "Parking within one block (not on the premises)",
    },
  },
  luggage: { icon: "luggage", label: { es: "Guardaequipaje", en: "Luggage storage" } },
  laundry: { icon: "laundry", label: { es: "Lavandería", en: "Laundry" } },
  roomService: { icon: "room-service", label: { es: "Room service", en: "Room service" } },
  elevator: { icon: "elevator", label: { es: "Ascensor", en: "Elevator" } },
  cowork: { icon: "cowork", label: { es: "Coworking y sala de reuniones", en: "Coworking and meeting room" } },
  dining: { icon: "dining", label: { es: "Comedor", en: "Dining room" } },
  cleaning: { icon: "cleaning", label: { es: "Limpieza diaria", en: "Daily housekeeping" } },
  invoice: { icon: "invoice", label: { es: "Factura electrónica", en: "Electronic invoice" } },
  payment: { icon: "payment", label: { es: "Pago con tarjeta, Yape y Plin", en: "Card, Yape and Plin payments" } },
  accessible: { icon: "accessible", label: { es: "Habitaciones accesibles", en: "Accessible rooms" } },
  camera: { icon: "camera", label: { es: "Cámaras de seguridad", en: "Security cameras" } },
  key: { icon: "key", label: { es: "Llave electrónica", en: "Electronic key card" } },
  fridge: { icon: "fridge", label: { es: "Frigobar en todas las habitaciones", en: "Minibar in every room" } },
  pets: { icon: "pet", label: { es: "Se aceptan mascotas", en: "Pets allowed" } },
};

const services = (...keys: (keyof typeof SERVICE)[]) => keys.map((key) => SERVICE[key]);

// --- Políticas ----------------------------------------------------------------

function policies(petsAllowed: boolean): VenuePolicy[] {
  return [
    {
      id: "horarios",
      icon: "clock",
      title: { es: "Horarios", en: "Check-in and check-out" },
      summary: {
        es: "Check-in desde las 2:00 p. m. · Check-out hasta las 11:00 a. m.",
        en: "Check-in from 2:00 p.m. · Check-out by 11:00 a.m.",
      },
      details: [
        { es: "Check-in: desde las 2:00 p. m.", en: "Check-in: from 2:00 p.m." },
        { es: "Check-out: hasta las 11:00 a. m.", en: "Check-out: by 11:00 a.m." },
        {
          es: "Early check-in y late check-out con costo adicional, según la habitación. Consúltalo con recepción.",
          en: "Early check-in and late check-out at an extra cost, depending on the room. Ask the front desk.",
        },
      ],
    },
    {
      id: "reglas",
      icon: "rules",
      title: { es: "Reglas del hotel", en: "House rules" },
      summary: {
        es: "Para que tu estadía y la de los demás huéspedes transcurra sin inconvenientes.",
        en: "So that your stay, and everyone else's, goes smoothly.",
      },
      details: [
        { es: "Prohibido fumar en todo el hotel.", en: "No smoking anywhere in the hotel." },
        { es: "Se permiten visitas.", en: "Visitors are allowed." },
        { es: "Los niños se alojan gratis.", en: "Children stay free." },
        { es: "Edad mínima para registrarse: 18 años.", en: "Minimum check-in age: 18." },
        petsAllowed
          ? { es: "Se aceptan mascotas.", en: "Pets are allowed." }
          : { es: "No se aceptan mascotas.", en: "Pets are not allowed." },
      ],
    },
    {
      id: "pagos",
      icon: "card",
      title: { es: "Reservas y pagos", en: "Bookings and payments" },
      summary: {
        es: "Aceptamos todas las formas de pago. Las tarifas no son reembolsables.",
        en: "We accept all forms of payment. Rates are non-refundable.",
      },
      details: [
        {
          es: "Aceptamos todas las formas de pago, incluidas tarjeta, Yape y Plin.",
          en: "We accept all forms of payment, including card, Yape and Plin.",
        },
        {
          es: "Las reservas por la web y por WhatsApp se confirman con un adelanto del 50 %.",
          en: "Bookings made on the website or by WhatsApp are confirmed with a 50% deposit.",
        },
        { es: "Las tarifas no son reembolsables.", en: "Rates are non-refundable." },
      ],
    },
    {
      id: "documentos",
      icon: "document",
      title: { es: "Documentos", en: "Documents" },
      summary: {
        es: "Al registrarte, presenta tu DNI o pasaporte.",
        en: "Please show your ID card or passport at check-in.",
      },
      details: [
        { es: "DNI o pasaporte vigente de cada huésped.", en: "A valid ID card or passport for each guest." },
        {
          es: "Huéspedes extranjeros de estancia corta: exoneración del IGV presentando el pasaporte y el registro migratorio de ingreso al Perú.",
          en: "Short-stay foreign guests: VAT (IGV) exemption on presenting their passport and the immigration entry record for Peru.",
        },
      ],
    },
  ];
}

// --- Sedes --------------------------------------------------------------------

const B = baltaPhotos;
const P = plazaPhotos;
const S = sanJosePhotos;
const pickPhoto = (list: VenuePhoto[], file: string) => {
  const photo = list.find((item) => item.src.includes(`/${file}.webp`));
  if (!photo) throw new Error(`Foto no encontrada: ${file}`);
  return photo;
};

export const venuePages: Record<VenueSlug, VenuePage> = {
  "sede-balta": {
    slug: "sede-balta",
    name: "Zentra Balta",
    propertyCode: "h4UU3o",
    address: "Calle Leoncio Prado 919, Chiclayo",
    mapQuery: "Calle Leoncio Prado 919, Chiclayo, Perú",
    metaDescription: {
      es: "Zentra Balta: hotel ejecutivo junto a la Av. Balta, en el centro de Chiclayo. Suite con jacuzzi, desayuno buffet y recepción 24 horas. Reserva directo.",
      en: "Zentra Balta: business hotel next to Av. Balta in central Chiclayo. Jacuzzi suite, breakfast buffet and a 24-hour front desk. Book direct.",
    },
    heroSlides: [
      {
        id: "balta-suite",
        image: "/images/balta/landing/banners/suite-jacuzzi.webp",
        imageMobile: "/images/balta/landing/banners/mobile/suite-jacuzzi.webp",
        alt: {
          es: "Suite de Zentra Balta con cama King y tina jacuzzi al fondo.",
          en: "Zentra Balta suite with a King bed and a jacuzzi tub behind.",
        },
        title: { es: "Suite con jacuzzi", en: "Jacuzzi suite" },
        titleEmphasis: { es: "y cama King.", en: "with a King bed." },
        subtitle: {
          es: "La habitación más amplia de Zentra Balta, con aire acondicionado y vista a la calle.",
          en: "The most spacious room at Zentra Balta, with air conditioning and a street view.",
        },
      },
      {
        id: "balta-doble",
        image: "/images/balta/landing/banners/doble-standard.webp",
        imageMobile: "/images/balta/landing/banners/mobile/doble-standard.webp",
        alt: {
          es: "Habitación doble estándar de Zentra Balta con cama matrimonial y pared verde.",
          en: "Standard double room at Zentra Balta with a double bed and a green wall.",
        },
        title: { es: "Descanso que rinde:", en: "Rest that works for you:" },
        titleEmphasis: {
          es: "escritorio, Smart TV y llave electrónica.",
          en: "desk, Smart TV and key card.",
        },
        subtitle: {
          es: "Habitaciones pensadas para el viaje de trabajo, a media cuadra de la Av. Balta.",
          en: "Rooms designed for business trips, half a block from Av. Balta.",
        },
      },
      {
        id: "balta-desayuno",
        image: "/images/balta/landing/banners/desayuno.webp",
        imageMobile: "/images/balta/landing/banners/mobile/desayuno.webp",
        alt: {
          es: "Desayuno servido en una mesa del comedor de Zentra Balta.",
          en: "Breakfast served at a table in the Zentra Balta dining room.",
        },
        title: { es: "Desayuno buffet", en: "Breakfast buffet" },
        titleEmphasis: { es: "incluido.", en: "included." },
        subtitle: {
          es: "Empieza el día con energía antes de salir a tus reuniones.",
          en: "Start the day with energy before heading to your meetings.",
        },
      },
      {
        id: "balta-comedor",
        image: "/images/balta/landing/banners/comedor.webp",
        imageMobile: "/images/balta/landing/banners/mobile/comedor.webp",
        alt: {
          es: "Comedor de Zentra Balta con mesas y la barra del desayuno.",
          en: "Zentra Balta dining room with tables and the breakfast counter.",
        },
        title: { es: "Recepción 24 h", en: "24-hour front desk" },
        titleEmphasis: {
          es: "y comedor para empezar el día.",
          en: "and a dining room to start the day.",
        },
        subtitle: {
          es: "Te recibimos a cualquier hora y te esperamos con el desayuno listo.",
          en: "We welcome you at any hour and have breakfast ready for you.",
        },
      },
    ],
    mosaic: [
      { photo: pickPhoto(B.suite, "suite-0526"), label: ROOM_NAMES.suite, roomTypeId: "suite" },
      { photo: pickPhoto(B["doble-standard"], "doble-standard-0605"), label: ROOM_NAMES["doble-standard"], roomTypeId: "doble-standard" },
      { photo: pickPhoto(B["individual-standard"], "individual-standard-0465"), label: ROOM_NAMES["individual-standard"], roomTypeId: "individual-standard" },
      { photo: pickPhoto(B["triple-standard"], "triple-standard-0416"), label: ROOM_NAMES["triple-standard"], roomTypeId: "triple-standard" },
      { photo: pickPhoto(B.comedor, "comedor-0489"), label: { es: "Comedor", en: "Dining room" }, areaId: "comedor" },
    ],
    description: [
      {
        es: "Zentra Balta está a media cuadra de la Av. Balta, el eje comercial y bancario de Chiclayo. Es la sede pensada para el viaje de trabajo: llegas, dejas la maleta y en minutos estás en tu reunión, en el banco o en las tiendas del centro.",
        en: "Zentra Balta is half a block from Av. Balta, Chiclayo's shopping and banking hub. It is the location designed for business trips: you arrive, drop your bag and within minutes you are at your meeting, the bank or the downtown shops.",
      },
      {
        es: "Todas las habitaciones tienen escritorio, Smart TV, frigobar y llave electrónica, y el desayuno buffet está incluido. Para descansar en grande está la Suite con jacuzzi, cama King y aire acondicionado.",
        en: "Every room has a desk, Smart TV, minibar and electronic key card, and the breakfast buffet is included. For a bigger treat there is the Jacuzzi Suite, with a King bed and air conditioning.",
      },
      {
        es: "La recepción atiende las 24 horas, con guardaequipaje, lavandería, room service y factura electrónica para tus rendiciones de viaje.",
        en: "The front desk is open 24 hours, with luggage storage, laundry, room service and electronic invoices for your expense reports.",
      },
    ],
    activities: [
      {
        icon: "market",
        title: { es: "Mercado Modelo y Mercado de Brujos", en: "Mercado Modelo and the Witches' Market" },
        description: {
          es: "El mercado más emblemático de Chiclayo: frutas, dulces norteños, artesanía y hierbas tradicionales.",
          en: "Chiclayo's most iconic market: fruit, northern sweets, crafts and traditional herbs.",
        },
        distance: { es: "5 min a pie", en: "5 min walk" },
        onMap: true,
      },
      {
        icon: "shopping",
        title: { es: "Av. Balta, zona comercial y bancaria", en: "Av. Balta, shops and banks" },
        description: {
          es: "Bancos, farmacias, tiendas y cafés en la avenida principal del centro.",
          en: "Banks, pharmacies, shops and cafés on downtown's main avenue.",
        },
        distance: { es: "A media cuadra", en: "Half a block away" },
        onMap: true,
      },
      {
        icon: "cathedral",
        title: { es: "Parque Principal y Catedral", en: "Main Square and Cathedral" },
        description: {
          es: "El corazón del centro histórico, con la Catedral de Santa María.",
          en: "The heart of the historic centre, with the Santa María Cathedral.",
        },
        distance: { es: "5 min a pie", en: "5 min walk" },
        onMap: true,
      },
      {
        icon: "food",
        title: { es: "Restaurantes de comida norteña", en: "Northern Peruvian restaurants" },
        description: {
          es: "Arroz con pato, cabrito y cebiche en los restaurantes del centro.",
          en: "Duck rice, goat stew and ceviche at downtown restaurants.",
        },
        distance: { es: "A pocas cuadras", en: "A few blocks away" },
        onMap: true,
      },
      {
        icon: "park",
        title: { es: "Paseo de las Musas", en: "Paseo de las Musas" },
        description: {
          es: "Paseo con esculturas y jardines para caminar al atardecer.",
          en: "A promenade with sculptures and gardens for an evening walk.",
        },
        distance: { es: "15 min a pie", en: "15 min walk" },
      },
      {
        icon: "museum",
        title: { es: "Museo Tumbas Reales de Sipán", en: "Royal Tombs of Sipán Museum" },
        description: {
          es: "El tesoro del Señor de Sipán, en la ciudad de Lambayeque.",
          en: "The treasure of the Lord of Sipán, in the city of Lambayeque.",
        },
        distance: { es: "25 min en auto", en: "25 min by car" },
      },
    ],
    roomTypes: rooms(B, [
      {
        id: "individual-standard",
        capacity: 1,
        beds: BEDS.single15,
        view: "interior",
        climate: "fan",
        extras: ["fridge", "key"],
        description: {
          es: "Para el viaje de trabajo en solitario: cama de plaza y media, escritorio para tus pendientes y frigobar. Con vista interior, más silenciosa.",
          en: "For the solo business trip: a single bed, a desk for your to-dos and a minibar. It faces the interior, so it is quieter.",
        },
      },
      {
        id: "doble-standard",
        capacity: 2,
        view: "interior",
        climate: "fan",
        extras: ["fridge", "key"],
        description: {
          es: "Cómoda para dos o para quien viaja solo y quiere más espacio. Escritorio, Smart TV, frigobar y llave electrónica.",
          en: "Comfortable for two, or for a solo traveller who wants more space. Desk, Smart TV, minibar and electronic key card.",
        },
      },
      {
        id: "triple-standard",
        capacity: 3,
        view: "interior",
        climate: "fan",
        extras: ["fridge", "key"],
        description: {
          es: "Espacio para tres: ideal para equipos de trabajo o familias pequeñas, con escritorio y frigobar.",
          en: "Room for three: ideal for work teams or small families, with a desk and a minibar.",
        },
      },
      {
        id: "suite",
        capacity: 2,
        beds: BEDS.king,
        view: "street",
        climate: "ac",
        extras: ["jacuzzi", "fridge", "key"],
        description: {
          es: "La habitación más amplia de Balta: cama King, tina jacuzzi, aire acondicionado y vista a la calle. Para celebrar o descansar de verdad después de una jornada larga.",
          en: "Balta's most spacious room: King bed, jacuzzi tub, air conditioning and a street view. To celebrate, or to truly unwind after a long day.",
        },
      },
    ]),
    services: services(
      "breakfast", "wifi", "reception", "luggage", "laundry", "roomService",
      "dining", "cleaning", "invoice", "payment", "accessible", "camera", "key", "fridge",
    ),
    policies: policies(false),
    areas: areas(B),
  },

  "sede-plaza": {
    slug: "sede-plaza",
    name: "Zentra Plaza",
    propertyCode: "6lEIN9",
    address: "Calle Elías Aguirre 520, Chiclayo",
    mapQuery: "Calle Elías Aguirre 520, Chiclayo, Perú",
    metaDescription: {
      es: "Zentra Plaza: hotel familiar a pasos del Parque Principal y la Catedral de Chiclayo. Habitaciones de hasta 5 personas, desayuno buffet y mascotas bienvenidas.",
      en: "Zentra Plaza: family hotel steps from Chiclayo's Main Square and Cathedral. Rooms for up to 5 people, breakfast buffet and pets welcome.",
    },
    heroSlides: [
      {
        id: "plaza-quintuple",
        image: "/images/plaza/landing/banners/quintuple.webp",
        imageMobile: "/images/plaza/landing/banners/mobile/quintuple.webp",
        alt: {
          es: "Habitación quíntuple de Zentra Plaza con camas y camarote.",
          en: "Quintuple room at Zentra Plaza with beds and a bunk bed.",
        },
        title: { es: "Espacio para toda la familia,", en: "Room for the whole family," },
        titleEmphasis: { es: "hasta 5 personas.", en: "up to 5 people." },
        subtitle: {
          es: "Habitaciones amplias a pasos del Parque Principal y la Catedral.",
          en: "Spacious rooms steps from the Main Square and the Cathedral.",
        },
      },
      {
        id: "plaza-confort",
        image: "/images/plaza/landing/banners/doble-confort.webp",
        imageMobile: "/images/plaza/landing/banners/mobile/doble-confort.webp",
        alt: {
          es: "Habitación doble confort de Zentra Plaza con cama Queen y cabecera capitonada.",
          en: "Comfort double room at Zentra Plaza with a Queen bed and a tufted headboard.",
        },
        title: { es: "Doble Confort:", en: "Comfort Double:" },
        titleEmphasis: {
          es: "cama Queen y aire acondicionado.",
          en: "Queen bed and air conditioning.",
        },
        subtitle: {
          es: "Habitaciones recién estrenadas, con vista a la calle.",
          en: "Brand-new rooms with a street view.",
        },
      },
      {
        id: "plaza-comedor",
        image: "/images/plaza/landing/banners/comedor.webp",
        imageMobile: "/images/plaza/landing/banners/mobile/comedor.webp",
        alt: {
          es: "Comedor de Zentra Plaza con mesas de madera y ventanales.",
          en: "Zentra Plaza dining room with wooden tables and large windows.",
        },
        title: { es: "Desayuno buffet", en: "Breakfast buffet" },
        titleEmphasis: { es: "en el corazón de Chiclayo.", en: "in the heart of Chiclayo." },
        subtitle: {
          es: "Incluido en tu tarifa, para salir a recorrer la ciudad con energía.",
          en: "Included in your rate, so you can head out and explore the city.",
        },
      },
      {
        id: "plaza-buffet",
        image: "/images/plaza/landing/banners/buffet-ia.webp",
        imageMobile: "/images/plaza/landing/banners/mobile/buffet-ia.webp",
        alt: {
          es: "Mesa de desayuno buffet con frutas, panes y jugos.",
          en: "Breakfast buffet table with fruit, bread and juices.",
        },
        title: { es: "Sabores para", en: "Flavours to" },
        titleEmphasis: { es: "empezar el día.", en: "start the day." },
        subtitle: {
          es: "Un desayuno variado cada mañana, para grandes y chicos.",
          en: "A varied breakfast every morning, for adults and kids alike.",
        },
      },
    ],
    mosaic: [
      { photo: pickPhoto(P["quintuple-standard"], "quintuple-standard-2859"), label: ROOM_NAMES["quintuple-standard"], roomTypeId: "quintuple-standard" },
      { photo: pickPhoto(P["doble-confort"], "doble-confort-2947"), label: ROOM_NAMES["doble-confort"], roomTypeId: "doble-confort" },
      { photo: pickPhoto(P.twin, "twin-2916"), label: ROOM_NAMES.twin, roomTypeId: "twin" },
      { photo: pickPhoto(P["cuadruple-standard"], "cuadruple-standard-2797"), label: ROOM_NAMES["cuadruple-standard"], roomTypeId: "cuadruple-standard" },
      { photo: pickPhoto(P.comedor, "comedor-5655"), label: { es: "Comedor", en: "Dining room" }, areaId: "comedor" },
    ],
    description: [
      {
        es: "Zentra Plaza es la sede más reciente de la red, a pasos del Parque Principal y de la Catedral de Chiclayo. Desde aquí recorres el centro histórico a pie y vuelves a descansar entre paseo y paseo.",
        en: "Zentra Plaza is the newest hotel in the network, steps from Chiclayo's Main Square and Cathedral. From here you can explore the historic centre on foot and come back to rest between outings.",
      },
      {
        es: "Pensada para viajar en familia o en grupo: hay habitaciones para dos, cuatro y hasta cinco personas, con cabeceras tapizadas y ropa de cama blanca. El desayuno buffet está incluido y tu mascota también es bienvenida.",
        en: "Designed for family and group trips: there are rooms for two, four and up to five people, with upholstered headboards and crisp white linen. The breakfast buffet is included and your pet is welcome too.",
      },
      {
        es: "Recepción 24 horas, ascensor, guardaequipaje y estacionamiento a una cuadra como máximo para que la llegada sea sencilla.",
        en: "A 24-hour front desk, elevator, luggage storage and parking within one block make arriving easy.",
      },
    ],
    activities: [
      {
        icon: "cathedral",
        title: { es: "Parque Principal y Catedral", en: "Main Square and Cathedral" },
        description: {
          es: "El corazón del centro histórico, con la Catedral de Santa María y la Municipalidad.",
          en: "The heart of the historic centre, with the Santa María Cathedral and the Town Hall.",
        },
        distance: { es: "2 min a pie", en: "2 min walk" },
        onMap: true,
      },
      {
        icon: "park",
        title: { es: "Paseo de las Musas", en: "Paseo de las Musas" },
        description: {
          es: "Esculturas, jardines y espacio para que los chicos caminen y jueguen.",
          en: "Sculptures, gardens and room for kids to walk and play.",
        },
        distance: { es: "12 min a pie", en: "12 min walk" },
        onMap: true,
      },
      {
        icon: "landmark",
        title: { es: "Plazuela Elías Aguirre", en: "Plazuela Elías Aguirre" },
        description: {
          es: "Plazuela tradicional dedicada al héroe naval chiclayano.",
          en: "A traditional small square honouring Chiclayo's naval hero.",
        },
        distance: { es: "5 min a pie", en: "5 min walk" },
        onMap: true,
      },
      {
        icon: "market",
        title: { es: "Mercado Modelo", en: "Mercado Modelo" },
        description: {
          es: "Frutas, dulces norteños y artesanía en el mercado más emblemático de la ciudad.",
          en: "Fruit, northern sweets and crafts at the city's most iconic market.",
        },
        distance: { es: "10 min a pie", en: "10 min walk" },
        onMap: true,
      },
      {
        icon: "museum",
        title: { es: "Museo Tumbas Reales de Sipán", en: "Royal Tombs of Sipán Museum" },
        description: {
          es: "El tesoro del Señor de Sipán, en la ciudad de Lambayeque.",
          en: "The treasure of the Lord of Sipán, in the city of Lambayeque.",
        },
        distance: { es: "25 min en auto", en: "25 min by car" },
      },
      {
        icon: "beach",
        title: { es: "Playa de Pimentel", en: "Pimentel Beach" },
        description: {
          es: "El muelle, los caballitos de totora y el atardecer frente al mar.",
          en: "The pier, the reed fishing boats and the sunset over the sea.",
        },
        distance: { es: "20 min en auto", en: "20 min by car" },
      },
    ],
    roomTypes: rooms(P, [
      {
        id: "individual-standard",
        capacity: 1,
        beds: BEDS.single2,
        view: "interior",
        climate: "fan",
        extras: [],
        description: {
          es: "Una cama de dos plazas para una sola persona: descanso amplio a pasos de la Catedral.",
          en: "A double bed for one person: roomy rest steps from the Cathedral.",
        },
      },
      {
        id: "doble-standard",
        capacity: 2,
        view: "interior",
        climate: "fan",
        extras: [],
        description: {
          es: "Para parejas o amigos que salen a recorrer la ciudad: cabecera tapizada, Smart TV y desayuno buffet incluido.",
          en: "For couples or friends out to explore the city: upholstered headboard, Smart TV and breakfast buffet included.",
        },
      },
      {
        id: "doble-confort",
        capacity: 2,
        beds: BEDS.queen,
        view: "street",
        climate: "ac",
        extras: [],
        description: {
          es: "Cama Queen, aire acondicionado y vista a la calle: la opción para quienes quieren un plus de comodidad.",
          en: "Queen bed, air conditioning and a street view: for those who want a little extra comfort.",
        },
      },
      {
        id: "twin",
        capacity: 2,
        beds: BEDS.twin,
        view: "interior",
        climate: "fan",
        extras: [],
        description: {
          es: "Dos camas separadas: ideal para viajar con un amigo, un familiar o un compañero de trabajo.",
          en: "Two separate beds: ideal for travelling with a friend, a relative or a colleague.",
        },
      },
      {
        id: "cuadruple-standard",
        capacity: 4,
        beds: BEDS.bunk,
        view: "interior",
        climate: "fan",
        extras: [],
        description: {
          es: "Para la familia completa: espacio para cuatro, con camas de plaza y media y un camarote que encanta a los chicos.",
          en: "For the whole family: room for four, with single beds and a bunk bed kids love.",
        },
      },
      {
        id: "quintuple-standard",
        capacity: 5,
        beds: BEDS.bunk,
        view: "interior",
        climate: "fan",
        extras: [],
        description: {
          es: "Hasta cinco personas en una misma habitación: la más amplia de Plaza, para viajes en familia o en grupo.",
          en: "Up to five people in one room: Plaza's largest, for family or group trips.",
        },
      },
    ]),
    services: services(
      "breakfast", "wifi", "reception", "parking", "luggage", "laundry", "roomService",
      "elevator", "dining", "cleaning", "invoice", "payment", "accessible", "camera", "pets",
    ),
    policies: policies(true),
    areas: areas(P),
  },

  "sede-san-jose": {
    slug: "sede-san-jose",
    name: "Zentra San José",
    propertyCode: "NXhCN9",
    address: "Calle San José 554, Chiclayo",
    mapQuery: "Calle San José 554, Chiclayo, Perú",
    metaDescription: {
      es: "Zentra San José: hotel corporativo con coworking y sala de reuniones en el centro de Chiclayo. Suite con jacuzzi, desayuno buffet y factura electrónica.",
      en: "Zentra San José: corporate hotel with coworking and a meeting room in central Chiclayo. Jacuzzi suite, breakfast buffet and electronic invoices.",
    },
    heroSlides: [
      {
        id: "sanjose-suite",
        image: "/images/sanjose/landing/banners/suite-jacuzzi.webp",
        imageMobile: "/images/sanjose/landing/banners/mobile/suite-jacuzzi.webp",
        alt: {
          es: "Suite de Zentra San José con cama King y tina jacuzzi.",
          en: "Zentra San José suite with a King bed and a jacuzzi tub.",
        },
        title: { es: "Suite con jacuzzi", en: "Jacuzzi suite" },
        titleEmphasis: { es: "y vista a la calle.", en: "with a street view." },
        subtitle: {
          es: "Cama King y aire acondicionado para cerrar el día como se merece.",
          en: "A King bed and air conditioning to end the day the way you deserve.",
        },
      },
      {
        id: "sanjose-confort",
        image: "/images/sanjose/landing/banners/doble-confort.webp",
        imageMobile: "/images/sanjose/landing/banners/mobile/doble-confort.webp",
        alt: {
          es: "Habitación doble confort de Zentra San José con cama Queen junto al ventanal.",
          en: "Comfort double room at Zentra San José with a Queen bed by the large window.",
        },
        title: { es: "Confort para tu", en: "Comfort for your" },
        titleEmphasis: { es: "viaje de negocios.", en: "business trip." },
        subtitle: {
          es: "Cama Queen, escritorio y un ventanal lleno de luz natural.",
          en: "Queen bed, desk and a large window full of natural light.",
        },
      },
      {
        id: "sanjose-twin",
        image: "/images/sanjose/landing/banners/twin.webp",
        // Sin `imageMobile`: la adaptación vertical muestra un cuadro que no está en la
        // habitación. Falta la imagen corregida.
        alt: {
          es: "Habitación twin de Zentra San José con dos camas y mesa de noche.",
          en: "Twin room at Zentra San José with two beds and a bedside table.",
        },
        title: { es: "Viaja con tu equipo:", en: "Travel with your team:" },
        titleEmphasis: { es: "habitaciones Twin.", en: "Twin rooms." },
        subtitle: {
          es: "Dos camas de plaza y media, cada uno con su espacio.",
          en: "Two single beds, so everyone has their own space.",
        },
      },
      {
        id: "sanjose-desayuno",
        image: "/images/sanjose/landing/banners/desayuno.webp",
        imageMobile: "/images/sanjose/landing/banners/mobile/desayuno.webp",
        alt: {
          es: "Huésped desayunando en el comedor de Zentra San José.",
          en: "Guest having breakfast in the Zentra San José dining room.",
        },
        title: { es: "Desayuno buffet", en: "Breakfast buffet" },
        titleEmphasis: { es: "incluido.", en: "included." },
        subtitle: {
          es: "A pocas cuadras de la Catedral y del centro financiero.",
          en: "A few blocks from the Cathedral and the financial district.",
        },
      },
    ],
    mosaic: [
      { photo: pickPhoto(S.suite, "suite-1461"), label: ROOM_NAMES.suite, roomTypeId: "suite" },
      { photo: pickPhoto(S["doble-confort"], "doble-confort-1610"), label: ROOM_NAMES["doble-confort"], roomTypeId: "doble-confort" },
      { photo: pickPhoto(S.twin, "twin-1509"), label: ROOM_NAMES.twin, roomTypeId: "twin" },
      { photo: pickPhoto(S["triple-standard"], "triple-standard-1594"), label: ROOM_NAMES["triple-standard"], roomTypeId: "triple-standard" },
      { photo: pickPhoto(S.comedor, "comedor-1431"), label: { es: "Comedor", en: "Dining room" }, areaId: "comedor" },
    ],
    description: [
      {
        es: "Zentra San José es la sede corporativa de la red, en la calle San José, a pocas cuadras de la Catedral y de la Av. Balta. Aquí está nuestro coworking con sala de reuniones: duermes, desayunas y trabajas en el mismo edificio.",
        en: "Zentra San José is the network's corporate location, on San José Street, a few blocks from the Cathedral and Av. Balta. It is home to our coworking space and meeting room: you sleep, have breakfast and work in the same building.",
      },
      {
        es: "Las habitaciones son amplias, con muebles de madera, escritorio y Smart TV. Las Twin son ideales para equipos que viajan juntos, y la Suite con jacuzzi suma cama King, aire acondicionado y vista a la calle.",
        en: "Rooms are spacious, with wooden furniture, a desk and a Smart TV. The Twin rooms suit teams travelling together, and the Jacuzzi Suite adds a King bed, air conditioning and a street view.",
      },
      {
        es: "Desayuno buffet incluido, recepción 24 horas, ascensor, estacionamiento a una cuadra como máximo y factura electrónica para tu empresa.",
        en: "Breakfast buffet included, a 24-hour front desk, elevator, parking within one block and electronic invoices for your company.",
      },
    ],
    activities: [
      {
        icon: "cathedral",
        title: { es: "Parque Principal y Catedral", en: "Main Square and Cathedral" },
        description: {
          es: "El corazón del centro histórico, con la Catedral de Santa María.",
          en: "The heart of the historic centre, with the Santa María Cathedral.",
        },
        distance: { es: "3 min a pie", en: "3 min walk" },
        onMap: true,
      },
      {
        icon: "business",
        title: { es: "Av. Balta, bancos y oficinas", en: "Av. Balta, banks and offices" },
        description: {
          es: "Bancos, notarías y oficinas en el eje comercial y financiero de la ciudad.",
          en: "Banks, notaries and offices along the city's business and financial hub.",
        },
        distance: { es: "4 min a pie", en: "4 min walk" },
        onMap: true,
      },
      {
        icon: "market",
        title: { es: "Mercado Modelo", en: "Mercado Modelo" },
        description: {
          es: "Frutas, dulces norteños y artesanía para llevar de regalo.",
          en: "Fruit, northern sweets and crafts to take home as gifts.",
        },
        distance: { es: "8 min a pie", en: "8 min walk" },
        onMap: true,
      },
      {
        icon: "food",
        title: { es: "Restaurantes para reuniones de trabajo", en: "Restaurants for business meals" },
        description: {
          es: "Cocina norteña y cafés tranquilos para un almuerzo o una reunión con clientes.",
          en: "Northern cuisine and quiet cafés for a lunch or a client meeting.",
        },
        distance: { es: "A pocas cuadras", en: "A few blocks away" },
        onMap: true,
      },
      {
        icon: "park",
        title: { es: "Paseo de las Musas", en: "Paseo de las Musas" },
        description: {
          es: "Un paseo con esculturas y jardines para despejarse al final del día.",
          en: "A promenade with sculptures and gardens to clear your head after work.",
        },
        distance: { es: "15 min a pie", en: "15 min walk" },
      },
      {
        icon: "museum",
        title: { es: "Museo Tumbas Reales de Sipán", en: "Royal Tombs of Sipán Museum" },
        description: {
          es: "El tesoro del Señor de Sipán, en la ciudad de Lambayeque.",
          en: "The treasure of the Lord of Sipán, in the city of Lambayeque.",
        },
        distance: { es: "25 min en auto", en: "25 min by car" },
      },
    ],
    roomTypes: rooms(S, [
      {
        id: "doble-standard",
        capacity: 2,
        view: "interior",
        climate: "fan-some-ac",
        extras: [],
        description: {
          es: "Habitación amplia con muebles de madera, escritorio y Smart TV. Tiene ventilador; algunas cuentan con aire acondicionado (consulta disponibilidad).",
          en: "A spacious room with wooden furniture, a desk and a Smart TV. It has a fan; some have air conditioning (ask about availability).",
        },
      },
      {
        id: "doble-confort",
        capacity: 2,
        beds: BEDS.queen,
        view: "street",
        climate: "ac",
        extras: [],
        description: {
          es: "Cama Queen, aire acondicionado y un ventanal con vista a la calle: confort para el viaje de negocios.",
          en: "Queen bed, air conditioning and a large window onto the street: comfort for the business trip.",
        },
      },
      {
        id: "triple-standard",
        capacity: 3,
        view: "interior",
        climate: "fan",
        extras: [],
        description: {
          es: "Espacio para tres personas, ideal para equipos que viajan juntos.",
          en: "Room for three, ideal for teams travelling together.",
        },
      },
      {
        id: "suite",
        capacity: 2,
        beds: BEDS.king,
        view: "street",
        climate: "ac",
        extras: ["jacuzzi"],
        description: {
          es: "Cama King, tina jacuzzi, aire acondicionado y vista a la calle: la suite para cerrar el día como se merece.",
          en: "King bed, jacuzzi tub, air conditioning and a street view: the suite to end the day the way you deserve.",
        },
      },
      {
        id: "twin",
        capacity: 2,
        beds: BEDS.twin,
        view: "interior",
        climate: "fan",
        extras: [],
        description: {
          es: "Dos camas de plaza y media para viajar con tu compañero de trabajo, cada uno con su espacio.",
          en: "Two single beds for travelling with a colleague, each with their own space.",
        },
      },
    ]),
    services: services(
      "breakfast", "wifi", "reception", "parking", "luggage", "laundry", "roomService",
      "elevator", "cowork", "dining", "cleaning", "invoice", "payment", "accessible", "camera",
    ),
    policies: policies(false),
    areas: areas(S),
  },
};

export const venuePageSlugs = Object.keys(venuePages) as VenueSlug[];
