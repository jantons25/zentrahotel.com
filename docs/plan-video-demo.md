# Plan de video: demo de las novedades de zentrahotel.com (22 s)

Estado: plan · actualizado el 02-dic-2026 · Corresponde a `main` hasta el commit `a684fe6`
(landings de sede, galería, presentación de hoteles y sección de opiniones).

## Objetivo

Un video corto que muestre en pantalla, como demostración, lo nuevo del sitio y diga en
un rótulo qué aporta cada cosa al huésped:

1. Home: la presentación de cada hotel, con fotos que cambian cada 3 s, zoom lento
   como el del banner y zoom al pasar el puntero.
2. Home: las notas de Google junto a Booking, Expedia, Airbnb y Tripadvisor.
3. Landing de sede: mosaico de espacios, ficha de la habitación en modal, servicios y
   reserva directa.
4. Landing de sede: la sección de opiniones, con la nota general de todas las
   plataformas, las barras, las seis categorías y reseñas de huéspedes.
5. Galería `/sede-<x>/espacios`: recorrido por categorías y visor a pantalla completa.

Lo de la Individual estándar de Plaza (fotos de la doble estándar) no entra en el
video: es un cambio de contenido provisional y no se ve como novedad.

## Formato

| | |
|---|---|
| Duración | 22 s |
| Formato | Vertical 9:16, 1080 × 1920, 30 fps (Reels, TikTok, Estados de WhatsApp) |
| Versión extra (opcional) | Horizontal 16:9, 1920 × 1080, para LinkedIn o la web, con las mismas escenas |
| Tono | Demostración limpia: pantallas reales del sitio, sin actores |
| Idioma | Español |
| Audio | Ninguno: sin voz en off ni música. El video se entiende solo con los rótulos |
| Logo | No se usa como gráfico aparte (no hay versión en alta calidad). Solo aparece el que ya se ve en la cabecera del sitio en las tomas |

## Guion por escenas

Sin voz, el mensaje va completo en los rótulos: un rótulo por escena, máximo 5 palabras.

| Tiempo | Pantalla (qué se graba) | Movimiento en pantalla | Rótulo |
|---|---|---|---|
| 0.0–2.0 s | Hero de la home (celular) | Carga del hero; corte rápido | **Nuevo en zentrahotel.com** |
| 2.0–4.5 s | Presentación de un hotel en la home (escritorio, dentro de un marco de navegador) | Los marcos cambian de foto (3 s) con el zoom lento; el puntero pasa sobre una foto y esta se acerca | **Fotos que cambian cada 3 s** |
| 4.5–6.5 s | Fila de calificaciones de Balta en la home | Zoom de cámara hacia el bloque de Google (4,1 · 398 reseñas) | **Notas de Google y las OTA** |
| 6.5–10.0 s | Landing `/sede-plaza` (celular) | Desliza por el mosaico → toca una habitación → abre la ficha y pasa fotos | **Cada sede, su propia página** |
| 10.0–14.0 s | Opiniones de `/sede-balta` (celular) | Llega al título "Lo que dicen nuestros huéspedes" → se queda en la nota grande (★ 4,2 · 689 reseñas) → baja por las barras y las categorías → se detiene en la primera reseña | **689 opiniones, una sola nota** |
| 14.0–17.0 s | Galería `/sede-balta/espacios` (celular) | Toca una miniatura → baja a la sección → abre el visor y desliza dos fotos (se ve el contador "3 / 29") | **Todas las fotos, por espacio** |
| 17.0–19.5 s | Botón "Reservar" de la barra inferior de la landing (celular) | Toca el botón y se abre el motor de reservas | **Reserva directo** |
| 19.5–22.0 s | Cierre sobre fondo de marca (verde/primario) | Texto fijo el último segundo y medio | **zentrahotel.com** y debajo, más pequeño, "Te esperamos en Chiclayo" |

Notas de la escena de opiniones:

- Es la escena más larga porque tiene más que leer: la nota grande debe quedar quieta al
  menos 1 s antes de seguir bajando.
- Las barras de 1 y 2 estrellas se ven vacías a propósito; no hace falta taparlas.
- Si la nota o el número de reseñas cambian en la actualización mensual, el rótulo debe
  usar la cifra que se ve en la toma.

## Grabaciones que hay que hacer

Graba cada toma 2–3 s más larga de lo que dura en el guion, para tener margen en la edición.

| # | URL | Dispositivo / tamaño | Acción a grabar | Duración bruta |
|---|---|---|---|---|
| 1 | `https://zentrahotel.com/` | Celular 390 × 844 (×3) | Carga del hero, quieto | 4 s |
| 2 | `https://zentrahotel.com/#hotel-balta` | Escritorio 1440 × 900 | Marcos rotando; el puntero entra y se queda sobre la foto alta | 6 s |
| 3 | `https://zentrahotel.com/#hotel-balta` | Escritorio 1440 × 900 | Fila de calificaciones, quieta (el zoom se hace en la edición) | 4 s |
| 4 | `https://zentrahotel.com/sede-plaza` | Celular 390 × 844 | Scroll al mosaico → toca "Doble confort" → pasa 2 fotos en la ficha | 6 s |
| 5 | `https://zentrahotel.com/sede-balta#resenas` | Celular 390 × 844 | Desde el título de Opiniones, scroll lento: nota grande (pausa) → barras → categorías → primera reseña | 7 s |
| 6 | `https://zentrahotel.com/sede-balta/espacios` | Celular 390 × 844 | Toca la miniatura "Comedor" → toca una foto → desliza 2 veces | 6 s |
| 7 | `https://zentrahotel.com/sede-balta` | Celular 390 × 844 | Toca "Reservar" en la barra inferior → se abre el motor | 5 s |

