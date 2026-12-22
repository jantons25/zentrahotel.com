"use client";

// Animaciones de entrada de la landing Residence. Los elementos con `data-reveal`
// suben con un fundido y las fotos de `data-reveal="image"` crecen despacio, una sola vez,
// al entrar en pantalla. El HTML llega visible: solo se oculta lo que todavía
// está por debajo de la pantalla, así que sin JavaScript no falta nada.
import * as React from "react";
import { useLocale } from "next-intl";

import { cn } from "@/lib/utils";

import styles from "./corporate.module.css";

export function ResidenceMotion({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const ref = React.useRef<HTMLDivElement>(null);
  const locale = useLocale();

  React.useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const waiting = [
      ...root.querySelectorAll<HTMLElement>("[data-reveal]"),
    ].filter(
      (node) =>
        node.dataset.reveal === "image" ||
        node.getBoundingClientRect().top > window.innerHeight,
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          (target as HTMLElement).dataset.motion = "in";
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    for (const node of waiting) {
      node.dataset.motion = "wait";
      observer.observe(node);
    }
    return () => {
      observer.disconnect();
      for (const node of waiting) delete node.dataset.motion;
    };
  }, [locale]);

  return <div ref={ref} className={cn(styles.motion, className)} {...props} />;
}
