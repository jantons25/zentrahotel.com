// Empresas clientas: cinta continua de logos.
import Image from "next/image";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/common/container";
import { Section } from "@/components/common/section";
import { CorporateHeading } from "@/features/corporate/components/corporate-heading";
import { fontCorporateDisplay } from "@/features/corporate/config/corporate-fonts";
import { corporateClients } from "@/features/corporate/data/corporate";

import styles from "./corporate.module.css";

export async function CorporateSectors() {
  const t = await getTranslations("corporate.sectors");
  const doubled = [...corporateClients, ...corporateClients];

  return (
    <Section
      id="sectores"
      aria-labelledby="sectores-titulo"
      className={`${fontCorporateDisplay.variable} bg-card text-secondary`}
    >
      <Container>
        <CorporateHeading
          id="sectores-titulo"
          title={t("title")}
          lead={t("lead")}
          center
        />
      </Container>
      <div
        className={`${styles.marqueeViewport} mt-10`}
        aria-label={t("marqueeAria")}
      >
        <ul className={styles.marqueeTrack}>
          {doubled.map(({ name, logo }, index) => (
            <li
              key={`${name}-${index}`}
              className="flex items-center justify-center px-8 sm:px-10"
              aria-hidden={index >= corporateClients.length}
            >
              {logo ? (
                <Image
                  src={logo}
                  alt={index < corporateClients.length ? name : ""}
                  width={380}
                  height={380}
                  loading="eager"
                  className="h-32 w-auto max-w-[20rem] object-contain"
                />
              ) : (
                <span
                  aria-hidden={index >= corporateClients.length}
                  className="flex h-32 items-center text-3xl font-bold tracking-[0.08em] text-secondary/75"
                >
                  {name}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