Cómo grabar:

- Desde el sitio publicado, no desde localhost: en localhost los componentes de
  Cloudbeds muestran "Network Error".
- Opción A: grabación de pantalla del celular (tomas 1, 4, 5, 6 y 7) y del navegador de
  escritorio (tomas 2 y 3).
- Opción B: grabación automática con Playwright (`recordVideo`), con los mismos tamaños de
  ventana. Da tomas idénticas si hay que repetir alguna.
- Antes de grabar: modo incógnito (sin barras de extensiones), zoom del navegador al
  100 %, sin notificaciones, batería y hora ocultas o con un valor fijo en el celular.
- Para la toma 2, el puntero se mueve despacio y queda quieto sobre la foto: el zoom del
  hover tarda 0.9 s.
- Para la toma 5, que el scroll sea continuo y lento (sin saltos), para que en la
  edición se pueda acelerar o frenar sin cortes.

## Edición

- Cortes secos cada 2–4 s, salvo el paso de la escena 1 a la 2 (fundido de 6 fotogramas).
- Las tomas de escritorio (2 y 3) van dentro de un marco de navegador simple, centrado
  en el formato vertical, sobre el fondo crema/acento del sitio.
- Las tomas de celular van a pantalla completa o dentro de un marco de teléfono sin marca.
- Zoom de cámara suave (110–120 %) en las escenas 3, 5 y 6 para que se lean la nota, las
  categorías y el contador.
- Toques: un círculo suave donde el dedo toca la pantalla (escenas 4, 6 y 7).
- Rótulos: la tipografía display del sitio (Fraunces), grandes y con fondo o sombra que
  asegure el contraste sobre la toma; dentro del margen seguro de Reels (sin texto en los
  250 px de abajo ni en los 200 px de arriba). Cada rótulo queda en pantalla toda su
  escena, para que dé tiempo a leerlo sin audio.
- Cierre: solo texto, sin logo: `zentrahotel.com` en Fraunces sobre el fondo de marca y,
  opcional, el WhatsApp `+51 924 048 177`.

## Antes de grabar (pendientes)

- [x] Autorizar `zentrahotel.com` y `www.zentrahotel.com` en Cloudbeds → Motor de
      reservas → Componentes → Premium, en las tres sedes.
- [x] Confirmar que el despliegue del commit `a684fe6` terminó y que el sitio publicado
      ya muestra la sección de opiniones.
- [x] Revisar en el sitio publicado las cifras de los rótulos (Google 4,1 · 398 en la home
      y ★ 4,2 · 689 reseñas en Balta) por si cambiaron.
- [x] Grabar las 7 tomas (02-dic-2026, Playwright): `video-demo/tomas/` (fuera de git).
      Celular a 1170 × 2532 y escritorio a 2880 × 1800, H.264 30 fps, sin audio. Cada
      toma trae un `.json` con el momento y la posición en píxeles de cada toque, para
      poner el círculo en la edición. Para regrabar: `video-demo/grabar-tomas.cjs`
      (necesita `playwright-core@1.65.2` y ffmpeg).
- [x] Montaje (02-dic-2026): `video-demo/final/` con el 9:16, el 16:9 y la portada.
      En 9:16 las tomas de celular van a casi todo el alto, con esquinas redondeadas, y
      el rótulo en una píldora azul; las de escritorio, en una ventana de navegador. En
      16:9 el rótulo va a la izquierda y la toma a la derecha, en un teléfono sin marca o
      en la ventana. Para volver a montar: `video-demo/montar-video.cjs`.
- [x] Versión 16:9 todo escritorio (02-dic-2026): `zentra-novedades-16x9-escritorio.mp4`,
      23 s. Usa las tomas 11 a 17 (1440 × 900) en lugar de las de celular. En escritorio
      la reserva es la tarjeta "Reserva directa": abre el calendario con precios, elige
      del 10 al 12 de diciembre y "Ver disponibilidad" lleva al motor (toma 17, grabada
      aparte con las mismas fechas). Por eso esa escena dura 3,5 s en vez de 2,5 s.
      Ojo al regrabar: con el agente "HeadlessChrome" los componentes de Cloudbeds dan
      "Network Error"; el script ya usa uno de Chrome normal.

## Entregables

| Archivo | Uso |
|---|---|
| `zentra-novedades-9x16.mp4` (1080 × 1920, H.264, ~8 Mbps, sin pista de audio) | Reels, TikTok, Estados |
| `zentra-novedades-16x9.mp4` (1920 × 1080, opcional) | LinkedIn, web |
| `zentra-novedades-portada.jpg` (1080 × 1920) | Portada del reel: fotograma de la escena de opiniones con el rótulo |
