"use client";

// "Arma tu paquete": asistente en tres pasos (estadía, servicios y datos), con una fila por
// pregunta. Solo se escribe en "Observaciones" y en los datos; al final el pedido se guarda
// y se puede enviar a Clara.
import * as React from "react";
import { Dialog } from "@base-ui/react/dialog";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight, Minus, Plus, SlidersHorizontal, X } from "lucide-react";

import { siteConfig } from "@/config/site";
import { ClaraHandoff } from "@/features/corporate/components/clara-handoff";
import { INPUT_CLASS } from "@/features/corporate/components/corporate-form";
import { RequestReceived } from "@/features/corporate/components/request-received";
import { fontCorporateDisplay } from "@/features/corporate/config/corporate-fonts";
import {
  residenceAmenities,
  residenceArrivalMonths,
  residenceDayPresets,
  residenceOffer,
} from "@/features/corporate/data/corporate";
import { trackResidence } from "@/features/corporate/lib/clara";
import { saveResidenceLead } from "@/features/corporate/lib/leads";
import { pick } from "@/lib/i18n-pick";
import { cn } from "@/lib/utils";

const INITIAL = {
  people: 1,
  rooms: 1,
  days: residenceOffer.defaultDays as number,
  month: "",
  venue: "",
  breakfast: true,
  invoice: true,
  amenities: [] as string[],
  notes: "",
};

const NO_CONTACT = { name: "", company: "", phone: "", email: "" };

const STEPS = ["stepStay", "stepExtras", "contactTitle"] as const;
const LAST_STEP = STEPS.length;

const SELECT_CLASS =
  "h-11 w-48 max-w-full cursor-pointer rounded-lg border border-secondary/20 bg-white px-3 text-sm outline-none focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/25";

