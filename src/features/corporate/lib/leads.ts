// Envía la solicitud para que quede registrada y se avise por correo (ver
// docs/solicitudes-hoja.md).
export interface ResidenceLead {
  origin: "formulario" | "paquete";
  name: string;
  company: string;
  phone: string;
  email: string;
  detail: string;
  /** Idioma del correo de confirmación. */
  locale: string;
  website?: string;
}

/** Devuelve `true` solo si quedó registrada. */
export async function saveResidenceLead(lead: ResidenceLead) {
  try {
    const response = await fetch("/api/solicitudes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
      keepalive: true,
      signal: AbortSignal.timeout(25_000),
    });
    return response.ok;
  } catch {
    return false;
  }
}
