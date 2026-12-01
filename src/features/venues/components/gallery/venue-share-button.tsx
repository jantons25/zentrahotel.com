"use client";

// "Compartir": abre el menú de compartir del sistema (celular) y, si no existe,
// copia el enlace de la página al portapapeles. Va sobre la franja oscura de la galería.
import * as React from "react";
import { Check, Share } from "lucide-react";

export function VenueShareButton({
  title,
  labels,
}: {
  title: string;
  labels: { share: string; copied: string };
}) {
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2500);
    return () => clearTimeout(timer);
  }, [copied]);

  const share = async () => {
    const url = window.location.href.split("#")[0];
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch {
        // El usuario cerró el menú: no hay nada que hacer.
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      // Sin permiso de portapapeles: el enlace sigue en la barra del navegador.
    }
  };

  return (
    <button
      type="button"
      onClick={share}
      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm font-semibold text-white transition-colors duration-(--duration-normal) hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
    >
      {copied ? (
        <Check className="size-4" strokeWidth={2} aria-hidden="true" />
      ) : (
        <Share className="size-4" strokeWidth={1.75} aria-hidden="true" />
      )}
      <span aria-live="polite">{copied ? labels.copied : labels.share}</span>
    </button>
  );
}
