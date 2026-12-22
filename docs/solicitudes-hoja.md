# Guardar las solicitudes de Residence en una hoja de Google

Cada solicitud del formulario y del armador de paquetes de `/empresa` se envía a
`/api/solicitudes`, que la escribe en una hoja de Google. Se conecta una sola vez.

## 1. Pegar el código en la hoja

Abre la hoja **Zentra Residence - Solicitudes**, entra a **Extensiones → Apps Script**,
borra lo que haya, pega esto y guarda:

```js
function doPost(e) {
  const d = JSON.parse(e.postData.contents);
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
        texto(d.origin),
        texto(d.name),
        texto(d.company),
        texto(d.phone),
        texto(d.email),
        texto(d.detail),
      ]);
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(
    ContentService.MimeType.JSON,
  );
}
```

## 2. Publicarlo

**Implementar → Nueva implementación → Aplicación web**, con:

- Ejecutar como: **Yo**
- Quién tiene acceso: **Cualquier persona**

Google pide autorizar el script la primera vez. Copia la **URL de la aplicación web**
(termina en `/exec`). No la compartas: quien la tenga puede agregar filas.

## 3. Ponerla en Vercel

En el proyecto de Vercel: **Settings → Environment Variables**, agrega
`SOLICITUDES_SHEET_URL` con esa URL (entorno Production) y vuelve a desplegar
(**Deployments → Redeploy**).

## Avisos

Para recibir un correo cuando entre una solicitud: en la hoja, **Herramientas →
Configuración de notificaciones**, "Se realiza algún cambio".

Mientras la variable no esté puesta, la web sigue funcionando: la persona solo ve el
paso de enviar el mensaje a Clara, y la solicitud no se guarda.
