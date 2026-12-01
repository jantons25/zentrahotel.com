// Catálogo de fotos de las tres sedes, ya optimizadas en WebP.
//
// Viven en `public/images/<sede>/landing/<categoria>/`. Los originales (sin optimizar)
// están fuera de `public/`, en `/fotos-originales` (ignorada en git). El número del
// archivo es el del original (`IMG_0526.jpg` → `suite-0526.webp`).
//
// El texto alternativo se arma como "<Categoría> de <Sede>: <detalle>." y el detalle
// describe lo que se ve en cada foto.
import type { VenuePhoto } from "@/features/venues/types";
import type { LocalizedString } from "@/lib/i18n-pick";

type Orientation = VenuePhoto["orientation"];
type Row = [file: string, orientation: "H" | "V", es: string, en: string];

const CATEGORY_NAMES: Record<string, LocalizedString> = {
  "individual-standard": {
    es: "Habitación individual estándar",
    en: "Standard single room",
  },
  "doble-standard": {
    es: "Habitación doble estándar",
    en: "Standard double room",
  },
  "doble-confort": {
    es: "Habitación doble confort",
    en: "Comfort double room",
  },
  twin: { es: "Habitación twin", en: "Twin room" },
  "triple-standard": {
    es: "Habitación triple estándar",
    en: "Standard triple room",
  },
  "cuadruple-standard": {
    es: "Habitación cuádruple estándar",
    en: "Standard quadruple room",
  },
  "quintuple-standard": {
    es: "Habitación quíntuple estándar",
    en: "Standard quintuple room",
  },
  suite: { es: "Suite con jacuzzi", en: "Jacuzzi suite" },
  comedor: { es: "Comedor", en: "Dining room" },
  recepcion: { es: "Recepción", en: "Front desk" },
  bano: { es: "Baño", en: "Bathroom" },
};

// Si el archivo trae carpeta ("doble-standard/doble-standard-2989"), la foto sale de la
// carpeta de esa otra categoría (habitación sin sesión propia que comparte decoración),
// pero el texto alternativo nombra a la categoría propia.
function build(
  folder: "balta" | "plaza" | "sanjose",
  venueName: string,
  table: Record<string, Row[]>,
) {
  const out: Record<string, VenuePhoto[]> = {};
  for (const [category, rows] of Object.entries(table)) {
    const name = CATEGORY_NAMES[category];
    out[category] = rows.map(([file, orientation, es, en]) => ({
      src: `/images/${folder}/landing/${file.includes("/") ? file : `${category}/${file}`}.webp`,
      orientation: (orientation === "H" ? "landscape" : "portrait") as Orientation,
      alt: {
        es: `${name.es} de ${venueName}: ${es}.`,
        en: `${name.en} at ${venueName}: ${en}.`,
      },
    }));
  }
  return out;
}

