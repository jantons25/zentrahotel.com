// Datos visibles de un tipo de habitación (capacidad, camas, vista y clima), ya
// traducidos. Los usan la ficha (modal) y la línea de servicios de la galería.
import type { VenueIconKey, VenueRoomType } from "@/features/venues/types";
import { pick } from "@/lib/i18n-pick";

/** `t` del namespace `venuePage`. */
type Translate = (key: string, values?: Record<string, string | number>) => string;

const CLIMATE_KEYS = {
  fan: "fan",
  ac: "ac",
  "fan-some-ac": "fanSomeAc",
} as const satisfies Record<VenueRoomType["climate"], string>;

export function roomFacts(room: VenueRoomType, t: Translate, locale: string) {
  const facts: { icon: VenueIconKey; label: string }[] = [
    { icon: "users", label: t("room.capacity", { count: room.capacity }) },
  ];
  if (room.beds) facts.push({ icon: "bed", label: pick(room.beds, locale) });
  facts.push({
    icon: room.view === "street" ? "street" : "window",
    label: t(`room.view.${room.view}`),
  });
  facts.push({
    icon: room.climate === "ac" ? "ac" : "fan",
    label: t(`room.climate.${CLIMATE_KEYS[room.climate]}`),
  });
  return facts;
}
