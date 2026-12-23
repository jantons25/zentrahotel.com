// Registro de clientes de Zentra Residence. Este código va dentro de la hoja de Google
// (Extensiones → Apps Script). Guía: docs/solicitudes-hoja.md

/**
 * A quién se le avisa de cada solicitud (varios, separados por comas). Vacío: a la cuenta
 * que publica el script. El repositorio es público: no subir aquí direcciones.
 */
const CORREO_EQUIPO = "";

const COLUMNAS = [
  "Fecha",
  "Origen",
  "Nombre",
  "Empresa",
  "Teléfono",
  "Correo",
  "Pedido",
  "Estado",
  "Notas",
];
const ANCHOS = [130, 130, 170, 170, 110, 200, 340, 110, 240];
const ESTADOS = ["Nuevo", "Contactado", "Cotizado", "Confirmado", "Descartado"];
const ORIGENES = { paquete: "Arma tu paquete", formulario: "Formulario" };

const CONFIRMACION = {
  es: {
    asunto: "Recibimos tu solicitud | Zentra Residence",
    parrafos: [
      "Hola:",
      "Recibimos tu solicitud de estadía en Zentra Residence. Nuestro equipo la está revisando y te contactará con tu cotización.",
      "Si quieres agregar algo, responde a este correo.",
      "Si no hiciste esta solicitud, puedes ignorar este mensaje.",
    ],
  },
  en: {
    asunto: "We received your request | Zentra Residence",
    parrafos: [
      "Hello,",
      "We received your request for a stay at Zentra Residence. Our team is reviewing it and will contact you with your quote.",
      "If you want to add anything, just reply to this email.",
      "If you did not make this request, you can ignore this message.",
    ],
  },
};

/** Ejecutar una vez desde el editor: deja la hoja con sus columnas y formato. */
function prepararHoja() {
  const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  hoja.setName("Clientes");
  hoja
    .getRange(1, 1, 1, COLUMNAS.length)
    .setValues([COLUMNAS])
    .setFontWeight("bold")
    .setFontColor("#ffffff")
    .setBackground("#3b271a");
  hoja.setFrozenRows(1);
  ANCHOS.forEach((ancho, i) => hoja.setColumnWidth(i + 1, ancho));
  const filas = hoja.getMaxRows() - 1;
  hoja.getRange(2, 1, filas, 1).setNumberFormat("dd/mm/yyyy hh:mm");
  hoja
    .getRange(2, 1, filas, COLUMNAS.length)
    .setVerticalAlignment("top")
    .setWrap(true);
  hoja
    .getRange(2, COLUMNAS.indexOf("Estado") + 1, filas, 1)
    .setDataValidation(
      SpreadsheetApp.newDataValidation().requireValueInList(ESTADOS).build(),
    );
}

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  guardar(d);
  // La solicitud ya quedó registrada: si un correo falla, la web no debe darla por perdida.
  intentar(() => avisarEquipo(d));
  intentar(() => confirmarCliente(d));
  return ContentService.createTextOutput(
    JSON.stringify({ ok: true }),
  ).setMimeType(ContentService.MimeType.JSON);
}

function guardar(d) {
  // Un texto que empieza con = + - @ se tomaría como fórmula.
  const texto = (v) => {
    const s = String(v || "");
    return /^[=+\-@]/.test(s) ? "'" + s : s;
  };
  const lock = LockService.getScriptLock();
  lock.waitLock(5000);
  try {
    SpreadsheetApp.getActiveSpreadsheet()
      .getSheets()[0]
      .appendRow([
        new Date(),
        ORIGENES[d.origin] || texto(d.origin),
        texto(d.name),
        texto(d.company),
        texto(d.phone),
        texto(d.email),
        texto(d.detail),
        ESTADOS[0],
        "",
      ]);
  } finally {
    lock.releaseLock();
  }
}

function avisarEquipo(d) {
  const linea = (v) => String(v || "").replace(/[\r\n]+/g, " ");
  const correo = correoValido(d.email);
  MailApp.sendEmail({
    to: correoEquipo(),
    subject:
      "Nueva solicitud Residence: " +
      linea(d.name) +
      (d.company ? " (" + linea(d.company) + ")" : ""),
    body: [
      "Llegó una solicitud desde la web (" + (ORIGENES[d.origin] || "") + ").",
      "",
      "Nombre: " + linea(d.name),
      "Empresa: " + (linea(d.company) || "-"),
      "Teléfono: " + linea(d.phone),
      "Correo: " + (linea(d.email) || "-"),
      "",
      d.detail || "",
      "",
      "Registro: " + SpreadsheetApp.getActiveSpreadsheet().getUrl(),
    ].join("\n"),
    // "Responder" escribe directo al cliente.
    ...(correo ? { replyTo: correo } : {}),
  });
}

// El texto es fijo a propósito: no repite nada de lo que se escribió en la web, para que
// nadie pueda usar este correo para mandar mensajes a terceros.
function confirmarCliente(d) {
  const correo = correoValido(d.email);
  if (!correo) return;

  // Como máximo una confirmación por hora a la misma dirección.
  const cache = CacheService.getScriptCache();
  const clave = "confirmado:" + correo.toLowerCase();
  if (cache.get(clave)) return;

  const { asunto, parrafos } = CONFIRMACION[d.locale] || CONFIRMACION.es;
  const firma = "Zentra Residence · Zentra Hotel & Cowork, Chiclayo";
  MailApp.sendEmail({
    to: correo,
    name: "Zentra Residence",
    replyTo: correoEquipo(),
    subject: asunto,
    body: parrafos.concat(firma).join("\n\n"),
    htmlBody:
      '<div style="font-family:Arial,sans-serif;color:#3b271a;max-width:520px">' +
      '<p style="background:#3b271a;color:#ffffff;padding:16px 20px;border-radius:10px;font-size:18px">Zentra Residence</p>' +
      parrafos.map((p) => "<p>" + p + "</p>").join("") +
      '<p style="color:#665445;font-size:13px">' +
      firma.replace("&", "&amp;") +
      "</p></div>",
  });
  cache.put(clave, "1", 3600);
}

function correoEquipo() {
  return CORREO_EQUIPO || Session.getEffectiveUser().getEmail();
}

/** Devuelve la dirección si es una sola y tiene forma de correo; si no, "". */
function correoValido(v) {
  const s = String(v || "").trim();
  return /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(s) ? s : "";
}

function intentar(accion) {
  try {
    accion();
  } catch (error) {
    console.error(error);
  }
}
