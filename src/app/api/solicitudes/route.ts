// Registra las solicitudes de Residence. Un Apps Script las anota en la hoja de Google y
// envía los correos; su dirección va en SOLICITUDES_SHEET_URL (docs/solicitudes-hoja.md).
import { z } from "zod";

const text = (max: number) => z.string().trim().max(max);

const leadSchema = z.object({
  origin: z.enum(["formulario", "paquete"]),
  name: text(120).min(2),
  company: text(120),
  phone: text(40).min(6),
  email: text(160),
  detail: text(2000),
  locale: z.enum(["es", "en"]).catch("es"),
  /** Campo trampa: las personas no lo ven; si llega lleno es un bot. */
  website: text(200).optional(),
});

export async function POST(request: Request) {
  const parsed = leadSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ ok: false }, { status: 400 });

  const { website, ...lead } = parsed.data;
  if (website) return Response.json({ ok: true });

  const url = process.env.SOLICITUDES_SHEET_URL;
  if (!url) return Response.json({ ok: false }, { status: 503 });

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(20_000),
    });
    // Apps Script responde 200 incluso con errores: se confirma con su "ok".
    const result = (await response.json()) as { ok?: boolean };
    if (result.ok !== true) throw new Error(`respuesta ${response.status}`);
  } catch (error) {
    console.error("No se pudo guardar la solicitud:", error);
    return Response.json({ ok: false }, { status: 502 });
  }
  return Response.json({ ok: true });
}
