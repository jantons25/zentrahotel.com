// Página "Promociones": hero, una ficha por promoción vigente con reserva directa por
// sede (fechas y código ya puestos en Cloudbeds) y la franja de reservar directo.
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { PromotionsList } from "@/features/promotions/components/promotions-list";
import { PromotionsPageHero } from "@/features/promotions/components/promotions-page-hero";
import { fontPromotionsDisplay } from "@/features/promotions/config/promotions-fonts";
import { promotions } from "@/features/promotions/data/promotions";
import { firstStayDate, limaToday } from "@/features/promotions/lib/stay-dates";

// Se regenera cada hora: así las promociones vencidas salen solas y la llegada
// propuesta (p. ej. "el próximo domingo") no se queda en una fecha pasada.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Promociones · Zentra Hotel",
  description:
    "Promociones vigentes de Zentra Hotel en Chiclayo para sus sedes Balta, Plaza y San José. Reserva directo en la web con el código ya aplicado.",
  alternates: { canonical: "/promociones" },
};

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function PromocionesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const today = limaToday();
  const active = promotions.filter(
    (promotion) => firstStayDate(today, promotion.window) !== null,
  );

  return (
    <div className={fontPromotionsDisplay.variable}>
      <PromotionsPageHero total={active.length} />
      <PromotionsList promotions={active} today={today} />
    </div>
  );
}
