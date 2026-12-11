// Ficha de una promoción: pieza gráfica a un lado y, al otro, titular, vigencia,
// código copiable, un botón de reserva por sede y las condiciones plegadas.
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { ChevronDown } from "lucide-react";

import { PromotionBookingLinks } from "@/features/promotions/components/promotion-booking-links";
import { PromotionCode } from "@/features/promotions/components/promotion-code";
import { sedeLabels } from "@/features/promotions/data/promotions";
import { promotionBookingUrl } from "@/features/promotions/lib/booking-url";
import { firstStayDate } from "@/features/promotions/lib/stay-dates";
import type { Promotion } from "@/features/promotions/types";
import { pick } from "@/lib/i18n-pick";

import styles from "./promotions.module.css";

function formatArrival(iso: string, locale: string) {
  return new Intl.DateTimeFormat(locale === "en" ? "en-US" : "es-PE", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}

interface PromotionFeatureProps {
  promotion: Promotion;
  index: number;
  today: string;
}

export async function PromotionFeature({
  promotion,
  index,
  today,
}: PromotionFeatureProps) {
  const t = await getTranslations("promotions.feature");
  const locale = await getLocale();

  const name = pick(promotion.name, locale);
  const arrival = firstStayDate(today, promotion.window);
  const sedeNames = promotion.sedes.map((sede) => pick(sedeLabels[sede], locale));

  const links = promotion.sedes.flatMap((sede) => {
    const href = promotionBookingUrl(promotion, sede, today);
    const label = pick(sedeLabels[sede], locale);
    return href
      ? [{ sede, label, href, aria: t("bookAria", { promotion: name, sede: label }) }]
      : [];
  });

  // Las fichas alternan el lado de la imagen en pantallas anchas.
  const imageLast = index % 2 === 1;

  return (
    <article
      aria-labelledby={`promo-${promotion.slug}`}
      className="grid items-center gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-12 lg:gap-20"
    >
      <figure className={`${styles.poster} ${imageLast ? "md:order-last" : ""}`}>
        <Image
          src={promotion.image}
          alt={pick(promotion.imageAlt, locale)}
          fill
          loading={index === 0 ? "eager" : "lazy"}
          sizes="(max-width: 768px) 100vw, 45vw"
          className={`${styles.posterImage} object-cover`}
        />
      </figure>

      <div>
        <p className="flex items-center gap-3 font-mono text-[0.7rem] tracking-[0.2em] text-secondary/60 uppercase">
          <span>{(index + 1).toString().padStart(2, "0")}</span>
          <span className="h-px w-8 bg-secondary/30" aria-hidden="true" />
          <span>{name}</span>
        </p>

        <h2
          id={`promo-${promotion.slug}`}
          className="mt-5 font-[family-name:var(--font-promotions-display)] font-light leading-[1] tracking-[-0.02em] text-balance text-secondary text-[clamp(2.1rem,4.2vw,3.4rem)]"
        >
          {pick(promotion.title, locale)}{" "}
          <span className="font-normal italic text-primary">
            {pick(promotion.titleEmphasis, locale)}
          </span>
        </h2>

        <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground">
          {pick(promotion.summary, locale)}
        </p>

        <dl className="mt-7 grid max-w-lg grid-cols-2 gap-6 border-y border-secondary/10 py-5">
          <div>
            <dt className="text-[0.62rem] font-semibold tracking-[0.24em] text-secondary/55 uppercase">
              {t("validity")}
            </dt>
            <dd className="mt-1 text-sm font-medium text-secondary">
              {pick(promotion.validityLabel, locale)}
            </dd>
          </div>
          <div>
            <dt className="text-[0.62rem] font-semibold tracking-[0.24em] text-secondary/55 uppercase">
              {t("locations")}
            </dt>
            <dd className="mt-1 text-sm font-medium text-secondary">
              {sedeNames.join(" · ")}
            </dd>
          </div>
        </dl>

        <div className="mt-6 max-w-lg">
          <PromotionCode code={promotion.code} />
        </div>

        <div className="mt-7">
          <p className="text-[0.62rem] font-semibold tracking-[0.24em] text-secondary/55 uppercase">
            {t("bookLabel")}
          </p>
          <div className="mt-3">
            <PromotionBookingLinks
              promotion={{
                code: promotion.code,
                window: promotion.window,
                nights: promotion.nights,
              }}
              links={links}
            />
          </div>
          {arrival ? (
            <p className="mt-3 max-w-lg text-xs leading-relaxed text-muted-foreground">
              {t("arrival", { date: formatArrival(arrival, locale) })}
            </p>
          ) : null}
        </div>

        <details className={`${styles.conditions} group mt-6 max-w-lg`}>
          <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 text-xs font-semibold tracking-[0.16em] text-secondary uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">
            {t("conditions")}
            <ChevronDown
              className="size-3.5 transition-transform duration-(--duration-normal) group-open:rotate-180 motion-reduce:transition-none"
              strokeWidth={2}
              aria-hidden="true"
            />
          </summary>
          <ul className="mt-3 space-y-1.5">
            {promotion.conditions.map((condition) => {
              const text = pick(condition, locale);
              return (
                <li
                  key={text}
                  className="flex items-start gap-2 text-[0.8rem] leading-relaxed text-muted-foreground"
                >
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  {text}
                </li>
              );
            })}
          </ul>
        </details>
      </div>
    </article>
  );
}
