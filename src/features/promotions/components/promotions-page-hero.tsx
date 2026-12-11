// Hero de /promociones: foto de fondo, titular en Fraunces y conteo de promociones vigentes.
import Image from "next/image";
import { getTranslations } from "next-intl/server";

import styles from "./promotions.module.css";

export async function PromotionsPageHero({ total }: { total: number }) {
  const t = await getTranslations("promotions.hero");

  return (
    <section
      aria-label={t("sectionAria")}
      className={`${styles.section} relative isolate mt-[calc(var(--h-navbar)*-1)] overflow-hidden bg-secondary text-white`}
    >
      <Image
        src="/images/balta/hab-suite.webp"
        alt=""
        fill
        preload
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover object-[center_40%] motion-safe:animate-[promo-hero-zoom_18s_ease-out_forwards]"
      />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-black/60" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-secondary/15 via-transparent to-secondary/40" aria-hidden="true" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-[calc(var(--h-navbar)+3rem)] pb-14 sm:px-6 md:pt-[calc(var(--h-navbar)+4rem)] md:pb-18 lg:px-8 lg:pt-[calc(var(--h-navbar)+5rem)] lg:pb-20">
        <div className="max-w-3xl">
          <p
            className={`${styles.reveal} inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[0.62rem] font-semibold tracking-[0.28em] text-white/85 uppercase backdrop-blur`}
            style={{ "--reveal-delay": "0ms" } as React.CSSProperties}
          >
            <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
            {t("eyebrow", { total: total.toString().padStart(2, "0") })}
          </p>

          <h1
            className={`${styles.reveal} mt-6 font-[family-name:var(--font-promotions-display)] font-light leading-[0.95] tracking-[-0.02em] text-balance text-white text-[clamp(2.5rem,6vw,4.75rem)]`}
            style={{ "--reveal-delay": "120ms" } as React.CSSProperties}
          >
            {t("titleA")}{" "}
            <span className="font-normal italic text-primary">{t("titleEmphasis")}</span>
          </h1>

          <p
            className={`${styles.reveal} mt-6 max-w-xl text-base leading-relaxed text-white/80 md:text-lg`}
            style={{ "--reveal-delay": "220ms" } as React.CSSProperties}
          >
            {t("lead")}
          </p>
        </div>
      </div>
    </section>
  );
}
