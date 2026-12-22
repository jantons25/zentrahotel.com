# Plan: Zentra Residence como venta consultiva

Fecha: 22-dic-2026. Estado: pendiente de aprobación.

## Objetivo

La landing deja de vender una reserva de 30 noches y pasa a despertar interés para que
la empresa llene el formulario. Un asesor diagnostica la necesidad y arma la propuesta.
Menos información, un solo camino.

## Análisis de los comentarios

| Comentario | Qué implica |
| --- | --- |
| 30 días fijos es muy restrictivo | Todo "30 noches" pasa a "a partir de 30 días". La propuesta es a medida. |
| La empresa no reserva sin hablar con alguien | Se retira la reserva directa (motor de Cloudbeds). |
| Informar solo lo necesario | Se recortan secciones y se acorta el formulario. |
| "Día" en vez de "noche" | Cambian textos, metadatos, preguntas, formulario y mensaje de WhatsApp. |
| Parque principal, aeropuerto, "empresas que confían", CESEL | Correcciones de texto y un logo nuevo. |

## Decisiones (con recomendación)

1. **Unidad.** El comentario pide "día" pero propone "A partir de 30 noches".
   Recomendado: "A partir de 30 días".
2. **Precio.** Recomendado: dejar solo "Desde S/ 100 por día, IGV incluido" como gancho,
   con la condición en letra chica; quitar el total de S/ 3,000.
3. **Formulario.** Hoy no guarda nada: solo abre WhatsApp, y si la persona no envía el
   mensaje el contacto se pierde. Recomendado: publicar primero con WhatsApp y, en una
   segunda fase, guardar cada solicitud en una hoja de Google con aviso por correo.
4. **Parque principal.** La sección de ubicación es compartida con la portada del sitio.
   Recomendado: cambiarlo en todo el texto comercial. No tocar las citas de huéspedes ni
   los artículos del blog.

## Estructura nueva

| Orden | Sección | Cambio |
| --- | --- | --- |
| 1 | Portada | Un botón principal "Solicitar propuesta" y WhatsApp como secundario. |
| 2 | ¿Tu equipo viaja a Chiclayo? | Sube: es el gancho para empresas. |
| 3 | Qué incluye | Solo iconos. Absorbe Nexus Cowork. Sin tarjeta de precio ni reserva. |
| 4 | Sedes y habitación | Se unen: una foto y dos líneas por sede. |
| 5 | Ubicación | Se mantiene, compacta. |
| 6 | Empresas que ya confían | Título nuevo y logo de CESEL. |
| 7 | Formulario | Destino de todos los botones. |

Se retiran: tarjeta de reserva, galería de desayuno, video, "¿Necesitas algo distinto?"
y preguntas frecuentes (factura y cancelación pasan a una línea junto al formulario).
El ancla `#residence` se conserva porque el QR del anuncio apunta allí.

## Formulario

Obligatorios: nombre, empresa, teléfono / WhatsApp y correo.
Opcionales: cuántas personas, desde cuándo y "Cuéntanos qué necesitas".
Se quitan la sede y el número de noches: los define el asesor.

## Textos

| Hoy | Nuevo |
| --- | --- |
| Estadías de 30 noches | Estadías a partir de 30 días |
| por noche | por día |
| Un mes completo, una sola tarifa. | Una estadía a la medida de tu proyecto. |
| Elige la que te quede más cerca del trabajo. | Elige la que quede más cerca del trabajo. |
| Plaza de Armas | Parque Principal |
| Aeropuerto Ruiz Gallo | Aeropuerto José Abelardo Quiñones |
| Compañías que ya viajan con Zentra Hotel & Cowork. | Empresas que ya confían en Zentra Hotel & Cowork. |
| Reservar mi estadía / Reservar estadía | Solicitar propuesta |

Los mismos cambios van en inglés (`messages/en.json` y los campos `en`).

## Pasos

1. Textos y correcciones: `messages/es.json`, `messages/en.json`,
   `features/corporate/data/corporate.ts`, `features/location/data/location-highlights.ts`,
   `features/about/data/about.ts`, `features/hotel-intros/data/hotel-intros.ts`.
2. Quitar la reserva directa: portada, header (`header-booking-bar.tsx`), sección
   `#residence`, tarjetas de sede; borrar `residence-booking.tsx` y
   `lib/residence-booking.ts` (conservando el evento de Google).
3. Reordenar y recortar secciones en `app/[locale]/empresa/page.tsx`.
4. Formulario corto y texto de consentimiento de datos con enlace a `/politicas`.
5. Logo de CESEL en `public/images/empresas/`.
6. Verificar: pruebas, build, revisión en celular y escritorio. Publicar solo con aprobación.
7. Rehacer el PDF de línea gráfica (`docs/marca/`), que aún habla de noches y de reservar.

## Pendiente de terceros

- Archivo del logo de CESEL (PNG con fondo transparente o SVG).
- Revisar que el anuncio impreso con el QR no diga "30 noches".
- Fase 2: la hoja de Google donde se guardarán las solicitudes.
