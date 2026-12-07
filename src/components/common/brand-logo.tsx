"use client";

// Logotipo oficial del hotel; conserva la tipografía original al ser imagen de marca.
// Lleva siempre al inicio en la misma pestaña (si ya se está en él, sube al tope).
import Image from "next/image";

import { siteConfig } from "@/config/site";
import { Link, usePathname } from "@/i18n/navigation";
import { scrollToTopOnHome } from "@/lib/scroll-home";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  priority?: boolean;
}

export function BrandLogo({ className, priority = false }: BrandLogoProps) {
  const pathname = usePathname();

  return (
    <Link
      href="/"
      onClick={(event) => scrollToTopOnHome(event, pathname)}
      aria-label={`${siteConfig.name} — ir al inicio`}
      className={cn("inline-flex shrink-0 items-center", className)}
    >
      <Image
        src="/images/logo-zentra.png"
        alt={`Logotipo de ${siteConfig.name}`}
        width={640}
        height={276}
        priority={priority}
        className="h-12 w-auto md:h-14"
      />
    </Link>
  );
}
