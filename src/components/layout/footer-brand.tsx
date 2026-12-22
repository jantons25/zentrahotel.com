"use client";

// Nombre de marca del pie: "Zentra Residence" en su landing y el del hotel en el resto.
import { siteConfig } from "@/config/site";
import { usePathname } from "@/i18n/navigation";

export function FooterBrand() {
  const name =
    usePathname() === "/empresa" ? siteConfig.residenceName : siteConfig.name;
  const [first, ...rest] = name.split(" ");

  return (
    <>
      {first}{" "}
      <span className="font-normal text-primary italic">{rest.join(" ")}.</span>
    </>
  );
}