export const baltaPhotos = build("balta", "Zentra Balta", {
  "individual-standard": [
    ["individual-standard-0465", "H", "cama, escritorio y Smart TV", "bed, desk and Smart TV"],
    ["individual-standard-0476", "V", "escritorio, frigobar y Smart TV", "desk, minibar and Smart TV"],
    ["individual-standard-0448", "V", "espejo de cuerpo entero junto a la cama", "full-length mirror next to the bed"],
    ["individual-standard-0481", "H", "cama junto a la ventana", "bed by the window"],
  ],
  "doble-standard": [
    ["doble-standard-0605", "H", "cama matrimonial con cabecera de madera y pared verde", "double bed with a wooden headboard and a green wall"],
    ["doble-standard-0601", "V", "cama con toallas dobladas", "bed with folded towels"],
    ["doble-standard-0594", "V", "cama, Smart TV y escritorio", "bed, Smart TV and desk"],
    ["doble-standard-0586", "H", "cama matrimonial y lámpara de lectura", "double bed and reading lamp"],
    ["doble-standard-0592", "H", "cama junto a la ventana", "bed by the window"],
    ["doble-standard-0606", "H", "vista general de la habitación", "room overview"],
  ],
  "triple-standard": [
    ["triple-standard-0416", "H", "camas y pared verde", "beds and a green wall"],
    ["triple-standard-0413", "V", "camas junto a la ventana", "beds by the window"],
    ["triple-standard-0431", "H", "camas, espejo y escritorio", "beds, mirror and desk"],
    ["triple-standard-0433", "V", "camas y Smart TV", "beds and Smart TV"],
  ],
  suite: [
    ["suite-0526", "H", "cama King y tina jacuzzi al fondo", "King bed with the jacuzzi tub behind"],
    ["suite-0559", "V", "tina jacuzzi", "jacuzzi tub"],
    ["suite-0528", "H", "cama King y zona del jacuzzi", "King bed and jacuzzi area"],
    ["suite-0562", "H", "cama King junto a la ventana", "King bed by the window"],
    ["suite-0576", "V", "tina jacuzzi y ducha", "jacuzzi tub and shower"],
  ],
  comedor: [
    ["comedor-0489", "H", "mesas y barra del desayuno", "tables and breakfast counter"],
    ["comedor-0958", "V", "desayuno buffet servido", "breakfast buffet"],
    ["comedor-0977", "H", "desayuno servido en la mesa", "breakfast served at the table"],
    ["comedor-1103", "V", "huésped sirviéndose el desayuno", "guest serving breakfast"],
    ["comedor-1153", "V", "huésped desayunando", "guest having breakfast"],
    ["comedor-0485", "H", "comedor con ventanales", "dining room with large windows"],
    ["comedor-0487", "V", "barra del desayuno", "breakfast counter"],
    ["comedor-0493", "H", "comedor y recepción", "dining room and front desk"],
  ],
  recepcion: [
    ["recepcion-0509", "V", "mostrador de recepción", "front desk counter"],
  ],
  bano: [["bano-0441", "V", "baño privado con ducha", "private bathroom with shower"]],
});

export const plazaPhotos = build("plaza", "Zentra Plaza", {
  // Sin sesión propia todavía: usa las fotos de la doble estándar (misma decoración y
  // cama de dos plazas) en otro orden, para que su portada en "Tu lugar de descanso" y
  // su sección de la galería no repitan las de la doble.
  "individual-standard": [
    ["doble-standard/doble-standard-2989", "H", "cama y cuadro de hojas", "bed and a leaf print"],
    ["doble-standard/doble-standard-2997", "V", "cama y mesa junto a la ventana", "bed and a table by the window"],
    ["doble-standard/doble-standard-2979", "V", "cama con cabecera tapizada", "bed with an upholstered headboard"],
    ["doble-standard/doble-standard-2983", "H", "cama de dos plazas y mesas de noche", "double bed and bedside tables"],
  ],
  "doble-standard": [
    ["doble-standard-2983", "H", "cama matrimonial y mesas de noche", "double bed and bedside tables"],
    ["doble-standard-2979", "V", "cama con cabecera tapizada", "bed with an upholstered headboard"],
    ["doble-standard-2989", "H", "cama y cuadro de hojas", "bed and a leaf print"],
    ["doble-standard-2997", "V", "cama y mesa junto a la ventana", "bed and a table by the window"],
  ],
  "doble-confort": [
    ["doble-confort-2947", "H", "cama Queen con cabecera capitonada", "Queen bed with a tufted headboard"],
    ["doble-confort-2945", "V", "cama Queen y mesas de noche", "Queen bed and bedside tables"],
    ["doble-confort-2940", "H", "cama Queen junto a la ventana", "Queen bed by the window"],
    ["doble-confort-2942", "V", "cama Queen y lámparas de lectura", "Queen bed and reading lamps"],
    ["doble-confort-2949", "H", "vista general de la habitación", "room overview"],
    ["doble-confort-2953", "H", "cama Queen y closet", "Queen bed and wardrobe"],
  ],
  twin: [
    ["twin-2916", "H", "dos camas con cabecera capitonada", "two beds with tufted headboards"],
    ["twin-2910", "H", "dos camas y closet", "two beds and wardrobe"],
    ["twin-2923", "H", "dos camas y ventana", "two beds and a window"],
    ["twin-2925", "H", "dos camas y puerta de ingreso", "two beds and the entrance door"],
  ],
  "cuadruple-standard": [
    ["cuadruple-standard-2797", "H", "camarote y camas de plaza y media", "bunk bed and single beds"],
    ["cuadruple-standard-2829", "V", "camas y mesa de noche", "beds and a bedside table"],
    ["cuadruple-standard-2815", "H", "vista general con camarote", "room overview with a bunk bed"],
    ["cuadruple-standard-2812", "V", "camarote y Smart TV", "bunk bed and Smart TV"],
    ["cuadruple-standard-2821", "H", "camas y camarote", "beds and bunk bed"],
    ["cuadruple-standard-2823", "H", "camas con cabecera capitonada", "beds with tufted headboards"],
    ["cuadruple-standard-2838", "V", "cama y repisas junto a la ventana", "bed and shelves by the window"],
  ],
  "quintuple-standard": [
    ["quintuple-standard-2859", "H", "camas y camarote", "beds and bunk bed"],
    ["quintuple-standard-2889", "V", "camarote y camas", "bunk bed and beds"],
    ["quintuple-standard-2868", "H", "camas, camarote y Smart TV", "beds, bunk bed and Smart TV"],
    ["quintuple-standard-2884", "H", "vista general de la habitación", "room overview"],
  ],
  comedor: [
    ["comedor-5655", "H", "mesas de madera y ventanales", "wooden tables and large windows"],
    ["desayuno-bandeja", "V", "desayuno servido en bandeja", "breakfast served on a tray"],
  ],
  bano: [
    ["bano-3013", "V", "ducha e inodoro", "shower and toilet"],
    ["bano-3019", "V", "lavamanos y espejo", "washbasin and mirror"],
  ],
});

