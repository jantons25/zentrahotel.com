// Configuración global del sitio: identidad, contacto, navegación, redes sociales e idiomas.
import type { NavItem, NavNode } from "@/types";

export const siteConfig = {
  name: "Zentra Hotel & Cowork",
  residenceName: "Zentra Residence",
  tagline: "Hotel moderno y cómodo en el centro de Chiclayo",
  description:
    "Zentra Hotel: hotel moderno y cómodo en el centro de Chiclayo. Reserva directo en web y ahorra en tu próximo viaje.",
  url: "https://zentrahotel.com",
  bookingUrl: "https://hotels.cloudbeds.com/es/reservation/h4UU3o?currency=pen",
  // Etiqueta de Google (gtag.js) de la cuenta de Google Ads.
  googleAdsId: "AW-18541058298",
  // Motor de reservas embebido (web components de Cloudbeds Immersive Experience 2.0).
  // `orgSubdomain` es el subdominio de la Organización de Cloudbeds — el texto que
  // antecede a `.cloudbeds.com` en la URL del Group Booking Engine. NO es el dominio
  // del sitio ni el código de propiedad de `hotels.cloudbeds.com/reservation/XXXX`.
  cloudbeds: {
    // Cargador oficial (guía "Immersive Experience 2.0", act. 02-nov-2026). Reemplaza
    // al uso directo de `cb-immersive-experience.js`, que la guía marca como obsoleto:
    // lee `data-entry`, baja el manifiesto `remote-entries.json` y carga ese mismo
    // bundle con su propio `integrity` y respaldo entre CDNs. El hash es el que publica
    // Cloudbeds para `loader.js` (verificado el 01-dic-2026); si Cloudbeds lo cambia,
    // el navegador bloquea el script y hay que copiar el nuevo de la guía.
    loader: {
      src: "https://static1.cloudbeds.com/booking-engine/latest/loader.js",
      integrity:
        "sha384-hd98w88pqnDT+lRLwyII/mRmbacols+VWYZF3HKdxnIlTYO+cF38GA1/I/+V8U4a",
    },
    // Organización de Cloudbeds con las tres sedes (zentrahotels.cloudbeds.com/manage),
    // con Premium Embeds y zentrahotel.com en "Dominios permitidos". Cloudbeds solo
    // entrega la lista de sedes a dominios permitidos: en localhost o en previews el
    // componente no carga y `CloudbedsSearchBar` pasa sola a la barra propia. Con la
    // variable vacía se fuerza siempre la barra propia.
    orgSubdomain: process.env.NEXT_PUBLIC_CLOUDBEDS_SUBDOMAIN ?? "zentrahotels",
    currency: "pen",
    // Orden y nombre visible de las sedes dentro del selector de propiedades.
    // `code` es el identificador de hotels.cloudbeds.com/es/reservation/<code>;
    // `path`, la página de la sede (allí el buscador del header queda fijo en ella).
    properties: [
      { code: "h4UU3o", name: "Zentra Balta", path: "/sede-balta" },
      { code: "6lEIN9", name: "Zentra Plaza", path: "/sede-plaza" },
      { code: "NXhCN9", name: "Zentra San José", path: "/sede-san-jose" },
    ],
  },
  contact: {
    phoneDisplay: "+51 924 048 177",
    whatsappNumber: "51924048177",
    advisorWhatsappNumber: "51921597372",
    // Línea del plan Residence (la misma que figura en el anuncio impreso).
    residencePhoneDisplay: "+51 962 354 971",
    residenceWhatsappNumber: "51962354971",
    email: "zentra.hotel@gmail.com",
    addressBalta: "Calle Leoncio Prado 919",
    addressPlaza: "Calle Elias Aguire 520",
    addressSanJose: "Calle San José 554",
    mapEmbedUrl:
      // "https://www.google.com/maps?q=Calle+Leoncio+Prado+919+Chiclayo&output=embed",
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.984433493944!2d-79.84288212468385!3d-6.7717481932251244!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x904cef28056df287%3A0xc9cd1b5c22229246!2sEl%C3%ADas%20Aguirre%20520%2C%20Chiclayo%2014001!5e0!3m2!1ses!2spe!4v1784323830485!5m2!1ses!2spe",
    mapShareUrl: "https://maps.app.goo.gl/H5tjHo3GTp1SbkYr7",
  },
  social: {
    facebook: "https://www.facebook.com/zentrahotel",
    instagram: "https://www.instagram.com/hotelzentra/",
    tiktok: "https://www.tiktok.com/@zentrahotel",
  },
  languages: [
    { code: "es", label: "Español", available: true },
    { code: "en", label: "English", available: false },
    { code: "pt", label: "Português", available: false },
  ],
} as const;

// Árbol de navegación del menú desplegable a pantalla completa.
// Cada `key` resuelve a `messages/{locale}.json` bajo el namespace `nav`.
// Los nodos con `hidden: true` siguen existiendo (rutas y sitemap) pero no se
// pintan en el menú; basta con quitar la bandera para recuperarlos.
export const mainNavTree: NavNode[] = [
  { key: "inicio", href: "/" },
  {
    key: "sedes",
    // Cada sede tiene página propia y se abre en una pestaña nueva.
    children: [
      { key: "sedeBalta", href: "/sede-balta", newTab: true },
      { key: "sedePlaza", href: "/sede-plaza", newTab: true },
      { key: "sedeSanJose", href: "/sede-san-jose", newTab: true },
    ],
  },
  { key: "promociones", href: "/promociones" },
  { key: "empresa", href: "/empresa" },
  // Etiqueta "Ruta del papa": única entrada del menú con la tipografía en verde.
  { key: "blog", href: "/blog", highlight: true },
  { key: "galeria", href: "/galeria" },
  { key: "nosotros", href: "/nosotros", hidden: true },
  { key: "habitaciones", href: "/habitaciones", hidden: true },
];

// Solo los nodos visibles, ya listos para pintar en el menú.
export const visibleNavTree: NavNode[] = mainNavTree
  .filter((node) => !node.hidden)
  .map((node) => ({
    ...node,
    children: node.children?.filter((child) => !child.hidden),
  }));

// Aplana el árbol a rutas reales (ignora anclas y grupos sin href) para sitemap y footer.
function flattenRoutes(nodes: NavNode[]): NavItem[] {
  return nodes.flatMap((node) => [
    ...(node.href && !node.href.includes("#")
      ? [{ key: node.key, href: node.href }]
      : []),
    ...(node.children ? flattenRoutes(node.children) : []),
  ]);
}

export const mainNav: NavItem[] = flattenRoutes(mainNavTree);

// Enlaces del pie de página: solo lo que hoy está visible en el menú.
export const mainNavLeft: NavItem[] = flattenRoutes(visibleNavTree);
