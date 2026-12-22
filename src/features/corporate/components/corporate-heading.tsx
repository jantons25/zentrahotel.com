// Encabezado compartido de las secciones de Residence: título y texto de entrada.
interface CorporateHeadingProps {
  id: string;
  title: string;
  lead?: string;
  /** Texto claro, para secciones con fondo oscuro. */
  dark?: boolean;
  center?: boolean;
}

export function CorporateHeading({
  id,
  title,
  lead,
  dark = false,
  center = false,
}: CorporateHeadingProps) {
  return (
    <header
      data-reveal=""
      className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}
    >
      <h2
        id={id}
        className={`font-[family-name:var(--font-corporate-display)] text-[clamp(2.1rem,4.4vw,3.5rem)] leading-[1.08] text-balance ${dark ? "text-white" : "text-secondary"}`}
      >
        {title}
      </h2>
      {lead ? (
        <p
          className={`mt-5 max-w-xl text-base leading-relaxed ${center ? "mx-auto" : ""} ${dark ? "text-white/85" : "text-secondary/80"}`}
        >
          {lead}
        </p>
      ) : null}
    </header>
  );
}
