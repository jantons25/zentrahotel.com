// Contenido estructurado de la landing Zentra Residence (/empresa): tarifa, lo incluido,
// habitación, Nexus, sedes, galería y opciones del formulario y del armador de paquetes.
import type { LucideIcon } from "lucide-react";
import {
  ArrowUpDown,
  Building2,
  CalendarRange,
  Clock,
  Coffee,
  CupSoda,
  Droplets,
  FileText,
  Laptop,
  LayoutGrid,
  Lamp,
  MonitorOff,
  Printer,
  ConciergeBell,
  ReceiptText,
  Shirt,
  Snowflake,
  Sparkles,
  Wifi,
} from "lucide-react";

import type { LocalizedString } from "@/lib/i18n-pick";

// Tarifa publicada "desde": Standard Doble, IGV incluido. Es la del plan "Residence 28+
// noches" de Cloudbeds; si cambia allí, hay que cambiarla aquí. En la web se habla de días.
export const residenceOffer = {
  dailyRate: "S/ 100",
  minDays: 28,
  defaultDays: 30,
} as const;

/** Duraciones de un toque en el armador de paquetes (la primera viene elegida). */
export const residenceDayPresets = [30, 60, 90, 180] as const;

/** Meses de llegada: el plan es para estadías durante 2027. */
export function residenceArrivalMonths(locale: string) {
  const format = new Intl.DateTimeFormat(locale === "en" ? "en-US" : "es-PE", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  return Array.from({ length: 12 }, (_, month) => ({
    value: `2027-${String(month + 1).padStart(2, "0")}`,
    label: format.format(new Date(Date.UTC(2027, month, 1))),
  }));
}

export const residencePeopleRanges: readonly LocalizedString[] = [
  { es: "1", en: "1" },
  { es: "2 a 5", en: "2 to 5" },
  { es: "6 a 10", en: "6 to 10" },
  { es: "Más de 10", en: "More than 10" },
];

export interface ResidenceAmenity {
  id: string;
  icon: LucideIcon;
  label: LocalizedString;
}

export const residenceAmenities: readonly ResidenceAmenity[] = [
  {
    id: "nevera",
    icon: CupSoda,
    label: { es: "Mini nevera", en: "Mini fridge" },
  },
  {
    id: "escritorio",
    icon: Lamp,
    label: { es: "Escritorio amplio", en: "Large desk" },
  },
  { id: "plancha", icon: Shirt, label: { es: "Plancha", en: "Iron" } },
  {
    id: "limpieza",
    icon: Sparkles,
    label: { es: "Limpieza y lavandería", en: "Cleaning and laundry" },
  },
  {
    id: "toallas",
    icon: Droplets,
    label: { es: "Cambio de toallas", en: "Fresh towels" },
  },
  {
    id: "cowork",
    icon: Laptop,
    label: { es: "Coworking en Nexus", en: "Nexus coworking" },
  },
  {
    id: "reuniones",
    icon: Building2,
    label: { es: "Sala de reuniones", en: "Meeting room" },
  },
  {
    id: "ascensor",
    icon: ArrowUpDown,
    label: { es: "Ascensor", en: "Elevator" },
  },
];

// El equipamiento sale del modelo Residence. Poner en `true` cuando todas las Standard
// Doble de las tres sedes lo tengan: así desaparece el aviso de confirmarlo antes.
export const residenceEquipmentConfirmed = false;

export interface CorporateFeature {
  icon: LucideIcon;
  label: LocalizedString;
  note?: LocalizedString;
}

export const corporateHeroKpis: readonly CorporateFeature[] = [
  {
    icon: Building2,
    label: { es: "3 sedes", en: "3 hotels" },
  },
  {
    icon: CalendarRange,
    label: { es: "A partir de 28 días", en: "From 28 days" },
  },
  {
    icon: Laptop,
    label: { es: "2 h diarias en Nexus", en: "2 h a day at Nexus" },
  },
];

export const residenceIncluded: readonly CorporateFeature[] = [
  {
    icon: Coffee,
    label: { es: "Desayuno buffet", en: "Breakfast buffet" },
  },
  {
    icon: Wifi,
    label: { es: "Wi-Fi de alta velocidad", en: "High-speed Wi-Fi" },
  },
  {
    icon: Clock,
    label: { es: "Recepción 24 h", en: "24-hour front desk" },
  },
  {
    icon: FileText,
    label: { es: "Factura", en: "Invoice" },
  },
  {
    icon: Sparkles,
    label: { es: "Limpieza y lavandería", en: "Cleaning and laundry" },
    note: { es: "Una vez por semana", en: "Once a week" },
  },
  {
    icon: Droplets,
    label: { es: "Cambio de toallas", en: "Fresh towels" },
    note: {
      es: "Cuerpo y manos, 2 veces por semana",
      en: "Bath and hand towels, twice a week",
    },
  },
  {
    icon: Laptop,
    label: { es: "Zona flex en Nexus Cowork", en: "Flex area at Nexus Cowork" },
    note: { es: "2 horas diarias", en: "2 hours a day" },
  },
  {
    icon: ArrowUpDown,
    label: {
      es: "Ascensor y acceso sin escalones",
      en: "Elevator and step-free access",
    },
    note: { es: "Plaza y San José", en: "Plaza and San José" },
  },
];

export interface ResidenceEquipment {
  icon: LucideIcon;
  title: LocalizedString;
  items: LocalizedString;
}

export const residenceEquipment: readonly ResidenceEquipment[] = [
  {
    icon: CupSoda,
    title: { es: "Cocina y bebidas", en: "Kitchen and drinks" },
    items: {
      es: "Mini nevera, hervidor eléctrico, tazas e infusiones.",
      en: "Mini fridge, electric kettle, mugs and teas.",
    },
  },
  {
    icon: Laptop,
    title: { es: "Trabajo", en: "Work" },
    items: {
      es: "Escritorio amplio, silla giratoria con apoyabrazos y luz natural.",
      en: "Large desk, swivel chair with armrests and natural light.",
    },
  },
  {
    icon: Shirt,
    title: { es: "Ropa y cuidado", en: "Clothes and care" },
    items: {
      es: "Clóset con colgadores, plancha, secadora de pelo, toallas y ropa extra.",
      en: "Closet with hangers, iron, hair dryer, towels and extra linen.",
    },
  },
  {
    icon: Lamp,
    title: { es: "Descanso y ambiente", en: "Rest and comfort" },
    items: {
      es: "Cojines, pie de cama, lámpara con luz cálida, cuadros y plantas.",
      en: "Cushions, bed runner, warm table lamp, artwork and plants.",
    },
  },
];

export const residenceNexusFeatures: readonly CorporateFeature[] = [
  {
    icon: Snowflake,
    label: { es: "Aire acondicionado", en: "Air conditioning" },
  },
  {
    icon: Wifi,
    label: { es: "Wi-Fi de alta velocidad", en: "High-speed Wi-Fi" },
  },
  {
    icon: Coffee,
    label: { es: "Café e infusiones gratis", en: "Free coffee and tea" },
  },
  {
    icon: Droplets,
    label: { es: "Agua helada y caliente", en: "Hot and cold water" },
  },
  {
    icon: ConciergeBell,
    label: { es: "Recepción", en: "Front desk" },
  },
  {
    icon: Printer,
    label: { es: "Impresiones", en: "Printing" },
    note: { es: "Con costo adicional", en: "Extra charge" },
  },
];

export interface ResidenceRender {
  src: string;
  alt: LocalizedString;
  /** Ocupa todo el ancho; sin marcar, va en pareja a media columna. */
  wide?: boolean;
  /** Encuadre (`object-position`) cuando la imagen se recorta. */
  position?: string;
}

export interface CorporateLocation {
  address: string;
  /** Código de la propiedad en Cloudbeds (`siteConfig.cloudbeds.properties`). */
  code: string;
  name: string;
  slug: string;
  description: LocalizedString;
  /** Renders de la habitación; el primero va grande. */
  renders: readonly ResidenceRender[];
}

export const corporateLocations: readonly CorporateLocation[] = [
  {
    code: "h4UU3o",
    name: "Zentra Balta",
    address: "Leoncio Prado 919",
    slug: "balta",
    description: {
      es: "Cerca de la zona comercial de Chiclayo, para quien pasa el día entre reuniones y visitas.",
      en: "Near Chiclayo's shopping district, for days spent between meetings and visits.",
    },
    renders: [
      {
        src: "/images/residence/balta-3.webp",
        wide: true,
        alt: {
          es: "Habitación de Zentra Balta con escritorio, televisor, clóset y mini nevera.",
          en: "Zentra Balta room with desk, TV, closet and mini fridge.",
        },
        position: "72% 50%",
      },
      {
        src: "/images/residence/balta-2.webp",
        alt: {
          es: "Cama doble junto a la ventana, con cabecera de madera iluminada.",
          en: "Double bed by the window with a lit wooden headboard.",
        },
        position: "50% 60%",
      },
      {
        src: "/images/residence/balta-1.webp",
        alt: {
          es: "Escritorio con lámpara y clóset con toallas, plancha y secadora.",
          en: "Desk with lamp and closet with towels, iron and hair dryer.",
        },
        position: "50% 45%",
      },
    ],
  },
  {
    code: "6lEIN9",
    name: "Zentra Plaza",
    address: "Elías Aguirre 520",
    slug: "plaza",
    description: {
      es: "A pocos pasos de la Catedral y el parque principal, con todo el centro a pie.",
      en: "Steps from the Cathedral and main square, with downtown within walking distance.",
    },
    renders: [
      {
        src: "/images/residence/plaza-3.webp",
        wide: true,
        alt: {
          es: "Habitación de Zentra Plaza con pared salvia, cama doble y televisor sobre listones de madera.",
          en: "Zentra Plaza room with a sage wall, double bed and TV mounted on wooden slats.",
        },
        position: "75% 50%",
      },
      {
        src: "/images/residence/plaza-1.webp",
        alt: {
          es: "Escritorio con silla giratoria, mini nevera, hervidor y clóset abierto.",
          en: "Desk with swivel chair, mini fridge, kettle and open closet.",
        },
        position: "60% 45%",
      },
      {
        src: "/images/residence/plaza-2.webp",
        alt: {
          es: "Cama doble con cojines terracota y luces de lectura.",
          en: "Double bed with terracotta cushions and reading lights.",
        },
      },
    ],
  },
  {
    code: "NXhCN9",
    name: "Zentra San José",
    address: "San José 554",
    slug: "san-jose",
    description: {
      es: "Ambiente ejecutivo en pleno centro, cómodo para proyectos que duran varias semanas.",
      en: "An executive setting downtown, comfortable for projects lasting several weeks.",
    },
    renders: [
      {
        src: "/images/residence/sanjose-3.webp",
        wide: true,
        alt: {
          es: "Habitación de Zentra San José con cama doble, clóset de madera y ventana amplia.",
          en: "Zentra San José room with double bed, wooden closet and large window.",
        },
        position: "72% 50%",
      },
      {
        src: "/images/residence/sanjose-1.webp",
        wide: true,
        alt: {
          es: "Escritorio, silla giratoria, mini nevera y televisor sobre listones de madera.",
          en: "Desk, swivel chair, mini fridge and TV mounted on wooden slats.",
        },
        position: "75% 50%",
      },
      {
        src: "/images/residence/sanjose-2.webp",
        wide: true,
        alt: {
          es: "Cama doble con cabecera de madera y cuadros botánicos.",
          en: "Double bed with wooden headboard and botanical prints.",
        },
      },
    ],
  },
];

export interface CorporateProblem {
  icon: LucideIcon;
  title: LocalizedString;
  description: LocalizedString;
}

export const corporateProblems: readonly CorporateProblem[] = [
  {
    icon: LayoutGrid,
    title: { es: "Un proveedor para cada cosa", en: "A vendor for everything" },
    description: {
      es: "Hospedaje, desayuno, lavandería y oficina por separado son cuatro coordinaciones. Residence las junta en una sola estadía.",
      en: "Lodging, breakfast, laundry and office bought separately mean four things to coordinate. Residence puts them in one stay.",
    },
  },
  {
    icon: ReceiptText,
    title: {
      es: "Gastos difíciles de prever",
      en: "Costs that are hard to predict",
    },
    description: {
      es: "Con una tarifa por día con IGV incluido, sabes desde el inicio cuánto cuesta tu estadía.",
      en: "With one daily rate, tax included, you know from the start what your stay costs.",
    },
  },
  {
    icon: MonitorOff,
    title: { es: "Sin un lugar para trabajar", en: "Nowhere to work" },
    description: {
      es: "Además de la habitación, tienes 2 horas diarias en la zona flex de Nexus Cowork.",
      en: "On top of the room, you get 2 hours a day in the Nexus Cowork flex area.",
    },
  },
];

export interface CorporateClient {
  name: string;
  /** Sin logo, la cinta muestra el nombre. */
  logo?: string;
}

export const corporateClients: CorporateClient[] = [
  { name: "Enazul", logo: "/images/empresas/Enazul.png" },
  { name: "Nexus Capital", logo: "/images/empresas/Nexus capital.png" },
  { name: "Perú Verde Citrus", logo: "/images/empresas/Perú verde.png" },
  { name: "Acuña Inmobiliaria", logo: "/images/empresas/acuña.png" },
  {
    name: "BBVA Comercializadora Corporativa",
    logo: "/images/empresas/bbva.png",
  },
  { name: "Innovate", logo: "/images/empresas/innovate.png" },
  { name: "Prime Fruits Perú", logo: "/images/empresas/prime fruits.png" },
  { name: "Grupo Quiola", logo: "/images/empresas/quiola.png" },
  { name: "CESEL" },
];

export interface CorporateGalleryItem {
  src: string;
  alt: LocalizedString;
  venue: string;
}

export const corporateGallery: readonly CorporateGalleryItem[] = [
  {
    src: "/images/balta/landing/comedor/comedor-0958.webp",
    alt: { es: "Barra del desayuno buffet.", en: "Breakfast buffet counter." },
    venue: "Zentra Balta",
  },
  {
    src: "/images/plaza/landing/comedor/desayuno-bandeja.webp",
    alt: {
      es: "Desayuno servido, visto desde arriba.",
      en: "Breakfast served, seen from above.",
    },
    venue: "Zentra Plaza",
  },
  {
    src: "/images/sanjose/landing/comedor/comedor-1213.webp",
    alt: {
      es: "Comedor con la barra del desayuno al fondo.",
      en: "Dining area with the breakfast counter behind.",
    },
    venue: "Zentra San José",
  },
  {
    src: "/images/balta/landing/comedor/comedor-1153.webp",
    alt: { es: "Huésped tomando desayuno.", en: "Guest having breakfast." },
    venue: "Zentra Balta",
  },
  {
    src: "/images/plaza/landing/comedor/comedor-5655.webp",
    alt: {
      es: "Comedor con mesas junto a las ventanas.",
      en: "Dining area with tables by the windows.",
    },
    venue: "Zentra Plaza",
  },
  {
    src: "/images/sanjose/landing/comedor/comedor-1356.webp",
    alt: {
      es: "Huésped sirviéndose del buffet.",
      en: "Guest serving themselves from the buffet.",
    },
    venue: "Zentra San José",
  },
  {
    src: "/images/balta/landing/comedor/comedor-0977.webp",
    alt: {
      es: "Desayuno con jugo, pan y huevos.",
      en: "Breakfast with juice, bread and eggs.",
    },
    venue: "Zentra Balta",
  },
  {
    src: "/images/sanjose/landing/comedor/comedor-1431.webp",
    alt: {
      es: "Huésped desayunando en el comedor.",
      en: "Guest having breakfast in the dining area.",
    },
    venue: "Zentra San José",
  },
];

/** Fotos de fondo del hero: habitaciones, desayuno y Nexus, intercalados. */
export const residenceHeroSlides: readonly {
  src: string;
  /** Versión vertical para celular. */
  srcMobile?: string;
  alt: LocalizedString;
  caption: LocalizedString;
  position?: string;
}[] = [
  {
    src: "/images/residence/plaza-3.webp",
    srcMobile: "/images/residence/plaza-1.webp",
    alt: {
      es: "Habitación con pared salvia, cama doble y televisor.",
      en: "Room with sage wall, double bed and TV.",
    },
    caption: {
      es: "Render referencial, Zentra Plaza",
      en: "Reference render, Zentra Plaza",
    },
    position: "72% 50%",
  },
  {
    src: "/images/balta/landing/comedor/comedor-0977.webp",
    srcMobile: "/images/balta/landing/comedor/comedor-0958.webp",
    alt: {
      es: "Desayuno buffet de Zentra Balta.",
      en: "Breakfast buffet at Zentra Balta.",
    },
    caption: {
      es: "Desayuno buffet, Zentra Balta",
      en: "Breakfast buffet, Zentra Balta",
    },
  },
  {
    src: "/images/nexus/sala-flex.webp",
    alt: {
      es: "Dos personas trabajan en la zona flex de Nexus Cowork.",
      en: "Two people working in the Nexus Cowork flex area.",
    },
    caption: { es: "Zona flex, Nexus Cowork", en: "Flex area, Nexus Cowork" },
    position: "45% 50%",
  },
  {
    src: "/images/residence/balta-3.webp",
    srcMobile: "/images/residence/balta-1.webp",
    alt: {
      es: "Habitación con escritorio, televisor y clóset.",
      en: "Room with desk, TV and closet.",
    },
    caption: {
      es: "Render referencial, Zentra Balta",
      en: "Reference render, Zentra Balta",
    },
  },
  {
    src: "/images/sanjose/landing/comedor/comedor-1431.webp",
    srcMobile: "/images/sanjose/landing/comedor/comedor-1213.webp",
    alt: {
      es: "Desayuno en el comedor de Zentra San José.",
      en: "Breakfast in the Zentra San Jos\u00e9 dining area.",
    },
    caption: {
      es: "Desayuno buffet, Zentra San José",
      en: "Breakfast buffet, Zentra San Jos\u00e9",
    },
  },
  {
    src: "/images/residence/sanjose-3.webp",
    alt: {
      es: "Habitación con cama doble, clóset de madera y ventana amplia.",
      en: "Room with double bed, wooden closet and large window.",
    },
    caption: {
      es: "Render referencial, Zentra San José",
      en: "Reference render, Zentra San Jos\u00e9",
    },
    position: "72% 50%",
  },
  {
    src: "/images/nexus/sala-b.webp",
    alt: {
      es: "Equipo reunido en una sala de Nexus Cowork.",
      en: "Team in a Nexus Cowork meeting room.",
    },
    caption: {
      es: "Sala de reuniones, Nexus Cowork",
      en: "Meeting room, Nexus Cowork",
    },
    position: "60% 50%",
  },
];
