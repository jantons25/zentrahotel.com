"use client";

// "Arma tu paquete": modal donde la empresa elige su estadía tocando opciones (solo se
// escribe en "Observaciones"), deja a quién responder, y el pedido se guarda y se puede
// enviar a Clara.
import * as React from "react";
import { Dialog } from "@base-ui/react/dialog";
import { useLocale, useTranslations } from "next-intl";
import {
  ArrowUpRight,
  Check,
  Minus,
  Plus,
  SlidersHorizontal,
  X,
} from "lucide-react";

import { siteConfig } from "@/config/site";
import { ClaraHandoff } from "@/features/corporate/components/clara-handoff";
import { INPUT_CLASS } from "@/features/corporate/components/corporate-form";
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

export function PackageBuilder() {
  const t = useTranslations("corporate.builder");
  const tHandoff = useTranslations("corporate.handoff");
  const locale = useLocale();
  const [open, setOpen] = React.useState(false);
  const [step, setStep] = React.useState<"pack" | "contact" | "send">("pack");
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
    ...(contact.company ? [`• ${t("company")}: ${contact.company}`] : []),
    `• ${t("phone")}: ${contact.phone}`,
    ...(contact.email ? [`• ${t("email")}: ${contact.email}`] : []),
    ...detail,
  ].join("\n");

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    // Si vuelve a enviar lo mismo, no se guarda dos veces.
    let ok = lastSaved.current === message;
    if (!ok) {
      setSending(true);
      ok = await saveResidenceLead({
        origin: "paquete",
        ...contact,
        detail: detail.join("\n"),
      });
      setSending(false);
      if (ok) {
        lastSaved.current = message;
        trackResidence("residence_package_quote");
      }
    }
    setSaved(ok);
    setStep("send");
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
        if (next) setStep("pack");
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
          className={`${fontCorporateDisplay.variable} fixed inset-x-0 bottom-0 z-(--z-floating) flex max-h-[94dvh] flex-col overflow-hidden rounded-t-2xl bg-card text-secondary shadow-card-hover sm:inset-x-auto sm:top-1/2 sm:bottom-auto sm:left-1/2 sm:max-h-[90dvh] sm:w-[min(42rem,calc(100vw-2rem))] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-2xl`}
        >
          <div className="flex items-start justify-between gap-4 border-b border-secondary/12 px-5 py-4 sm:px-7">
            <div>
              <Dialog.Title className="font-[family-name:var(--font-corporate-display)] text-2xl leading-tight">
                {t("title")}
              </Dialog.Title>
              <Dialog.Description className="mt-1 text-sm text-secondary/75">
                {t("lead", { min: residenceOffer.minDays })}
              </Dialog.Description>
            </div>
            <Dialog.Close
              aria-label={t("close")}
              className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border border-secondary/15 hover:bg-accent focus-visible:outline-2 focus-visible:outline-primary"
            >
              <X className="size-4" aria-hidden="true" />
            </Dialog.Close>
          </div>

          {step === "send" ? (
            <div className="overflow-y-auto px-5 py-6 sm:px-7">
              <ClaraHandoff
                message={message}
                saved={saved}
                event="residence_package_quote"
                onCopied={() => setOpen(false)}
                onBack={() => setStep("pack")}
              />
            </div>
          ) : step === "contact" ? (
            <form
              onSubmit={submit}
              className="flex min-h-0 flex-col gap-4 overflow-y-auto px-5 py-6 sm:px-7"
            >
              <p className="font-[family-name:var(--font-corporate-display)] text-2xl leading-tight">
                {t("contactTitle")}
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {field("name", {
                  required: true,
                  minLength: 2,
                  maxLength: 120,
                  autoComplete: "name",
                })}
                {field("company", {
                  maxLength: 120,
                  autoComplete: "organization",
                })}
                {field("phone", {
                  type: "tel",
                  required: true,
                  minLength: 6,
                  maxLength: 40,
                  autoComplete: "tel",
                })}
                {field("email", {
                  type: "email",
                  maxLength: 160,
                  autoComplete: "email",
                })}
              </div>
              <p className="text-xs leading-relaxed text-secondary/70">
                {t("privacy")}
              </p>
              <button
                type="submit"
                disabled={sending}
                className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-3 rounded-lg bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary disabled:cursor-wait disabled:opacity-60"
              >
                {sending ? t("sending") : t("send")}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setStep("pack")}
                className="shrink-0 cursor-pointer self-center text-sm font-semibold underline underline-offset-4 hover:decoration-primary"
              >
                {tHandoff("back")}
              </button>
            </form>
          ) : (
            <>
              <div className="flex min-h-0 flex-col gap-6 overflow-y-auto px-5 py-6 sm:px-7">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Stepper
                    label={t("people")}
                    value={pack.people}
                    min={1}
                    max={60}
                    onChange={(people) =>
                      set({ people, rooms: Math.min(pack.rooms, people) })
                    }
                    less={t("less", { field: t("people") })}
                    more={t("more", { field: t("people") })}
                  />
                  <Stepper
                    label={t("rooms")}
                    value={pack.rooms}
                    min={1}
                    max={pack.people}
                    onChange={(rooms) => set({ rooms })}
                    less={t("less", { field: t("rooms") })}
                    more={t("more", { field: t("rooms") })}
                  />
                </div>

                <Group label={t("days")}>
                  {residenceDayPresets.map((days) => (
                    <Chip
                      key={days}
                      active={pack.days === days}
                      onClick={() => set({ days })}
                    >
                      {t("daysOption", { days })}
                    </Chip>
                  ))}
                  <div className="w-full sm:max-w-60">
                    <Stepper
                      label={t("daysExact")}
                      value={pack.days}
                      min={residenceOffer.minDays}
                      max={365}
                      onChange={(days) => set({ days })}
                      less={t("less", { field: t("days") })}
                      more={t("more", { field: t("days") })}
                    />
                  </div>
                </Group>

                <label className="flex flex-col gap-2">
                  <span className="text-sm font-semibold">{t("month")}</span>
                  <select
                    value={pack.month}
                    onChange={(event) => set({ month: event.target.value })}
                    className="h-11 w-full rounded-xl border border-secondary/20 bg-white px-4 text-sm outline-none focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/25"
                  >
                    <option value="">{t("monthUnknown")}</option>
                    {months.map(({ value, label }) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                </label>

                <Group label={t("venue")}>
                  {[
                    "",
                    ...siteConfig.cloudbeds.properties.map(({ name }) => name),
                  ].map((venue) => (
                    <Chip
                      key={venue}
                      active={pack.venue === venue}
                      onClick={() => set({ venue })}
                    >
                      {venue || t("venueAny")}
                    </Chip>
                  ))}
                </Group>

                <Group label={t("breakfast")}>
                  <Chip
                    active={pack.breakfast}
                    onClick={() => set({ breakfast: true })}
                  >
                    {t("breakfastYes")}
                  </Chip>
                  <Chip
                    active={!pack.breakfast}
                    onClick={() => set({ breakfast: false })}
                  >
                    {t("breakfastNo")}
                  </Chip>
                </Group>

                <Group label={t("receipt")}>
                  <Chip
                    active={pack.invoice}
                    onClick={() => set({ invoice: true })}
                  >
                    {t("invoice")}
                  </Chip>
                  <Chip
                    active={!pack.invoice}
                    onClick={() => set({ invoice: false })}
                  >
                    {t("boleta")}
                  </Chip>
                </Group>

                <Group label={t("amenities")} hint={t("amenitiesHint")}>
                  {residenceAmenities.map(({ id, icon: Icon, label }) => {
                    const active = pack.amenities.includes(id);
                    return (
                      <Chip
                        key={id}
                        active={active}
                        onClick={() =>
                          set({
                            amenities: active
                              ? pack.amenities.filter((item) => item !== id)
                              : [...pack.amenities, id],
                          })
                        }
                      >
                        <Icon className="size-4" aria-hidden="true" />
                        {pick(label, locale)}
                      </Chip>
                    );
                  })}
                </Group>

                <label className="flex flex-col gap-2">
                  <span className="text-sm font-semibold">{t("notes")}</span>
                  <textarea
                    value={pack.notes}
                    onChange={(event) => set({ notes: event.target.value })}
                    rows={3}
                    maxLength={500}
                    placeholder={t("notesPlaceholder")}
                    className="w-full rounded-xl border border-secondary/20 bg-white p-4 text-sm outline-none placeholder:text-secondary/45 focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/25"
                  />
                </label>
              </div>

              <div className="border-t border-secondary/12 bg-accent px-5 py-4 sm:px-7">
                <p aria-live="polite" className="text-sm font-medium">
                  {t("summary", {
                    people: pack.people,
                    rooms: pack.rooms,
                    days: pack.days,
                    venue: venueLabel,
                  })}
                </p>
                <button
                  type="button"
                  onClick={() => setStep("contact")}
                  className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-3 rounded-lg bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  {t("submit")}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </button>
              </div>
            </>
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function Group({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold">
        {label}
        {hint ? (
          <span className="ml-2 font-normal text-secondary/65">{hint}</span>
        ) : null}
      </legend>
      <div className="mt-2 flex flex-wrap gap-2">{children}</div>
    </fieldset>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors duration-(--duration-fast) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none",
        active
          ? "border-secondary bg-secondary text-secondary-foreground"
          : "border-secondary/20 bg-white hover:border-primary",
      )}
    >
      {active ? <Check className="size-3.5" aria-hidden="true" /> : null}
      {children}
    </button>
  );
}

function Stepper({
  label,
  value,
  min,
  max,
  onChange,
  less,
  more,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
  less: string;
  more: string;
}) {
  const button =
    "grid size-11 cursor-pointer place-items-center rounded-lg hover:bg-accent focus-visible:outline-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-30";
  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm font-semibold">{label}</span>
      <div className="flex items-center justify-between rounded-xl border border-secondary/20 bg-white">
        <button
          type="button"
          aria-label={less}
          disabled={value <= min}
          onClick={() => onChange(value - 1)}
          className={button}
        >
          <Minus className="size-4" aria-hidden="true" />
        </button>
        <output className="text-lg font-semibold tabular-nums">{value}</output>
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
    </div>
  );
}
