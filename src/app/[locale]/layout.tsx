// Layout raíz por locale: tipografía global, metadata SEO y estructura común (header, footer, flotantes).
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";

import { BookingFloatingButton } from "@/components/common/booking-floating-button";
import { ScrollToTop } from "@/components/common/scroll-to-top";
import { WhatsAppButton } from "@/components/common/whatsapp-button";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { fontSans } from "@/config/fonts";
import { siteConfig } from "@/config/site";
import { routing } from "@/i18n/routing";

import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [{ url: "/images/hero-collage.webp" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={`${fontSans.variable} h-full antialiased`}
    >
      <head>
        {/* Etiqueta de Google (gtag.js) de Google Ads: en el <head> de todas las páginas,
            por eso va como <script> directo y no con next/script. Debe existir una sola. */}
        <script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=${siteConfig.googleAdsId}`}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${siteConfig.googleAdsId}');`,
          }}
        />
        {/* Web components del Booking Engine de Cloudbeds (Immersive Experience 2.0),
            con el cargador oficial. Va como <script> directo: el cargador lee su propio
            `data-entry` con `document.currentScript`. Sin `type="text/plain"` del
            ejemplo de Cloudbeds, que solo sirve con un gestor de consentimiento (CMP);
            `data-categories="essential"` queda por si se instala uno. Los elementos
            <cb-*> se activan cuando el script termina de cargar. */}
        <script
          async
          data-entry="immersive"
          data-categories="essential"
          src={siteConfig.cloudbeds.loader.src}
          integrity={siteConfig.cloudbeds.loader.integrity}
          crossOrigin="anonymous"
        />
        {/* Webchat de Visito (asistente de reservas). El aspecto (color, lado izquierdo
            para no tapar los botones flotantes de la derecha, textos) se configura en
            Visito → Canales → Webchat y se carga en tiempo de ejecución. Debe existir
            una sola vez en el sitio. */}
        <script
          async
          src="https://chat.visitoai.com/widget/webchat.js"
          data-tenant-slug="zentrahotel"
        />
      </head>
      <body className="flex min-h-full flex-col">
        <NextIntlClientProvider>
          {/* Banner de ofertas flash oculto hasta que haya promociones activas:
              reactivarlo con banner={<FlashOffersBanner />} y --h-flash en globals.css. */}
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppButton />
          <BookingFloatingButton />
          <ScrollToTop />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
