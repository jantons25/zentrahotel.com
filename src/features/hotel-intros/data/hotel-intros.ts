// Secciones de presentación de cada hotel en la home, justo debajo del hero.
// El orden del arreglo es el orden en pantalla; las fotos alternan de lado
// (izquierda, derecha, izquierda) según la posición.
//
// Calificaciones tomadas de cada OTA el 26-nov-2026 (Tripadvisor de Balta, el
// 01-dic-2026). Al actualizarlas, copiar la nota, la etiqueta y el número de reseñas
// tal como los muestra la plataforma. Google queda pendiente en las tres sedes.
// Del "N.º 2 de 182" de Tripadvisor no se muestra nada: lo calcula "en relación al
// mejor precio", no es un ranking de calidad.
import type { HotelIntro } from "@/features/hotel-intros/types";

export const hotelIntros: HotelIntro[] = [
  {
    id: "balta",
    anchor: "hotel-balta",
    name: "Zentra Balta",
    propertyCode: "h4UU3o",
    eyebrow: {
      es: "Zentra Balta · Leoncio Prado 919",
      en: "Zentra Balta · Leoncio Prado 919",
    },
    title: {
      es: "Descanso moderno junto a la zona comercial.",
      en: "Modern rest next to the shopping district.",
    },
    description: {
      es: "Cerca de la zona comercial de Chiclayo, Zentra Balta reúne habitaciones modernas y luminosas, desde la doble estándar hasta la suite con jacuzzi. Desayuno incluido, Wi-Fi en todo el hotel y un equipo atento las 24 horas para que tu viaje de trabajo o de paseo sea sencillo y cómodo.",
      en: "Close to Chiclayo's shopping district, Zentra Balta offers modern, bright rooms, from the standard double to the suite with a jacuzzi. Breakfast included, Wi-Fi throughout the hotel and a team on hand 24 hours a day make your business or leisure trip simple and comfortable.",
    },
    photos: [
      [
        {
          src: "/images/balta/landing/doble-standard/doble-standard-0601.webp",
          alt: {
            es: "Cama matrimonial con cabecera de madera y pared verde en la habitación doble estándar de Zentra Balta.",
            en: "Double bed with a wooden headboard and a green wall in the standard double room at Zentra Balta.",
          },
          label: { es: "Doble Estándar", en: "Standard Double" },
        },
        {
          src: "/images/balta/landing/individual-standard/individual-standard-0476.webp",
          alt: {
            es: "Habitación individual estándar de Zentra Balta con cama, escritorio y Smart TV.",
            en: "Standard single room at Zentra Balta with a bed, a desk and a Smart TV.",
          },
          label: { es: "Individual Estándar", en: "Standard Single" },
        },
        {
          src: "/images/balta/landing/triple-standard/triple-standard-0413.webp",
          alt: {
            es: "Camas junto a la ventana en la habitación triple estándar de Zentra Balta.",
            en: "Beds by the window in the standard triple room at Zentra Balta.",
          },
          label: { es: "Triple Estándar", en: "Standard Triple" },
        },
      ],
      [
        {
          src: "/images/balta/landing/suite/suite-0559.webp",
          alt: {
            es: "Tina jacuzzi de la suite de Zentra Balta.",
            en: "Jacuzzi tub in the Zentra Balta suite.",
          },
          label: { es: "Suite con jacuzzi", en: "Jacuzzi Suite" },
        },
        {
          src: "/images/balta/landing/doble-standard/doble-standard-0594.webp",
          alt: {
            es: "Cama, Smart TV y escritorio en la habitación doble estándar de Zentra Balta.",
            en: "Bed, Smart TV and desk in the standard double room at Zentra Balta.",
          },
          label: { es: "Doble Estándar", en: "Standard Double" },
        },
        {
          src: "/images/balta/landing/comedor/comedor-0958.webp",
          alt: {
            es: "Desayuno buffet servido en el comedor de Zentra Balta.",
            en: "Breakfast buffet served in the Zentra Balta dining room.",
          },
          label: { es: "Desayuno buffet", en: "Breakfast buffet" },
        },
      ],
    ],
    ratings: [
      {
        ota: "booking",
        score: 8.1,
        scale: 10,
        label: { es: "Muy bien", en: "Very good" },
        reviews: 168,
      },
      {
        ota: "expedia",
        score: 7.2,
        scale: 10,
        label: { es: "Bueno", en: "Good" },
        reviews: 11,
      },
      { ota: "airbnb", score: 4.0, scale: 5, reviews: 4 },
      { ota: "tripadvisor", score: 4.8, scale: 5, reviews: 87 },
      // Ficha de Google Hoteles "Zentra Hotel" (captura del 01-dic-2026).
      { ota: "google", score: 4.1, scale: 5, reviews: 398 },
    ],
  },
  {
    id: "plaza",
    anchor: "hotel-plaza",
    name: "Zentra Plaza",
    propertyCode: "6lEIN9",
    eyebrow: {
      es: "Zentra Plaza · Elías Aguirre 520",
      en: "Zentra Plaza · Elías Aguirre 520",
    },
    title: {
      es: "Nuestro hotel de estreno, a pasos de la catedral.",
      en: "Our newest hotel, steps from the cathedral.",
    },
    description: {
      es: "Zentra Plaza es la sede más reciente de la red: habitaciones recién estrenadas, con cabeceras tapizadas, ropa de cama blanca y espacios pensados para descansar de verdad. Está a unas cuadras de la Plaza de Armas y de la catedral, con desayuno buffet incluido y habitaciones de hasta cinco personas para viajar en familia.",
      en: "Zentra Plaza is the newest hotel in our network: brand-new rooms with upholstered headboards, crisp white linen and spaces designed for real rest. It sits a few blocks from the Plaza de Armas and the cathedral, with a breakfast buffet included and rooms for up to five people, ideal for family trips.",
    },
    photos: [
      [
        {
          src: "/images/plaza/landing/doble-confort/doble-confort-2945.webp",
          alt: {
            es: "Cama Queen con cabecera capitonada en la habitación doble confort de Zentra Plaza.",
            en: "Queen bed with a tufted headboard in the comfort double room at Zentra Plaza.",
          },
          label: { es: "Doble Confort", en: "Comfort Double" },
        },
        {
          src: "/images/plaza/landing/doble-standard/doble-standard-2979.webp",
          alt: {
            es: "Habitación doble estándar de Zentra Plaza con cabecera tapizada y mesa de noche.",
            en: "Standard double room at Zentra Plaza with an upholstered headboard and a bedside table.",
          },
          label: { es: "Doble Estándar", en: "Standard Double" },
        },
        {
          src: "/images/plaza/landing/quintuple-standard/quintuple-standard-2889.webp",
          alt: {
            es: "Habitación quíntuple estándar de Zentra Plaza con camarote y camas de plaza y media.",
            en: "Standard quintuple room at Zentra Plaza with a bunk bed and single beds.",
          },
          label: { es: "Quíntuple Estándar", en: "Standard Quintuple" },
        },
      ],
      [
        {
          src: "/images/plaza/landing/cuadruple-standard/cuadruple-standard-2829.webp",
          alt: {
            es: "Habitación cuádruple estándar de Zentra Plaza con camas y camarote.",
            en: "Standard quadruple room at Zentra Plaza with beds and a bunk bed.",
          },
          label: { es: "Cuádruple Estándar", en: "Standard Quadruple" },
        },
        {
          src: "/images/plaza/landing/twin/twin-2916.webp",
          alt: {
            es: "Dos camas de plaza y media en la habitación twin de Zentra Plaza.",
            en: "Two single beds in the twin room at Zentra Plaza.",
          },
          label: { es: "Twin", en: "Twin" },
        },
        {
          src: "/images/plaza/landing/comedor/comedor-5655.webp",
          alt: {
            es: "Comedor de Zentra Plaza con mesas de madera y ventanales.",
            en: "Zentra Plaza dining room with wooden tables and large windows.",
          },
          label: { es: "Comedor", en: "Dining room" },
        },
      ],
    ],
    ratings: [
      {
        ota: "booking",
        score: 9.0,
        scale: 10,
        label: { es: "Fantástico", en: "Wonderful" },
        reviews: 14,
      },
      {
        ota: "expedia",
        score: 10,
        scale: 10,
        label: { es: "Excepcional", en: "Exceptional" },
        reviews: 2,
      },
      // Ficha de Google Hoteles "ZENTRA PLAZA" (captura del 01-dic-2026).
      { ota: "google", score: 4.8, scale: 5, reviews: 8 },
    ],
  },
  {
    id: "san-jose",
    anchor: "hotel-san-jose",
    name: "Zentra San José",
    propertyCode: "NXhCN9",
    eyebrow: {
      es: "Zentra San José · San José 554",
      en: "Zentra San José · San José 554",
    },
    title: {
      es: "Habitaciones amplias en el centro histórico.",
      en: "Spacious rooms in the historic centre.",
    },
    description: {
      es: "En la calle San José, a pocas cuadras de la catedral, Zentra San José ofrece habitaciones amplias y llenas de luz natural, con muebles de madera y espacio de sobra para descansar. Desayuno incluido, cowork y la tranquilidad de alojarte en el corazón de Chiclayo.",
      en: "On San José Street, a few blocks from the cathedral, Zentra San José offers spacious rooms full of natural light, with wooden furniture and plenty of room to unwind. Breakfast included, a cowork and the calm of staying in the heart of Chiclayo.",
    },
    photos: [
      [
        {
          src: "/images/sanjose/landing/suite/suite-1447.webp",
          alt: {
            es: "Suite de Zentra San José con cama King y mesa redonda.",
            en: "Zentra San José suite with a King bed and a round table.",
          },
          label: { es: "Suite", en: "Suite" },
        },
        {
          src: "/images/sanjose/landing/twin/twin-1499.webp",
          alt: {
            es: "Dos camas con cabecera de madera en la habitación twin de Zentra San José.",
            en: "Two beds with a wooden headboard in the twin room at Zentra San José.",
          },
          label: { es: "Twin", en: "Twin" },
        },
        {
          src: "/images/sanjose/landing/triple-standard/triple-standard-1577.webp",
          alt: {
            es: "Habitación triple estándar de Zentra San José con tocador de madera y espejo.",
            en: "Standard triple room at Zentra San José with a wooden dresser and a mirror.",
          },
          label: { es: "Triple Estándar", en: "Standard Triple" },
        },
      ],
      [
        {
          src: "/images/sanjose/landing/suite/suite-1472.webp",
          alt: {
            es: "Tina jacuzzi y escritorio en la suite de Zentra San José.",
            en: "Jacuzzi tub and desk in the Zentra San José suite.",
          },
          label: { es: "Suite con jacuzzi", en: "Jacuzzi Suite" },
        },
        {
          src: "/images/sanjose/landing/doble-confort/doble-confort-1610.webp",
          alt: {
            es: "Habitación doble confort de Zentra San José con cama Queen y ventanal.",
            en: "Comfort double room at Zentra San José with a Queen bed and a large window.",
          },
          label: { es: "Doble Confort", en: "Comfort Double" },
        },
        {
          src: "/images/sanjose/landing/comedor/comedor-1213.webp",
          alt: {
            es: "Desayuno buffet en el comedor de Zentra San José.",
            en: "Breakfast buffet in the Zentra San José dining room.",
          },
          label: { es: "Desayuno buffet", en: "Breakfast buffet" },
        },
      ],
    ],
    ratings: [
      {
        ota: "booking",
        score: 9.6,
        scale: 10,
        label: { es: "Excepcional", en: "Exceptional" },
        reviews: 5,
      },
      { ota: "expedia", score: 6.0, scale: 10, reviews: 4 },
      // Ficha de Google Hoteles "Zentra Hotel & Cowork San José" (captura del 01-dic-2026).
      { ota: "google", score: 5.0, scale: 5, reviews: 2 },
    ],
  },
];
