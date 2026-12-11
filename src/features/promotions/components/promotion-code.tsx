"use client";

// Ticket con el código promocional y botón para copiarlo.
import { useState } from "react";
import { useTranslations } from "next-intl";
import { Check, Copy } from "lucide-react";

import styles from "./promotions.module.css";

export function PromotionCode({ code }: { code: string }) {
  const t = useTranslations("promotions.feature");
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Si el navegador rechaza el portapapeles, el código sigue visible para copiarlo a mano.
    }
  }

  return (
    <div className={styles.ticket}>
      <div className="min-w-0">
        <p className="text-[0.6rem] font-semibold tracking-[0.28em] text-secondary/55 uppercase">
          {t("codeLabel")}
        </p>
        <p className="mt-0.5 truncate font-mono text-base font-semibold tracking-[0.16em] text-secondary">
          {code}
        </p>
      </div>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? t("copiedAria") : t("copyAria", { code })}
        className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-secondary/20 px-3 py-1.5 text-[0.62rem] font-semibold tracking-[0.18em] text-secondary uppercase transition-colors duration-(--duration-normal) hover:border-secondary hover:bg-secondary hover:text-secondary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary motion-reduce:transition-none"
      >
        {copied ? (
          <Check className="size-3.5" strokeWidth={2.25} aria-hidden="true" />
        ) : (
          <Copy className="size-3.5" strokeWidth={2} aria-hidden="true" />
        )}
        <span aria-live="polite">{copied ? t("copied") : t("copy")}</span>
      </button>
    </div>
  );
}
