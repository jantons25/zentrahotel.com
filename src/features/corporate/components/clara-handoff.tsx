"use client";

// Último paso del formulario y del armador de paquetes: copia el pedido y abre el chat
// de Clara para que la persona lo pegue y lo envíe. Si la solicitud ya quedó guardada,
// ese envío es opcional.
import * as React from "react";
import { useTranslations } from "next-intl";
import { Check, Copy } from "lucide-react";

import { openClaraChat, trackResidence } from "@/features/corporate/lib/clara";

export function ClaraHandoff({
  message,
  event,
  saved,
  onCopied,
  onBack,
}: {
  message: string;
  /** Evento de Google que cuenta el pedido. */
  event: string;
  /** La solicitud ya se guardó (y ya se contó el evento). */
  saved: boolean;
  /** Para cerrar el modal que tapa el chat. */
  onCopied?: () => void;
  onBack: () => void;
}) {
  const t = useTranslations("corporate.handoff");
  const [copied, setCopied] = React.useState<boolean | null>(null);
  const textRef = React.useRef<HTMLTextAreaElement>(null);

  const failed = () => {
    setCopied(false);
    textRef.current?.select();
  };

  const send = () => {
    // La copia se pide antes de abrir el chat, que se lleva el foco.
    const copy = navigator.clipboard?.writeText(message);
    if (!saved) trackResidence(event);
    openClaraChat();

    if (!copy) return failed();
    copy.then(() => {
      setCopied(true);
      onCopied?.();
    }, failed);
  };

  return (
    <div className="flex flex-col gap-4 text-secondary">
      <div>
        <p className="font-[family-name:var(--font-corporate-display)] text-2xl leading-tight">
          {saved ? t("savedTitle") : t("title")}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-secondary/80">
          {saved ? t("savedLead") : t("lead")}
        </p>
      </div>

      <textarea
        ref={textRef}
        readOnly
        value={message}
        rows={Math.min(12, message.split("\n").length + 1)}
        aria-label={t("messageAria")}
        className="w-full resize-none rounded-xl border border-secondary/20 bg-white p-4 text-sm leading-relaxed outline-none focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/25"
      />

      <button
        type="button"
        onClick={send}
        className="inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-lg bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-transform duration-(--duration-normal) hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none motion-reduce:hover:translate-y-0"
      >
        {copied ? (
          <Check className="size-4" aria-hidden="true" />
        ) : (
          <Copy className="size-4" aria-hidden="true" />
        )}
        {t("send")}
      </button>

      <p role="status" className="text-center text-sm font-medium">
        {copied === null ? "" : copied ? t("copied") : t("copyFailed")}
      </p>

      <button
        type="button"
        onClick={onBack}
        className="cursor-pointer self-center text-sm font-semibold underline underline-offset-4 hover:decoration-primary"
      >
        {t("back")}
      </button>
    </div>
  );
}
