"use client";

// Pantalla final cuando la solicitud ya quedó registrada: la persona no tiene que enviar
// nada. Hablar con Clara queda como opción.
import { useTranslations } from "next-intl";
import { Check } from "lucide-react";

import { openClaraChat } from "@/features/corporate/lib/clara";

export function RequestReceived({
  name,
  phone,
  email,
  actionLabel,
  onAction,
  onAskClara,
}: {
  name: string;
  phone: string;
  email: string;
  /** Botón principal: cerrar el armador o empezar otra solicitud. */
  actionLabel: string;
  onAction: () => void;
  /** Para cerrar el modal que tapa el chat. */
  onAskClara?: () => void;
}) {
  const t = useTranslations("corporate.received");

  return (
    <div
      role="status"
      className="flex flex-col items-center gap-4 text-center text-secondary"
    >
      <span
        className="grid size-16 place-items-center rounded-full bg-(--residence-sage)"
        aria-hidden="true"
      >
        <Check className="size-8" strokeWidth={2} />
      </span>
      <p className="font-[family-name:var(--font-corporate-display)] text-3xl leading-tight text-balance">
        {t("title")}
      </p>
      <p className="max-w-sm text-base leading-relaxed">
        {t("lead", { name: name.trim().split(/\s+/)[0], phone: phone.trim() })}
      </p>
      {email.trim() ? (
        <p className="max-w-sm text-sm leading-relaxed text-secondary/70">
          {t("email", { email: email.trim() })}
        </p>
      ) : null}

      <button
        type="button"
        onClick={onAction}
        className="mt-2 min-h-12 w-full cursor-pointer rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        {actionLabel}
      </button>
      <p className="text-sm">
        {t("question")}{" "}
        <button
          type="button"
          onClick={() => {
            onAskClara?.();
            openClaraChat();
          }}
          className="cursor-pointer font-semibold underline underline-offset-4 hover:decoration-primary"
        >
          {t("askClara")}
        </button>
      </p>
    </div>
  );
}
