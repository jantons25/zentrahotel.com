"use client";

// Motor de reservas horizontal de Cloudbeds: barra grande del hero (`variant="hero"`)
// y versión compacta para el header (`variant="compact"`).
//
// Usa el web component <cb-multi-property-date-picker> de Immersive Experience 2.0:
// selector de sede + check-in / check-out + botón de búsqueda en una sola fila
// (`layout="horizontal"`), que redirige al Booking Engine de la propiedad elegida.
// El script se carga una vez en el layout raíz (`siteConfig.cloudbeds.loader`).
//
// El web component ya pinta su propia tarjeta blanca, por eso su contenedor aquí no
// lleva fondo ni sombra: duplicarlos dejaba un panel blanco alrededor del motor.
//
// El selector de sede lo dibuja el propio web component a partir del subdominio de la
// Organización (`sub-domain`). Cloudbeds solo lo entrega a los dominios permitidos, así
// que desde el primer momento se pinta una barra propia con el mismo aspecto —incluido
// su selector de sede— que apunta al Booking Engine de la propiedad elegida. El web
// component se monta oculto detrás y solo la reemplaza cuando confirma que cargó las
// sedes; si no lo logra (localhost, previews, dominio rechazado, script bloqueado), se
// desmonta y la barra propia se queda. El visitante nunca ve un motor bloqueado.
import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowRight, CalendarDays, MapPin, UsersRound } from "lucide-react";

import { siteConfig } from "@/config/site";
import {
  useCloudbedsEmbedStatus,
  useCloudbedsEmbedWatchdog,
} from "@/features/booking/lib/cloudbeds-embed-status";
import { propertyBookingUrl } from "@/lib/booking";
import { cn } from "@/lib/utils";

