"use client";

// Enlace al inicio para componentes de servidor (p. ej. el pie de página): si ya se
// está en el inicio, sube al tope en vez de no hacer nada (ver `scrollToTopOnHome`).
import type * as React from "react";

import { Link, usePathname } from "@/i18n/navigation";
import { scrollToTopOnHome } from "@/lib/scroll-home";

export function HomeLink(
  props: Omit<React.ComponentProps<typeof Link>, "href" | "onClick">,
) {
  const pathname = usePathname();

  return (
    <Link
      {...props}
      href="/"
      onClick={(event) => scrollToTopOnHome(event, pathname)}
    />
  );
}