export const sanJosePhotos = build("sanjose", "Zentra San José", {
  "doble-standard": [
    ["doble-standard-1647", "H", "cama matrimonial con cabecera de madera", "double bed with a wooden headboard"],
    ["doble-standard-1661", "H", "cama y mesa de noche", "bed and bedside table"],
  ],
  "doble-confort": [
    ["doble-confort-1610", "H", "cama Queen junto al ventanal", "Queen bed by the large window"],
    ["doble-confort-1604", "H", "cama Queen y closet de madera", "Queen bed and wooden wardrobe"],
    ["doble-confort-1618", "H", "cama Queen, escritorio y ventanal", "Queen bed, desk and large window"],
    ["doble-confort-1629", "H", "cama Queen y closet", "Queen bed and wardrobe"],
    ["doble-confort-1632", "H", "cama Queen y mesa de noche", "Queen bed and bedside table"],
  ],
  twin: [
    ["twin-1509", "H", "dos camas con mesa de noche", "two beds with a bedside table"],
    ["twin-1499", "V", "dos camas con cabecera de madera", "two beds with a wooden headboard"],
    ["twin-1490", "H", "dos camas y cabecera de madera", "two beds and a wooden headboard"],
    ["twin-1512", "H", "dos camas junto a la ventana", "two beds by the window"],
    ["twin-1536", "H", "dos camas y mesa de noche", "two beds and bedside table"],
    ["twin-1538", "H", "vista general de la habitación", "room overview"],
  ],
  "triple-standard": [
    ["triple-standard-1594", "H", "camas y tocador de madera", "beds and a wooden dresser"],
    ["triple-standard-1577", "H", "camas, tocador y espejo", "beds, dresser and mirror"],
    ["triple-standard-1565", "H", "camas y espejo", "beds and mirror"],
  ],
  suite: [
    ["suite-1461", "H", "cama King y tina jacuzzi", "King bed and jacuzzi tub"],
    ["suite-1472", "H", "tina jacuzzi y escritorio", "jacuzzi tub and desk"],
    ["suite-1447", "V", "cama King y mesa redonda", "King bed and round table"],
    ["suite-1442", "H", "cama King y mesa", "King bed and table"],
    ["suite-1457", "H", "cama King junto a la ventana", "King bed by the window"],
  ],
  comedor: [
    ["comedor-1431", "H", "huésped desayunando", "guest having breakfast"],
    ["comedor-1213", "V", "desayuno buffet servido", "breakfast buffet"],
    ["comedor-1356", "V", "desayuno servido en la mesa", "breakfast served at the table"],
  ],
  bano: [
    ["bano-1368", "H", "ducha con mampara y lavamanos", "glass shower and washbasin"],
    ["bano-1363", "V", "ducha con mampara", "glass shower"],
  ],
});