export function PackageBuilder() {
  const t = useTranslations("corporate.builder");
  const locale = useLocale();
  const [open, setOpen] = React.useState(false);
  const [step, setStep] = React.useState(1);
  const [done, setDone] = React.useState(false);
  const [otherDays, setOtherDays] = React.useState(false);
  const [contact, setContact] = React.useState(NO_CONTACT);
  const [sending, setSending] = React.useState(false);
  const [saved, setSaved] = React.useState(false);
  const lastSaved = React.useRef<string | null>(null);
  const [pack, setPack] = React.useState(INITIAL);

  const set = (patch: Partial<typeof INITIAL>) =>
    setPack((current) => ({ ...current, ...patch }));

  const months = residenceArrivalMonths(locale);
  const monthLabel =
    months.find(({ value }) => value === pack.month)?.label ??
    t("monthUnknown");
  const venueLabel = pack.venue || t("venueAny");
  const amenityLabels = residenceAmenities
    .filter(({ id }) => pack.amenities.includes(id))
    .map(({ label }) => pick(label, locale));

  const detail = [
    `• ${t("people")}: ${pack.people}`,
    `• ${t("rooms")}: ${pack.rooms}`,
    `• ${t("days")}: ${pack.days}`,
    `• ${t("month")}: ${monthLabel}`,
    `• ${t("venue")}: ${venueLabel}`,
    `• ${t("breakfast")}: ${pack.breakfast ? t("breakfastYes") : t("breakfastNo")}`,
    `• ${t("receipt")}: ${pack.invoice ? t("invoice") : t("boleta")}`,
    ...(amenityLabels.length
      ? [`• ${t("amenities")}: ${amenityLabels.join(", ")}`]
      : []),
    ...(pack.notes.trim() ? [`• ${t("notes")}: ${pack.notes.trim()}`] : []),
  ];
  const message = [
    t("messageLead"),
    "",
    `• ${t("name")}: ${contact.name}`,
    ...(contact.company ? [`• ${t("companyLine")}: ${contact.company}`] : []),
    `• ${t("phone")}: ${contact.phone}`,
    ...(contact.email ? [`• ${t("emailLine")}: ${contact.email}`] : []),
    ...detail,
  ].join("\n");

  const restart = () => {
    setStep(1);
    setDone(false);
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    // El mismo botón avanza de paso y, en el último, envía.
    if (step < LAST_STEP) {
      setStep(step + 1);
      return;
    }
    // Si vuelve a enviar lo mismo, no se guarda dos veces.
    let ok = lastSaved.current === message;
    if (!ok) {
      setSending(true);
      ok = await saveResidenceLead({
        origin: "paquete",
        ...contact,
        detail: detail.join("\n"),
        locale,
      });
      setSending(false);
      if (ok) {
        lastSaved.current = message;
        trackResidence("residence_package_quote");
      }
    }
    setSaved(ok);
    setDone(true);
  };

  const field = (
    key: keyof typeof NO_CONTACT,
    props: React.ComponentProps<"input">,
  ) => (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-semibold">{t(key)}</span>
      <input
        {...props}
        value={contact[key]}
        onChange={(event) =>
          setContact((current) => ({ ...current, [key]: event.target.value }))
        }
        className={INPUT_CLASS}
      />
    </label>
  );

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (next) restart();
      }}
    >
      <Dialog.Trigger className="inline-flex w-full cursor-pointer items-center justify-center gap-3 rounded-lg bg-primary px-6 py-4 font-semibold text-primary-foreground transition-transform duration-(--duration-normal) hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none motion-reduce:hover:translate-y-0">
        <SlidersHorizontal className="size-5" aria-hidden="true" />
        {t("trigger")}
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-(--z-floating) bg-[#3b271a]/70 backdrop-blur-sm" />
        {/* El portal sale del contenedor de la landing: repite su tipografía de títulos. */}
        <Dialog.Popup
          className={`${fontCorporateDisplay.variable} fixed inset-x-0 bottom-0 z-(--z-floating) flex max-h-[94dvh] flex-col overflow-hidden rounded-t-2xl bg-card text-secondary shadow-card-hover sm:inset-x-auto sm:top-1/2 sm:bottom-auto sm:left-1/2 sm:max-h-[90dvh] sm:w-[min(31rem,calc(100vw-2rem))] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-2xl`}
        >
          <div className="px-5 pt-5 sm:px-8 sm:pt-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p aria-live="polite" className="text-sm text-secondary/70">
                  {done ? null : t("stepOf", { step, total: LAST_STEP })}
                </p>
                <Dialog.Title className="font-[family-name:var(--font-corporate-display)] text-3xl leading-tight">
                  {done ? t("title") : t(STEPS[step - 1])}
                </Dialog.Title>
              </div>
              <Dialog.Close
                aria-label={t("close")}
                className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-accent focus-visible:outline-2 focus-visible:outline-primary"
              >
                <X className="size-5" aria-hidden="true" />
              </Dialog.Close>
            </div>
            {done ? null : (
              <div className="mt-4 flex gap-1.5" aria-hidden="true">
                {STEPS.map((name, position) => (
                  <span
                    key={name}
                    className={cn(
                      "h-1 flex-1 rounded-full",
                      position < step ? "bg-primary" : "bg-secondary/12",
                    )}
                  />
                ))}
              </div>
            )}
          </div>

          {done ? (
            <div className="overflow-y-auto px-5 py-6 sm:px-8">
              {saved ? (
                <RequestReceived
                  name={contact.name}
                  phone={contact.phone}
                  email={contact.email}
                  actionLabel={t("close")}
                  onAction={() => setOpen(false)}
                  onAskClara={() => setOpen(false)}
                />
              ) : (
                <ClaraHandoff
                  message={message}
                  event="residence_package_quote"
                  onCopied={() => setOpen(false)}
                  onBack={restart}
                />
              )}
            </div>
          ) : (
            <form onSubmit={submit} className="flex min-h-0 flex-col">
              {/* `key`: cada paso empieza desde arriba. */}
              <div key={step} className="min-h-0 overflow-y-auto px-5 sm:px-8">
                {step === 1 ? (
                  <div className="divide-y divide-secondary/10">
                    <Row label={t("people")}>
                      <Stepper
                        value={pack.people}
                        min={1}
                        max={60}
                        onChange={(people) =>
                          set({ people, rooms: Math.min(pack.rooms, people) })
                        }
                        less={t("less", { field: t("people") })}
                        more={t("more", { field: t("people") })}
                      />
                    </Row>
                    <Row label={t("rooms")}>
                      <Stepper
                        value={pack.rooms}
                        min={1}
                        max={pack.people}
                        onChange={(rooms) => set({ rooms })}
                        less={t("less", { field: t("rooms") })}
                        more={t("more", { field: t("rooms") })}
                      />
                    </Row>
                    <div className="py-4">
                      <p className="font-semibold">{t("days")}</p>
                      <Segmented
                        label={t("days")}
                        className="mt-3 w-full"
                        value={otherDays ? "other" : String(pack.days)}
                        options={[
                          ...residenceDayPresets.map((days) => ({
                            value: String(days),
                            label: String(days),
                          })),
                          { value: "other", label: t("daysOther") },
                        ]}
                        onChange={(value) => {
                          setOtherDays(value === "other");
                          if (value !== "other") set({ days: Number(value) });
                        }}
                      />
                      {otherDays ? (
                        <div className="mt-3 flex items-center justify-between gap-4">
                          <span className="text-sm">{t("daysExact")}</span>
                          <Stepper
                            value={pack.days}
                            min={residenceOffer.minDays}
                            max={365}
                            onChange={(days) => set({ days })}
                            less={t("less", { field: t("days") })}
                            more={t("more", { field: t("days") })}
                          />
                        </div>
                      ) : null}
                      <p className="mt-2 text-xs text-secondary/70">
                        {t("daysHint", {
                          recommended: residenceOffer.defaultDays,
                          min: residenceOffer.minDays,
                        })}
                      </p>
                    </div>
                    <Row label={t("month")}>
                      <select
                        aria-label={t("month")}
                        value={pack.month}
                        onChange={(event) => set({ month: event.target.value })}
                        className={SELECT_CLASS}
                      >
                        <option value="">{t("monthUnknown")}</option>
                        {months.map(({ value, label }) => (
                          <option key={value} value={value}>
                            {label}
                          </option>
                        ))}
                      </select>
                    </Row>
                    <Row label={t("venue")}>
                      <select
                        aria-label={t("venue")}
                        value={pack.venue}
                        onChange={(event) => set({ venue: event.target.value })}
                        className={SELECT_CLASS}
                      >
                        <option value="">{t("venueAny")}</option>
                        {siteConfig.cloudbeds.properties.map(({ name }) => (
                          <option key={name} value={name}>
                            {name}
                          </option>
                        ))}
                      </select>
                    </Row>
                  </div>
                ) : step === 2 ? (
                  <div className="divide-y divide-secondary/10">
                    <Row label={t("breakfast")}>
                      <Segmented
                        label={t("breakfast")}
                        className="w-48"
                        value={pack.breakfast ? "yes" : "no"}
                        options={[
                          { value: "yes", label: t("yes") },
                          { value: "no", label: t("no") },
                        ]}
                        onChange={(value) =>
                          set({ breakfast: value === "yes" })
                        }
                      />
                    </Row>
                    <Row label={t("receipt")}>
                      <Segmented
                        label={t("receipt")}
                        className="w-48"
                        value={pack.invoice ? "invoice" : "boleta"}
                        options={[
                          { value: "invoice", label: t("invoice") },
                          { value: "boleta", label: t("boleta") },
                        ]}
                        onChange={(value) =>
                          set({ invoice: value === "invoice" })
                        }
                      />
                    </Row>
                    <fieldset className="py-4">
                      <legend className="float-left w-full font-semibold">
                        {t("amenities")}
                      </legend>
                      <div className="clear-both grid grid-cols-2 gap-x-4 pt-2">
                        {residenceAmenities.map(({ id, label }) => (
                          <label
                            key={id}
                            className="flex min-h-10 cursor-pointer items-center gap-3 text-sm"
                          >
                            <input
                              type="checkbox"
                              className="size-4.5 shrink-0 cursor-pointer accent-(--primary)"
                              checked={pack.amenities.includes(id)}
                              onChange={(event) =>
                                set({
                                  amenities: event.target.checked
                                    ? [...pack.amenities, id]
                                    : pack.amenities.filter(
                                        (item) => item !== id,
                                      ),
                                })
                              }
                            />
                            {pick(label, locale)}
                          </label>
                        ))}
                      </div>
                    </fieldset>
                    <label className="flex flex-col gap-2 py-4">
                      <span className="font-semibold">{t("notes")}</span>
                      <textarea
                        value={pack.notes}
                        onChange={(event) => set({ notes: event.target.value })}
                        rows={2}
                        maxLength={500}
                        placeholder={t("notesPlaceholder")}
                        className="w-full rounded-lg border border-secondary/20 bg-white p-3 text-sm outline-none placeholder:text-secondary/45 focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/25"
                      />
                    </label>
                  </div>
                ) : (
                  <div className="flex flex-col gap-4 py-5">
                    {field("name", {
                      required: true,
                      minLength: 2,
                      maxLength: 120,
                      autoComplete: "name",
                    })}
                    {field("phone", {
                      type: "tel",
                      required: true,
                      minLength: 6,
                      maxLength: 40,
                      autoComplete: "tel",
                    })}
                    {field("company", {
                      maxLength: 120,
                      autoComplete: "organization",
                    })}
                    {field("email", {
                      type: "email",
                      maxLength: 160,
                      autoComplete: "email",
                    })}
                    <p className="text-xs leading-relaxed text-secondary/70">
                      {t("privacy")}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-5 border-t border-secondary/12 px-5 py-4 sm:px-8">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className="shrink-0 cursor-pointer text-sm font-semibold underline underline-offset-4 hover:decoration-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                  >
                    {t("back")}
                  </button>
                ) : null}
                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex min-h-12 flex-1 cursor-pointer items-center justify-center gap-3 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary disabled:cursor-wait disabled:opacity-60"
                >
                  {sending
                    ? t("sending")
                    : step < LAST_STEP
                      ? t("next")
                      : t("submit")}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

/** Pregunta a la izquierda, respuesta a la derecha. */
function Row({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <span className="font-semibold">{label}</span>
      {children}
    </div>
  );
}

/** Opciones excluyentes en una sola barra. */
function Segmented({
  label,
  value,
  options,
  onChange,
  className,
}: {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
  className?: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn("flex rounded-lg bg-accent p-1", className)}
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
          className={cn(
            "min-h-9 flex-1 cursor-pointer rounded-md px-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-primary",
            value === option.value
              ? "bg-secondary text-secondary-foreground"
              : "hover:bg-card",
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

function Stepper({
  value,
  min,
  max,
  onChange,
  less,
  more,
}: {
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
  less: string;
  more: string;
}) {
  const button =
    "grid size-10 cursor-pointer place-items-center rounded-lg border border-secondary/20 bg-white hover:border-primary focus-visible:outline-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-30";
  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        aria-label={less}
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
        className={button}
      >
        <Minus className="size-4" aria-hidden="true" />
      </button>
      <output className="w-12 text-center text-lg font-semibold tabular-nums">
        {value}
      </output>
      <button
        type="button"
        aria-label={more}
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
        className={button}
      >
        <Plus className="size-4" aria-hidden="true" />
      </button>
    </div>
  );
}
