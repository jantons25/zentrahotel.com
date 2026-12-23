# Registro de clientes de Residence

Cada solicitud del formulario y del armador de paquetes de `/empresa` se envía a
`/api/solicitudes`, que la manda a un Apps Script de Google. El script:

1. La anota en la hoja **Zentra Residence - Registro de clientes**.
2. Avisa al equipo por correo (responder ese correo escribe al cliente).
3. Si el cliente dejó su correo, le envía una confirmación.

La hoja está en el Drive de Marketing (el repositorio es público: no pegar su enlace aquí).

Se conecta una sola vez.

## 1. Pegar el código en la hoja

Abre la hoja, entra a **Extensiones → Apps Script**, borra lo que haya, pega el
contenido de [`solicitudes-apps-script.gs`](solicitudes-apps-script.gs) y guarda.
Los avisos llegan a la cuenta que publica el script; para otra, escríbela en `CORREO_EQUIPO`
(solo en la hoja, no en el repositorio).

## 2. Preparar la hoja

En el editor, elige la función **prepararHoja** y pulsa **Ejecutar**. Google pide
autorizar el script (hoja de cálculo y envío de correos). Deja los encabezados, los
anchos y la lista de estados.

## 3. Publicarlo

**Implementar → Nueva implementación → Aplicación web**, con:

- Ejecutar como: **Yo** (los correos salen de esa cuenta)
- Quién tiene acceso: **Cualquier persona**

Copia la **URL de la aplicación web** (termina en `/exec`). No la compartas: quien la
tenga puede agregar filas.

## 4. Ponerla en Vercel

En el proyecto de Vercel: **Settings → Environment Variables**, agrega
`SOLICITUDES_SHEET_URL` con esa URL (entorno Production) y vuelve a desplegar
(**Deployments → Redeploy**).

Si después cambias el código del script: **Implementar → Gestionar implementaciones →
editar → Versión: nueva**, para que la URL no cambie.

## Si algo falla

Si la variable no está puesta o Google no responde, la web no pierde al cliente: le
muestra el mensaje para que lo envíe a Clara.
