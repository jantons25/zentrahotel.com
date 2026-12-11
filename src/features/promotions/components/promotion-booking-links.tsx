"use client";

// Un botón por sede: abre su motor de Cloudbeds con la primera llegada válida y el
// código ya aplicado. El enlace llega armado desde el servidor; al hacer clic se
// recalcula con la fecha de hoy, por si la página quedó en caché de un día anterior.
import { ArrowUpRight } from "lucide-react";

import { promotionBookingUrl } from "@/features/promotions/lib/booking-url";
import { limaToday } from "@/features/promotions/lib/stay-dates";
import type { Promotion, PromotionSede } from "@/features/promotions/types";

interface PromotionBookingLinksProps {
  promotion: Pick<Promotion, "code" | "window" | "nights">;
  links: { sede: PromotionSede; label: string; href: string; aria: string }[];
}

export function PromotionBookingLinks({
  promotion,
  links,
}: PromotionBookingLinksProps) {
  return (
    <ul className="flex flex-wrap gap-2">
      {links.map((link) => (
        <li key={link.sede}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.aria}
            onClick={(event) => {
              const fresh = promotionBookingUrl(promotion, link.sede, limaToday());
              if (fresh) event.currentTarget.href = fresh;
            }}
            className="group/sede inline-flex h-11 items-center gap-2 rounded-full border border-secondary/20 bg-white pr-4 pl-5 text-sm font-semibold text-secondary transition-colors duration-(--duration-normal) hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary motion-reduce:transition-none"
          >
            {link.label}
            <ArrowUpRight
              className="size-4 transition-transform duration-(--duration-normal) group-hover/sede:translate-x-0.5 group-hover/sede:-translate-y-0.5 motion-reduce:transition-none"
              strokeWidth={2}
              aria-hidden="true"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}
