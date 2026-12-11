// Diapositivas del carrusel de fondo del hero. Las imágenes viven en
// `public/images/banners` y cada una lleva su propio titular y bajada.
import type { LocalizedString } from "@/lib/i18n-pick";

export interface HeroSlide {
  id: string;
  image: string;
  /** Versión vertical para celular. Sin ella se usa `image` en todos los anchos. */
  imageMobile?: string;
  alt: LocalizedString;
  /** Parte del titular en peso ligero. */
  title: LocalizedString;
  /** Remate en itálica y color primario, como en el resto del sitio. */
  titleEmphasis: LocalizedString;
  /** Si es `true`, el remate en itálica va antes que el título ligero. */
  emphasisFirst?: boolean;
  subtitle: LocalizedString;
}

export const heroSlides: HeroSlide[] = [
  {
    id: "promo-dominical",
    image: "/images/banners/hero-promo-dominical.jpg",
    imageMobile: "/images/banners/mobile/hero-promo-dominical.webp",
    alt: {
      es: "Pareja en bata conversando en una habitación de Zentra.",
      en: "Couple in bathrobes chatting in a Zentra room.",
    },
    titleEmphasis: { es: "30% de descuento", en: "30% off" },
    title: {
      es: "todos los domingos en todas las sedes.",
      en: "every Sunday at all our locations.",
    },
    emphasisFirst: true,
    subtitle: {
      es: "Disfruta descuentos exclusivos cada domingo en Plaza, San José y Balta reservando directamente con tu código ZentraDomingo, solo los domingos.",
      en: "Enjoy exclusive Sunday discounts at Plaza, San José and Balta when you book direct with your code ZentraDomingo, Sundays only.",
    },
  },
  {
    id: "masajes-zen",
    image: "/images/banners/hero-masajes-zen.jpg",
    imageMobile: "/images/banners/mobile/hero-masajes-zen.webp",
    alt: {
      es: "Huésped recibiendo un masaje relajante en la sala Zen.",
      en: "Guest enjoying a relaxing massage in the Zen room.",
    },
    titleEmphasis: { es: "Masajes Zen.", en: "Zen massages." },
    title: { es: "Desconecta y renueva.", en: "Unplug and recharge." },
    emphasisFirst: true,
    subtitle: {
      es: "Regálate un momento de relajación y bienestar con nuestras experiencias de masajes Zen.",
      en: "Treat yourself to a moment of relaxation and well-being with our Zen massage experiences.",
    },
  },
  {
    id: "veladas-romanticas",
    image: "/images/banners/hero-veladas-romanticas.jpg",
    imageMobile: "/images/banners/mobile/hero-veladas-romanticas.webp",
    alt: {
      es: "Pareja brindando en una habitación decorada con corazones y pétalos.",
      en: "Couple toasting in a room decorated with hearts and petals.",
    },
    titleEmphasis: { es: "Veladas románticas.", en: "Romantic evenings." },
    title: { es: "Momentos únicos para dos.", en: "Unique moments for two." },
    emphasisFirst: true,
    subtitle: {
      es: "Sorprende a esa persona especial con una ambientación romántica y una experiencia inolvidable en Zentra.",
      en: "Surprise that special someone with a romantic setting and an unforgettable experience at Zentra.",
    },
  },
  {
    id: "desayuno-buffet",
    image: "/images/banners/hero-desayuno-buffet.jpg",
    imageMobile: "/images/banners/mobile/hero-desayuno-buffet.webp",
    alt: {
      es: "Huésped disfrutando del desayuno buffet en el comedor de Zentra.",
      en: "Guest enjoying the buffet breakfast in the Zentra dining room.",
    },
    title: { es: "Desayuno", en: "Buffet breakfast" },
    titleEmphasis: { es: "buffet incluido.", en: "included." },
    subtitle: {
      es: "Comienza tu día con un delicioso desayuno y recarga energías. Te esperamos de 7:30 a. m. a 10:00 a. m. en cualquiera de nuestras 3 sedes.",
      en: "Start your day with a delicious breakfast and recharge. We serve it from 7:30 a.m. to 10:00 a.m. at any of our 3 locations.",
    },
  },
  {
    id: "habitaciones-confort",
    image: "/images/banners/hero-habitaciones-confort.jpg",
    imageMobile: "/images/banners/mobile/hero-habitaciones-confort.webp",
    alt: {
      es: "Huésped en bata con una taza de café en una habitación confort.",
      en: "Guest in a bathrobe with a cup of coffee in a comfort room.",
    },
    title: { es: "Disfruta de habitaciones", en: "Enjoy comfort rooms" },
    titleEmphasis: { es: "confort en Chiclayo.", en: "in Chiclayo." },
    subtitle: {
      es: "Disponible en nuestras 3 sedes en el centro de Chiclayo. Reserva directamente en zentrahotel.com.",
      en: "Available at our 3 locations in downtown Chiclayo. Book direct at zentrahotel.com.",
    },
  },
];