function toISODate(date: Date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

// Suma días a una fecha "YYYY-MM-DD" en hora local. `new Date("YYYY-MM-DD")` la leería
// como medianoche UTC, que en Lima (UTC-5) es el día anterior.
function shiftISODate(iso: string, days: number) {
  const [y, m, d] = iso.split("-").map(Number);
  return toISODate(new Date(y, m - 1, d + days));
}

const noopSubscribe = () => () => {};

// "Hoy" según el reloj del visitante. En el servidor y durante la hidratación vale "":
// el servidor corre en UTC y, de 7 p. m. a medianoche en Lima, ya va un día adelante,
// lo que desalineaba el HTML del servidor con el del navegador (error #418 de React).
function useToday() {
  return React.useSyncExternalStore(
    noopSubscribe,
    () => toISODate(new Date()),
    () => "",
  );
}

const { cloudbeds } = siteConfig;

// Orden del selector de sedes. Se envía solo cuando TODAS las propiedades tienen
// código: una lista parcial en `property-order` dejaría fuera del desplegable a las
// sedes que faltan, y es preferible el orden por defecto de Cloudbeds.
const propertyOrder = cloudbeds.properties.every((property) => property.code)
  ? cloudbeds.properties.map((property) => property.code).join(";")
  : "";

type SearchBarVariant = "hero" | "compact";

interface CloudbedsSearchBarProps {
  /**
   * Fija el motor a una sola propiedad (páginas de sede): en vez del selector de
   * sedes se pinta el nombre de la sede y se reserva siempre contra su código.
   */
  property?: { code: string; name: string };
  /** `hero` (por defecto): barra grande. `compact`: una píldora de 44 px para el header. */
  variant?: SearchBarVariant;
}

export function CloudbedsSearchBar({
  property,
  variant = "hero",
}: CloudbedsSearchBarProps = {}) {
  const t = useTranslations("home.searchBar");
  const locale = useLocale();
  const embedStatus = useCloudbedsEmbedStatus();
  const embedRef = React.useRef<HTMLDivElement>(null);

  // Con sede fija se usa siempre la barra propia: el web component de Organización
  // lista todas las propiedades y no admite restringirlo a una sola.
  const mountEmbed =
    !property && Boolean(cloudbeds.orgSubdomain) && embedStatus !== "failed";
  const embedReady = mountEmbed && embedStatus === "ready";
  useCloudbedsEmbedWatchdog(embedRef, mountEmbed);

  // Al presionar una sede, el campo de Cloudbeds pierde el foco y cierra la lista antes
  // de que se suelte el botón: el clic no llega a la opción (en escritorio no se podía
  // elegir sede). Anular el `mousedown` dentro de la lista mantiene el foco en el campo
  // y deja que el clic seleccione. En táctil no aplica: el foco cambia tras el toque.
  React.useEffect(() => {
    const container = embedRef.current;
    if (!mountEmbed || !container) return;
    const keepFocus = (event: MouseEvent) => {
      if (
        event.target instanceof Element &&
        event.target.closest('[role="listbox"]')
      ) {
        event.preventDefault();
      }
    };
    container.addEventListener("mousedown", keepFocus, true);
    return () => container.removeEventListener("mousedown", keepFocus, true);
  }, [mountEmbed]);

  const embed = mountEmbed ? (
    <div
      ref={embedRef}
      // Mientras no confirma que cargó las sedes, queda montado pero invisible e inerte
      // encima de la barra propia (mismo ancho, para que Cloudbeds calcule su diseño).
      aria-hidden={!embedReady || undefined}
      inert={!embedReady}
      className={cn(
        "cb-embed",
        variant === "compact" && "cb-embed--compact",
        !embedReady && "pointer-events-none invisible absolute inset-x-0 top-0",
      )}
    >
      <cb-multi-property-date-picker
        sub-domain={cloudbeds.orgSubdomain}
        layout="horizontal"
        button-label={t("submit")}
        lang={locale}
        currency={cloudbeds.currency}
        open-in-new-tab="true"
        class-name="zentra-date-picker"
        {...(propertyOrder ? { "property-order": propertyOrder } : {})}
      />
    </div>
  ) : null;

  // El web component conserva su posición en el árbol al pasar de oculto a visible:
  // así React no lo desmonta y Cloudbeds no vuelve a cargar.
  const content = (
    <div className="relative">
      {!embedReady && <FallbackSearchBar locked={property} variant={variant} />}
      {embed}
    </div>
  );

  // La barra del hero queda marcada para que el header sepa cuándo salió de pantalla.
  return variant === "hero" ? (
    <div data-booking-search="">{content}</div>
  ) : (
    content
  );
}

// Barra horizontal propia (fechas + huéspedes + buscar) con los mismos tokens de
// marca. Redirige al Booking Engine con los parámetros ya prellenados.
function FallbackSearchBar({
  locked,
  variant,
}: {
  locked?: { code: string; name: string };
  variant: SearchBarVariant;
}) {
  const t = useTranslations("home.searchBar");

  const today = useToday();
  // Las tres sedes ya tienen código de propiedad. La guarda se mantiene para que una
  // sede nueva sin código se liste inhabilitada en vez de romper la redirección.
  const [property, setProperty] = React.useState<string>(
    () =>
      locked?.code ??
      cloudbeds.properties.find((item) => item.code)?.code ??
      "",
  );
  // Fechas por defecto (mañana → +3 días) derivadas de `today`; solo se guardan en
  // estado cuando el visitante las cambia.
  const [checkinChoice, setCheckinChoice] = React.useState<string | null>(null);
  const [checkoutChoice, setCheckoutChoice] = React.useState<string | null>(
    null,
  );
  const [adults, setAdults] = React.useState("2");

  const checkin = checkinChoice ?? (today ? shiftISODate(today, 1) : "");
  const checkout = checkoutChoice ?? (today ? shiftISODate(today, 3) : "");
  const checkoutMin = checkin ? shiftISODate(checkin, 1) : "";

  // Adelanta el checkout si el nuevo checkin lo dejaría en el pasado.
  // Las fechas "YYYY-MM-DD" se comparan bien como texto.
  const handleCheckinChange = (value: string) => {
    setCheckinChoice(value);
    if (value && checkout <= value) {
      setCheckoutChoice(shiftISODate(value, 1));
    }
  };
  const setCheckout = setCheckoutChoice;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const url = new URL(
      property ? propertyBookingUrl(property) : siteConfig.bookingUrl,
    );
    url.searchParams.set("checkin", checkin);
    url.searchParams.set("checkout", checkout);
    url.searchParams.set("adults", adults);
    url.searchParams.set("rooms", "1");
    url.searchParams.set("kids", "0");
    window.open(url.toString(), "_blank", "noopener,noreferrer");
  };

  if (variant === "compact") {
    const field =
      "flex h-9 min-w-0 items-center gap-2 rounded-full px-3 transition-colors duration-(--duration-normal) focus-within:bg-secondary/8 hover:bg-secondary/5 motion-reduce:transition-none";
    const divider = (
      <span className="h-5 w-px shrink-0 bg-secondary/15" aria-hidden="true" />
    );

    return (
      <form
        onSubmit={handleSubmit}
        aria-label={t("aria")}
        className="mx-auto flex h-11 w-fit max-w-full items-center gap-0.5 rounded-full bg-white/95 p-1 pl-1.5 text-secondary shadow-[0_10px_30px_rgba(0,0,0,0.22)]"
      >
        <label className={cn(field, "max-w-[11rem]")}>
          <MapPin
            className="hidden size-3.5 shrink-0 text-secondary/60 xl:block"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          {locked ? (
            <span className="truncate text-[0.8rem] font-semibold">
              {locked.name}
            </span>
          ) : (
            <select
              value={property}
              onChange={(e) => setProperty(e.target.value)}
              aria-label={t("venueAria")}
              className="min-w-0 bg-transparent text-[0.8rem] font-semibold outline-none"
            >
              {cloudbeds.properties.map(({ code, name }) => (
                <option key={name} value={code} disabled={!code}>
                  {code ? name : `${name} ${t("venueSoon")}`}
                </option>
              ))}
            </select>
          )}
        </label>
        {divider}
        <label className={field}>
          <CalendarDays
            className="size-3.5 shrink-0 text-secondary/60"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <input
            type="date"
            required
            min={today}
            value={checkin}
            onChange={(e) => handleCheckinChange(e.target.value)}
            aria-label={t("checkIn")}
            className="min-w-0 bg-transparent text-[0.8rem] font-semibold outline-none"
          />
        </label>
        <ArrowRight
          className="hidden size-3.5 shrink-0 text-secondary/40 xl:block"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <label className={field}>
          <input
            type="date"
            required
            min={checkoutMin}
            value={checkout}
            onChange={(e) => setCheckout(e.target.value)}
            aria-label={t("checkOut")}
            className="min-w-0 bg-transparent text-[0.8rem] font-semibold outline-none"
          />
        </label>
        <button
          type="submit"
          className="ml-1 inline-flex h-9 shrink-0 items-center gap-2 rounded-full bg-primary px-3.5 text-[0.68rem] font-semibold tracking-[0.16em] text-primary-foreground uppercase transition-colors duration-(--duration-normal) hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none xl:px-5"
        >
          {/* Entre 1024 y 1280 px solo cabe la flecha: el texto queda para lectores. */}
          <span className="sr-only xl:not-sr-only">{t("submit")}</span>
          <ArrowRight className="size-3.5" strokeWidth={2} aria-hidden="true" />
        </button>
      </form>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-label={t("aria")}
      className="flex flex-col gap-2.5 rounded-[1.5rem] border border-white/25 bg-white/95 p-3 text-secondary shadow-[0_24px_60px_rgba(0,0,0,0.32)] backdrop-blur-xl sm:p-4 lg:flex-row lg:items-stretch lg:gap-3"
    >
      <label className="flex flex-1 items-center gap-3 rounded-2xl border border-secondary/15 bg-white px-4 py-2.5 transition-colors duration-(--duration-normal) focus-within:border-secondary/35 hover:border-secondary/30 motion-reduce:transition-none lg:max-w-[15rem]">
        <MapPin
          className="size-4 shrink-0 text-secondary/60"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-[0.58rem] font-semibold tracking-[0.22em] text-secondary/60 uppercase">
            {t("venue")}
          </span>
          {locked ? (
            <span className="truncate text-sm font-semibold text-secondary">
              {locked.name}
            </span>
          ) : (
            <select
              value={property}
              onChange={(e) => setProperty(e.target.value)}
              aria-label={t("venueAria")}
              className="bg-transparent text-sm font-semibold text-secondary outline-none"
            >
              {cloudbeds.properties.map(({ code, name }) => (
                <option key={name} value={code} disabled={!code}>
                  {code ? name : `${name} ${t("venueSoon")}`}
                </option>
              ))}
            </select>
          )}
        </span>
      </label>

      <label className="flex flex-1 items-center gap-3 rounded-2xl border border-secondary/15 bg-white px-4 py-2.5 transition-colors duration-(--duration-normal) focus-within:border-secondary/35 hover:border-secondary/30 motion-reduce:transition-none">
        <CalendarDays
          className="size-4 shrink-0 text-secondary/60"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-[0.58rem] font-semibold tracking-[0.22em] text-secondary/60 uppercase">
            {t("checkIn")}
          </span>
          <input
            type="date"
            required
            min={today}
            value={checkin}
            onChange={(e) => handleCheckinChange(e.target.value)}
            className="bg-transparent text-sm font-semibold text-secondary outline-none"
          />
        </span>
      </label>

      <label className="flex flex-1 items-center gap-3 rounded-2xl border border-secondary/15 bg-white px-4 py-2.5 transition-colors duration-(--duration-normal) focus-within:border-secondary/35 hover:border-secondary/30 motion-reduce:transition-none">
        <CalendarDays
          className="size-4 shrink-0 text-secondary/60"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-[0.58rem] font-semibold tracking-[0.22em] text-secondary/60 uppercase">
            {t("checkOut")}
          </span>
          <input
            type="date"
            required
            min={checkoutMin}
            value={checkout}
            onChange={(e) => setCheckout(e.target.value)}
            className="bg-transparent text-sm font-semibold text-secondary outline-none"
          />
        </span>
      </label>

      <label className="flex flex-1 items-center gap-3 rounded-2xl border border-secondary/15 bg-white px-4 py-2.5 transition-colors duration-(--duration-normal) focus-within:border-secondary/35 hover:border-secondary/30 motion-reduce:transition-none lg:max-w-[13rem]">
        <UsersRound
          className="size-4 shrink-0 text-secondary/60"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-[0.58rem] font-semibold tracking-[0.22em] text-secondary/60 uppercase">
            {t("guests")}
          </span>
          <select
            value={adults}
            onChange={(e) => setAdults(e.target.value)}
            aria-label={t("guestsAria")}
            className="bg-transparent text-sm font-semibold text-secondary outline-none"
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>
                {t("adult", { n })}
              </option>
            ))}
          </select>
        </span>
      </label>

      <button
        type="submit"
        className="group inline-flex shrink-0 items-center justify-center gap-2.5 rounded-2xl bg-primary px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-primary-foreground uppercase transition-transform duration-(--duration-normal) hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none motion-reduce:hover:translate-y-0 lg:px-8"
      >
        {t("submit")}
        <ArrowRight
          className="size-4 transition-transform duration-(--duration-normal) group-hover:translate-x-1 motion-reduce:transition-none"
          strokeWidth={2}
          aria-hidden="true"
        />
      </button>
    </form>
  );
}
