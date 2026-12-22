// Guarda la solicitud antes de pasar a Clara, para no perderla si la persona no llega a
// enviar el mensaje en el chat.
export interface ResidenceLead {
  origin: "formulario" | "paquete";
  name: string;
  company: string;
  phone: string;
  email: string;
  detail: string;
  website?: string;
}

/** Devuelve `true` solo si quedó guardada. */
export async function saveResidenceLead(lead: ResidenceLead) {
  try {
    const response = await fetch("/api/solicitudes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
      keepalive: true,
      signal: AbortSignal.timeout(10_000),
    });
    return response.ok;
  } catch {
    return false;
  }
}
