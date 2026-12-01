// Tipos de las páginas de sede (/sede-balta, /sede-plaza, /sede-san-jose) y de su
// galería de espacios (/sede-<x>/espacios).
import type { HeroSlide } from "@/features/home/data/hero-slides";
import type { LocalizedString } from "@/lib/i18n-pick";

// Slug de la ruta pública de cada sede. Coincide con el nombre de la carpeta en app/.
export type VenueSlug = "sede-balta" | "sede-plaza" | "sede-san-jose";

// Claves de icono. Se resuelven a componentes de Lucide dentro de los componentes
// (los datos viajan como texto plano, serializable, del server al cliente).
export type VenueIconKey =
  | "wifi"
  | "ac"
  | "fan"
  | "tv"
  | "bath"
  | "desk"
  | "closet"
  | "towels"
  | "breakfast"
  | "fridge"
  | "key"
  | "jacuzzi"
  | "bed"
  | "users"
  | "street"
  | "window"
  | "reception"
  | "parking"
  | "luggage"
  | "laundry"
  | "room-service"
  | "elevator"
  | "cowork"
  | "dining"
  | "cleaning"
  | "invoice"
  | "payment"
  | "accessible"
  | "camera"
  | "pet"
  | "market"
  | "shopping"
  | "cathedral"
  | "food"
  | "park"
  | "museum"
  | "beach"
  | "landmark"
  | "business"
  | "clock"
  | "rules"
  | "card"
  | "document";

// Una foto de la sede. `orientation` decide cómo se acomoda en la galería
// (las horizontales van a todo el ancho o en pares; las verticales, en pares).
export interface VenuePhoto {
  src: string;
  alt: LocalizedString;
  orientation: "landscape" | "portrait";
}

// Tipos de habitación de la red. No todas las sedes tienen todos.
export type VenueRoomTypeId =
  | "individual-standard"
  | "doble-standard"
  | "doble-confort"
  | "twin"
  | "triple-standard"
  | "cuadruple-standard"
  | "quintuple-standard"
  | "suite";

// Ficha de un tipo de habitación: modal, tarjeta de "Tu lugar de descanso" y
// sección de la galería.
export interface VenueRoomType {
  id: VenueRoomTypeId;
  name: LocalizedString;
  description: LocalizedString;
  /** Personas como máximo. */
  capacity: number;
  /** Camas. Sin dato confirmado se omite (la ficha no inventa medidas). */
  beds?: LocalizedString;
  view: "interior" | "street";
  /** "fan-some-ac": ventilador; algunas con aire acondicionado (consultar). */
  climate: "fan" | "ac" | "fan-some-ac";
  /** Servicios propios del tipo, además de los comunes a todas las habitaciones. */
  extras: VenueIconKey[];
  /** Fotos del tipo, la primera es la de portada. Puede estar vacío. */
  photos: VenuePhoto[];
}

// Categoría de la galería que no es un tipo de habitación.
export interface VenueGalleryArea {
  id: "comedor" | "recepcion" | "bano";
  name: LocalizedString;
  /** Línea de servicios bajo el título de la sección. */
  features: LocalizedString;
  photos: VenuePhoto[];
}

// Actividad o punto de interés cercano. `onMap` marca las que se muestran como
// tarjetas en la sección de ubicación.
export interface VenueActivity {
  icon: VenueIconKey;
  title: LocalizedString;
  description: LocalizedString;
  /** Distancia o tiempo aproximado desde la sede. */
  distance: LocalizedString;
  onMap?: boolean;
}

export interface VenueService {
  icon: VenueIconKey;
  label: LocalizedString;
}

// Tarjeta de "Lo que debes saber": resumen visible + detalle en el modal.
export interface VenuePolicy {
  id: "horarios" | "reglas" | "pagos" | "documentos";
  icon: VenueIconKey;
  title: LocalizedString;
  summary: LocalizedString;
  /** Puntos del detalle que se ven en el modal. */
  details: LocalizedString[];
}

// Foto del mosaico de espacios. Una foto de habitación abre su ficha; una de un área
// (comedor, recepción, baño) lleva a esa sección de la galería.
export interface VenueMosaicItem {
  photo: VenuePhoto;
  label: LocalizedString;
  roomTypeId?: VenueRoomTypeId;
  areaId?: VenueGalleryArea["id"];
}

// Ficha completa de una página de sede.
export interface VenuePage {
  slug: VenueSlug;
  name: string;
  /** Código de propiedad del Booking Engine de Cloudbeds (6 caracteres). */
  propertyCode: string;
  address: string;
  /** Búsqueda del mapa embebido de Google Maps (solo esta sede). */
  mapQuery: string;
  metaDescription: LocalizedString;
  /** Banners del hero, con las fotos de esta sede. */
  heroSlides: HeroSlide[];
  /** Mosaico de espacios: 1 foto grande y 4 pequeñas, cada una abre su ficha. */
  mosaic: VenueMosaicItem[];
  /** Descripción del hotel por párrafos; desde el segundo se ve con "Mostrar más". */
  description: LocalizedString[];
  activities: VenueActivity[];
  roomTypes: VenueRoomType[];
  services: VenueService[];
  policies: VenuePolicy[];
  /** Categorías de la galería que no son habitaciones (comedor, recepción, baño). */
  areas: VenueGalleryArea[];
}
