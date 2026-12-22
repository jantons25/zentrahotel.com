"use client";

// Reserva de 30 noches: formulario de sede + fecha y enlace directo de cada tarjeta de
// sede. Ambos abren el motor de Cloudbeds con las fechas puestas y los `utm_*` del QR.
import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";

import { siteConfig } from "@/config/site";
import { residenceOffer } from "@/features/corporate/data/corporate";
import {
  residenceBookingUrl,
  residenceCheckin,
  residenceCheckout,
  residenceWindow,
  trackResidence,
  withCampaign,
} from "@/features/corporate/lib/residence-booking";
import { limaToday } from "@/features/promotions/lib/stay-dates";

const noopSubscribe = () => () => {};

// La página se genera de forma estática: la fecha solo se conoce en el navegador.
function useFirstCheckin() {
  return React.useSyncExternalStore(
    noopSubscribe,
    () => residenceCheckin(limaToday()) ?? "",
    () => "",
  );
}

function trackBooking(code: string) {
  const property = siteConfig.cloudbeds.properties.find(
    (item) => item.code === code,
  );
  trackResidence("residence_booking_click", { venue: property?.name ?? code });
}

const FIELD_CLASS =
  "h-11 w-full rounded-xl border border-secondary/20 bg-white px-4 text-sm text-secondary outline-none transition-colors duration-(--duration-fast) focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/25";
const LABEL_CLASS =
  "text-sm font-semibold text-secondary";

export function ResidenceBookingForm() {
  const t = useTranslations("corporate.booking");
  const locale = useLocale();
  const firstCheckin = useFirstCheckin();
  const [code, setCode] = React.useState<string>(
    siteConfig.cloudbeds.properties[0].code,
  );
  const [choice, setChoice] = React.useState<string | null>(null);
  const checkin = choice ?? firstCheckin;

  const checkoutLabel = checkin
    ? new Intl.DateTimeFormat(locale, {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      }).format(new Date(`${residenceCheckout(checkin)}T00:00:00Z`))
    : "—";

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    trackBooking(code);
    window.open(
      withCampaign(residenceBookingUrl(code, checkin), window.location.search),
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      aria-label={t("aria")}
      className="flex flex-col gap-4"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5">
          <span className={LABEL_CLASS}>{t("venue")}</span>
          <select
            value={code}
            onChange={(event) => setCode(event.target.value)}
            className={FIELD_CLASS}
          >
            {siteConfig.cloudbeds.properties.map((property) => (
              <option key={property.code} value={property.code}>
                {property.name}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1.5">
          <span className={LABEL_CLASS}>{t("checkin")}</span>
          <input
            type="date"
            required
            value={checkin}
            min={firstCheckin || undefined}
            max={residenceWindow.validUntil}
            onChange={(event) => setChoice(event.target.value)}
            className={FIELD_CLASS}
          />
        </label>
      </div>
      <p className="text-sm text-secondary/75" aria-live="polite">
        {t("checkout", { date: checkoutLabel, nights: residenceOffer.nights })}
      </p>
      <button
        type="submit"
        className="group inline-flex cursor-pointer items-center justify-center gap-3 rounded-lg bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-transform duration-(--duration-normal) hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none motion-reduce:hover:translate-y-0"
      >
        {t("submit")}
        <ArrowUpRight className="size-4" strokeWidth={2} aria-hidden="true" />
      </button>
      <p className="text-center text-xs text-secondary/70">{t("hint")}</p>
    </form>
  );
}

export function ResidenceBookingLink({
  code,
  name,
}: {
  code: string;
  name: string;
}) {
  const t = useTranslations("corporate.booking");
  const checkin = useFirstCheckin();
  const href = residenceBookingUrl(code, checkin);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("cardAria", { location: name })}
      onClick={(event) => {
        event.currentTarget.href = withCampaign(href, window.location.search);
        trackBooking(code);
      }}
      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-secondary px-5 py-3 text-sm font-semibold text-secondary-foreground transition-colors duration-(--duration-normal) hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary motion-reduce:transition-none"
    >
      {t("cardCta")}
      <ArrowUpRight className="size-4" strokeWidth={2} aria-hidden="true" />
    </a>
  );
}
