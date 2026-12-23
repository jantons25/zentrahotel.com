"use client";

// Solicitud de propuesta Residence: pocos datos, validados con Zod, que se guardan y se
// pueden enviar a Clara.
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale, useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { ArrowUpRight, User2 } from "lucide-react";
import { z } from "zod";

import { ClaraHandoff } from "@/features/corporate/components/clara-handoff";
import { RequestReceived } from "@/features/corporate/components/request-received";
import {
  residenceArrivalMonths,
  residencePeopleRanges,
} from "@/features/corporate/data/corporate";
import { trackResidence } from "@/features/corporate/lib/clara";
import { saveResidenceLead } from "@/features/corporate/lib/leads";
import { pick } from "@/lib/i18n-pick";

export const INPUT_CLASS =
  "h-11 w-full rounded-xl border border-secondary/20 bg-white px-4 text-sm text-secondary transition-colors duration-(--duration-fast) outline-none focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/25 aria-invalid:border-destructive aria-invalid:ring-4 aria-invalid:ring-destructive/20";

export function CorporateForm() {
  const t = useTranslations("corporate.form");
  const tReceived = useTranslations("corporate.received");
  const locale = useLocale();
  const [result, setResult] = useState<{
    message: string;
    saved: boolean;
    name: string;
    phone: string;
    email: string;
  } | null>(null);
  const [lastSaved, setLastSaved] = useState<string | null>(null);

  const schema = z.object({
    name: z.string().trim().min(2, t("errorName")),
    company: z.string().trim().min(2, t("errorCompany")),
    phone: z.string().trim().min(6, t("errorPhone")),
    email: z.email(t("errorEmail")),
    people: z.string(),
    month: z.string(),
    need: z.string(),
    website: z.string(),
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      company: "",
      phone: "",
      email: "",
      people: "",
      month: "",
      need: "",
      website: "",
    },
  });

  const months = residenceArrivalMonths(locale);

  const onSubmit = handleSubmit(async (values) => {
    const month = months.find(({ value }) => value === values.month)?.label;
    const detail = [
      ...(values.people ? [`• ${t("linePeople")}: ${values.people}`] : []),
      ...(month ? [`• ${t("lineMonth")}: ${month}`] : []),
      ...(values.need.trim()
        ? [`• ${t("lineNeed")}: ${values.need.trim()}`]
        : []),
    ];
    const message = [
      t("messageLead"),
      "",
      `• ${t("labelName")}: ${values.name}`,
      `• ${t("labelCompany")}: ${values.company}`,
      `• ${t("labelPhone")}: ${values.phone}`,
      `• ${t("labelEmail")}: ${values.email}`,
      ...detail,
    ].join("\n");

    // Si vuelve a enviar lo mismo, no se guarda dos veces.
    let saved = lastSaved === message;
    if (!saved) {
      saved = await saveResidenceLead({
        origin: "formulario",
        name: values.name,
        company: values.company,
        phone: values.phone,
        email: values.email,
        detail: detail.join("\n"),
        locale,
        website: values.website,
      });
      if (saved) {
        setLastSaved(message);
        trackResidence("residence_proposal_request");
      }
    }
    const { name, phone, email } = values;
    setResult({ message, saved, name, phone, email });
  });

  // El formulario queda montado (oculto) para poder volver a editarlo sin perder datos.
  return (
    <>
      {result?.saved ? (
        // Centrada en la card, que mide lo mismo que las opciones de al lado.
        <div className="my-auto py-6">
          <RequestReceived
            name={result.name}
            phone={result.phone}
            email={result.email}
            actionLabel={tReceived("again")}
            onAction={() => {
              reset();
              setResult(null);
            }}
          />
        </div>
      ) : result ? (
        <ClaraHandoff
          message={result.message}
          event="residence_proposal_request"
          onBack={() => setResult(null)}
        />
      ) : null}
      <form
        onSubmit={onSubmit}
        noValidate
        aria-labelledby="convenio-form-titulo"
        className={result ? "hidden" : "flex flex-1 flex-col gap-4"}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field
            label={t("labelName")}
            htmlFor="corp-name"
            error={errors.name?.message}
          >
            <input
              id="corp-name"
              type="text"
              autoComplete="name"
              aria-invalid={Boolean(errors.name)}
              className={INPUT_CLASS}
              {...register("name")}
            />
          </Field>
          <Field
            label={t("labelCompany")}
            htmlFor="corp-company"
            error={errors.company?.message}
          >
            <input
              id="corp-company"
              type="text"
              autoComplete="organization"
              aria-invalid={Boolean(errors.company)}
              className={INPUT_CLASS}
              {...register("company")}
            />
          </Field>
          <Field
            label={t("labelPhone")}
            htmlFor="corp-phone"
            error={errors.phone?.message}
          >
            <input
              id="corp-phone"
              type="tel"
              autoComplete="tel"
              aria-invalid={Boolean(errors.phone)}
              className={INPUT_CLASS}
              {...register("phone")}
            />
          </Field>
          <Field
            label={t("labelEmail")}
            htmlFor="corp-email"
            error={errors.email?.message}
          >
            <input
              id="corp-email"
              type="email"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              className={INPUT_CLASS}
              {...register("email")}
            />
          </Field>
          <Field label={t("labelPeople")} htmlFor="corp-people">
            <select
              id="corp-people"
              className={INPUT_CLASS}
              {...register("people")}
            >
              <option value="">{t("unknown")}</option>
              {residencePeopleRanges.map((range) => (
                <option key={range.es} value={pick(range, locale)}>
                  {pick(range, locale)}
                </option>
              ))}
            </select>
          </Field>
          <Field label={t("labelMonth")} htmlFor="corp-month">
            <select
              id="corp-month"
              className={INPUT_CLASS}
              {...register("month")}
            >
              <option value="">{t("unknown")}</option>
              {months.map(({ value, label }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </Field>
        </div>
        {/* Se estira si las opciones de al lado son más altas que el formulario. */}
        <Field label={t("labelNeed")} htmlFor="corp-need" className="flex-1">
          <textarea
            id="corp-need"
            rows={3}
            maxLength={500}
            className={`${INPUT_CLASS} h-auto flex-1 py-3`}
            {...register("need")}
          />
        </Field>

        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
          {...register("website")}
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 inline-flex cursor-pointer items-center justify-center gap-3 rounded-lg bg-secondary px-6 py-3.5 text-sm font-semibold text-secondary-foreground transition-transform duration-(--duration-normal) hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary motion-reduce:transition-none motion-reduce:hover:translate-y-0 disabled:cursor-wait disabled:opacity-60"
        >
          {isSubmitting ? t("sending") : t("submit")}
          <ArrowUpRight className="size-4" strokeWidth={2} aria-hidden="true" />
        </button>

        <p className="text-xs leading-relaxed text-secondary/70">{t("hint")}</p>
      </form>
    </>
  );
}

function Field({
  label,
  htmlFor,
  error,
  className,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${className ?? ""}`}>
      <label htmlFor={htmlFor} className="text-sm font-semibold text-secondary">
        {label}
      </label>
      {children}
      {error ? (
        <p role="alert" className="text-xs text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function CorporateFormAside() {
  const t = useTranslations("corporate.form.aside");
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-start gap-3">
        <span
          className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground shadow-card"
          aria-hidden="true"
        >
          <User2 className="size-5" strokeWidth={1.75} />
        </span>
        <p className="mt-1 font-[family-name:var(--font-corporate-display)] text-2xl leading-tight text-balance text-secondary sm:text-[1.75rem]">
          {t("title")}
        </p>
      </div>

      <p className="text-sm leading-relaxed text-muted-foreground">
        {t("lead")}
      </p>
      <p className="text-sm font-semibold text-secondary">{t("conditions")}</p>
    </div>
  );
}
