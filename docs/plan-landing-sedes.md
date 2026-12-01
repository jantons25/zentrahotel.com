# Plan — Home y landings de sede (Balta, Plaza, San José)

Estado: **Fases 0–5 implementadas** (sin commit) · 01-dic-2026 · Fase 6 pendiente
Referencias visuales: `fotos-originales/images/referencias/landing sedes/` (fuera de `public/`)

Por confirmar antes de publicar:
- Distancias de las actividades (estimadas sobre el croquis): verificar en Google Maps.
- Camas de las dobles estándar (las tres sedes) y de las triples de Balta y San José: hoy la ficha muestra solo la capacidad.
- Camarote en la cuádruple y quíntuple de Plaza (se ve en las fotos).
- Fotos propias de la Individual estándar de Plaza: por ahora usa las de la doble estándar en otro orden (portada `2989`).
- Banner 4 de Plaza (buffet generado con IA): ¿se queda?
- Cloudbeds: autorizar `https://www.zentrahotel.com` y el dominio de preview en Motor de reservas → Componentes → Premium. En `localhost` el selector de la tarjeta lateral muestra "Network Error" (debajo queda el enlace de respaldo al motor).

Antes de escribir código en cada fase: leer la guía correspondiente en `node_modules/next/dist/docs/` (rutas anidadas, metadata, `<head>`/Script), según `AGENTS.md`.

---

## Fase 0 · Preparación de fotos

- Convertir a WebP solo las fotos elegidas (banners a 2400 px de ancho, galería a 1600 px, miniaturas a 600 px; calidad ~80). Destino: `public/images/<sede>/landing/<categoria>/<nombre-descriptivo>.webp`.
- Hoy hay ~120 MB de originales en `public/` (dos PNG de IA pesan 20 MB cada uno) y todo eso se publicaría. Propuesta: mover los originales a una carpeta fuera de `public/` que no se suba (`/fotos-originales`, en `.gitignore`).
- No se usa: `plaza/Quiero a personas en el espacio…png` (coworking).
- Duplicado: `balta/IMG_0441.jpg` = `balta/Nuevas/Triple Standard/IMG_0441.jpg`. Es el baño, no la habitación triple. Va a la categoría "Baño".

## Fase 1 · Home

### 1.1 Tiempo de los banners
- Causa: `hero-carousel.tsx` pausa el avance cuando el mouse está encima o hay foco dentro (`onMouseEnter`, `onFocusCapture`), y el motor de reservas está dentro del hero. Por eso, estando en la página, tarda más.
- Cambio: quitar la pausa. Queda el mismo intervalo (7 s) siempre. Un clic en las flechas reinicia la cuenta. Como las landings de sede usan el mismo carrusel, el arreglo aplica a las tres.

### 1.2 Efecto en las fotos de las 3 secciones de hotel (opción A)
- Los dos marcos verticales de cada hotel rotan fotos con **fundido cruzado de 1.2 s** y un **zoom lento (1 → 1.06)**. Cada foto se ve 6 s.
- Hay **6 fotos por hotel** (3 por marco). Los dos marcos van desfasados 3 s y cada hotel tiene su propio desfase, para que nunca cambien todos a la vez. El rótulo (tipo de habitación) cambia con la foto.
- Bucle infinito. Solo se anima cuando la sección está en pantalla (no consume recursos fuera de ella). Con "reducir movimiento" activado: fundido sin zoom.
- Fotos propuestas. Se prefieren verticales; las horizontales se recortan al centro.

| Sede | Marco 1 (bajo) | Marco 2 (alto) |
|---|---|---|
| Balta | Doble Std `0601` · Individual Std `0476` · Triple Std `0413` | Suite jacuzzi `0559` · Doble Std `0594` · Buffet `IMG_0958` |
| Plaza | Doble Confort `2945` · Doble Std `2979` · Quíntuple `2889` | Cuádruple `2829` · Twin `2916` · Comedor `IMG_5655` |
| San José | Suite `1447` · Twin `1499` · Triple `1577` | Suite jacuzzi `1472` · Doble Confort `1610 2` · Buffet `IMG_1213` |

- Tipos: `HotelIntro.photos` pasa de `[foto, foto]` a dos listas de fotos.

### 1.3 Calificaciones de Tripadvisor y Google (home + landing)
- `OtaId` suma `tripadvisor` y `google` (ambas sobre 5). Se agregan sus logos en `ota-logo.tsx`.
- **Balta · Tripadvisor: 4.8/5 · 87 opiniones** (captura del 01-dic-2026). No se muestra el "N.º 2 de 182" porque Tripadvisor lo da "en relación al mejor precio", no es un ranking de calidad.
- **Google (3 sedes): pendiente.** Las páginas de Google Travel cargan con JavaScript y no pude leerlas. Se completan con captura o en la sesión de escritorio (ver Fase 6).
- Corrección de texto: la descripción de Plaza en el home dice "un cowork para quienes viajan por trabajo", pero el coworking es solo de San José.

## Fase 2 · Cloudbeds Immersive Experience 2.0

- **¿Está activo?** Sí: la pestaña *Motor de reservas → Componentes → Premium* abre y tiene un dominio aprobado. Sin Premium Embeds diría "Contact sales".
- **Código de propiedad.** El componente pide el código de 6 caracteres, no el ID numérico. Ya están en `site.ts`: Balta `h4UU3o`, Plaza `6lEIN9`, San José `NXhCN9`. Los IDs 318358 / 320413 / 320414 no hacen falta.
- **Script.** Reemplazar el script actual (`cb-immersive-experience.js`, marcado como obsoleto en la guía) por el `loader.js` oficial en el `<head>`, con `data-entry="immersive"`, `integrity`, `crossorigin` y `data-categories="essential"`. La barra del home sigue igual (usa la barra propia).
- **Componentes por sede:**
  - Escritorio (lg+): tarjeta lateral **fija al hacer scroll** con el componente oficial *"Selección de fechas de una propiedad – Vertical"* (`<cb-property-date-picker layout="vertical" property-code=…>`), dentro de un marco con la línea gráfica de Zentra.
  - Celular/tablet: **barra inferior fija** con el nombre de la sede + `<cb-book-now-button>`. Abre el motor completo en ventana emergente (90vh), con el mismo formato de Cloudbeds.
- **Convivencia.** En las páginas de sede: ocultar el botón flotante global "Reservar", subir el de WhatsApp sobre la barra y ajustar el z-index de Cloudbeds (`--booking-engine-zIndices-*`) para que no tape el header.
- **Dominios aprobados (acción tuya en Cloudbeds).** Hoy solo está `https://zentrahotel.com`. Agregar `https://www.zentrahotel.com` (si aplica) y el dominio de preview donde probaremos. Es probable que en `localhost` no cargue.

## Fase 3 · Estructura nueva de cada landing de sede

Orden de secciones:

1. **Banners (hero)**: título + descripción corta, sin botón (debajo ya está el motor de reservas). Propuesta:

| Sede | Banner | Foto | Título (borrador) |
|---|---|---|---|
| Balta | 1 | Suite `0526` | Suite con jacuzzi y cama King |
| | 2 | Doble Std `0605` | Descanso que rinde: escritorio, Smart TV y llave electrónica |
| | 3 | Desayuno `IMG_0977` | Desayuno buffet incluido |
| | 4 | Comedor `0489` | Recepción 24 h y comedor para empezar el día |
| Plaza | 1 | Quíntuple `2859` | Espacio para toda la familia, hasta 5 personas |
| | 2 | Doble Confort `2947` | Doble Confort: cama Queen y aire acondicionado |
| | 3 | Comedor `IMG_5655` | Desayuno buffet en el corazón de Chiclayo |
| | 4 | Buffet IA `.png` | Sabores para empezar el día (opcional) |
| San José | 1 | Suite `1461` | Suite con jacuzzi y vista a la calle |
| | 2 | Doble Confort `1610 2` | Confort para tu viaje de negocios |
| | 3 | Twin `1509` | Viaja con tu equipo: habitaciones Twin |
| | 4 | Desayuno `IMG_1431` | Desayuno buffet incluido |

2. **Mosaico de espacios** (ref. `100145`): 1 foto grande y 4 pequeñas, con el botón **"Ver todos los espacios"** → `/sede-<x>/espacios`. Clic en una foto: abre la ficha (modal) de esa habitación.

3. **Zona de dos columnas.** A la derecha va la tarjeta de reservas fija, que acompaña desde aquí hasta "Servicios".
   - **Descripción del hotel** según el perfil: Balta ejecutivo, Plaza familiar y turista, San José corporativo. Con "Mostrar más".
   - **Actividades cercanas** (ref. `100239`): 6 por sede, con icono, título, una línea y distancia. Las marcadas con ★ son las 4 que salen en el mapa. Las distancias se verifican en Google Maps al implementar. No se mencionan tours ni traslados.
     - *Balta*: ★Mercado Modelo (y Mercado de Brujos) · ★Av. Balta, zona comercial y bancaria · ★Parque Principal y Catedral · ★Restaurantes de comida norteña · Paseo de las Musas · Museo Tumbas Reales de Sipán (Lambayeque, en auto).
     - *Plaza*: ★Parque Principal y Catedral · ★Paseo de las Musas · ★Plazuela Elías Aguirre · ★Mercado Modelo · Museo Tumbas Reales de Sipán · Playa de Pimentel (en auto).
     - *San José*: ★Parque Principal y Catedral · ★Av. Balta, bancos y oficinas · ★Mercado Modelo · ★Restaurantes para reuniones de trabajo · Paseo de las Musas · Museo Tumbas Reales de Sipán.
   - **"Tu lugar de descanso"** (ref. `100320`): carrusel con **una tarjeta por tipo de habitación** (foto, nombre, camas, capacidad). Clic: abre la ficha. Balta 4 · Plaza 6 · San José 5.
   - **Servicios del hotel** (ref. `100337`): grilla de icono y texto.

| Servicio | B | P | SJ |
|---|---|---|---|
| Desayuno buffet incluido | ✓ | ✓ | ✓ |
| Wi-Fi | ✓ | ✓ | ✓ |
| Recepción 24 h | ✓ | ✓ | ✓ |
| Estacionamiento (a una cuadra como máximo, no en el hotel) | | ✓ | ✓ |
| Guardaequipaje | ✓ | ✓ | ✓ |
| Lavandería | ✓ | ✓ | ✓ |
| Room service | ✓ | ✓ | ✓ |
| Ascensor | | ✓ | ✓ |
| Coworking / sala de reuniones | | | ✓ |
| Comedor | ✓ | ✓ | ✓ |
| Limpieza diaria | ✓ | ✓ | ✓ |
| Factura electrónica | ✓ | ✓ | ✓ |
| Pago con tarjeta, Yape y Plin | ✓ | ✓ | ✓ |
| Habitaciones accesibles | ✓ | ✓ | ✓ |
| Cámaras de seguridad | ✓ | ✓ | ✓ |
| Llave electrónica | ✓ | | |
| Frigobar en todas las habitaciones | ✓ | | |
| Se aceptan mascotas | | ✓ | |

4. **Reseñas: se deja para después** (Fase 6). Por ahora no se muestra la sección.

5. **Ubicación** (ref. `094811`): el mismo diseño del home, con **solo la sede de la landing** en el mapa (ver decisión pendiente) y las 4 ★ como tarjetas.

6. **Normas y políticas — "Lo que debes saber"** (ref. `100400`): 4 tarjetas con "Mostrar más", que abre un modal con el detalle.
   - *Horarios*: check-in 2:00 p. m. · check-out 11:00 a. m. · early check-in y late check-out con costo según la habitación (consultar).
   - *Reglas del hotel*: prohibido fumar · se permiten visitas · niños gratis · edad mínima para registrarse: 18 años · mascotas: solo en Plaza (en Balta y San José, "no se aceptan mascotas").
   - *Reservas y pagos*: todas las formas de pago · adelanto del 50 % en reservas por la web y WhatsApp · tarifas no reembolsables.
   - *Documentos*: DNI o pasaporte · exoneración de IGV para extranjeros de estancia corta (con pasaporte y registro migratorio).

## Fase 4 · Página `/sede-<x>/espacios` (galería tipo Airbnb, ref. `102557`–`102621`)

- Barra superior: volver a la landing · "Compartir" (menú de compartir del celular o copiar el enlace).
- **"Recorrido fotográfico"**: grilla de miniaturas, una por categoría (cada tipo de habitación + Comedor y desayuno + Recepción y áreas comunes + Baño). Clic: baja con scroll suave a esa sección.
- **Secciones**: a la izquierda el título y la línea de servicios ("Cama King · Tina jacuzzi · Aire acondicionado · Smart TV…"); a la derecha las fotos (una ancha, luego pares).
- **Visor**: clic en una foto la abre a pantalla completa, con flechas, teclado (← → Esc), deslizar en el celular, contador "3 / 24" y descripción.
- Botón flotante "Reservar" abajo al centro (`cb-book-now-button`), como en la referencia.
- Metadata SEO, `sitemap.ts` y versión ES/EN.

## Fase 5 · Fichas de habitación (modal, descripciones, galería)

Comunes a todas: baño privado con agua caliente · Smart TV con canales nacionales · escritorio · closet · toallas · Wi-Fi · desayuno buffet incluido.

| Sede | Tipo | Cap. | Camas | Vista | Clima | Extras |
|---|---|---|---|---|---|---|
| Balta | Standard Individual | 1 | 1 de 1.5 plazas | interior | ventilador | frigobar, llave electrónica |
| | Standard Doble | 2 | *por confirmar* | interior | ventilador | frigobar, llave electrónica |
| | Standard Triple | 3 | *por confirmar* | interior | ventilador | frigobar, llave electrónica |
| | Suite con Jacuzzi | 2 | King | calle | A/C | tina jacuzzi, frigobar, llave electrónica |
| Plaza | Standard Individual | 1 | 1 de 2 plazas | interior | ventilador | — *(fotos de la doble estándar)* |
| | Standard Doble | 2 | *por confirmar* | interior | ventilador | |
| | Confort Doble | 2 | Queen | calle | A/C | |
| | Standard Twin | 2 | 2 de 1.5 plazas | interior | ventilador | |
| | Standard Cuádruple | 4 | de 1.5 plazas (¿incluye camarote?) | interior | ventilador | |
| | Standard Quíntuple | 5 | de 1.5 plazas (¿incluye camarote?) | interior | ventilador | |
| San José | Standard Doble | 2 | *por confirmar* | interior | ventilador; A/C en algunas: "consulta disponibilidad" | |
| | Confort Doble | 2 | Queen | calle | A/C | |
| | Standard Triple | 3 | *por confirmar* | interior | ventilador | |
| | Suite con Jacuzzi | 2 | King | calle | A/C | tina jacuzzi |
| | Standard Twin | 2 | 2 de 1.5 plazas | interior | ventilador | |

Cada foto lleva un texto alternativo descriptivo y un rótulo en ES y EN.

## Fase 6 · Pendiente para la sesión de escritorio (con navegador)

- Calificación de Google de las 3 sedes (nota y número de reseñas).
- Reseñas sumadas de todas las OTAs: nota sobre 5 y sobre 10, la mejor nota por categoría entre plataformas y comentarios positivos ordenados por nota y fecha, con el origen de cada uno (ref. `100349`).

## Arquitectura (resumen)

- `features/venues/types`: `VenuePage` suma `banners`, `mosaic`, `description`, `activities` (con `onMap`), `restSpots`, `services`, `policies` y `gallery` (categorías con fotos).
- Componentes nuevos en `features/venues/components/`: `venue-spaces-mosaic`, `venue-overview` (descripción + actividades), `venue-booking-aside` (tarjeta fija + barra móvil), `venue-rest-carousel`, `venue-services`, `venue-location`, `venue-policies`, y `gallery/` (índice, secciones, visor).
- Ruta nueva: `src/app/[locale]/sede-<x>/espacios/page.tsx` (las tres).
- Textos de datos con `LocalizedString` (`pick()`); textos de interfaz en `messages/es.json` y `messages/en.json`.

## Orden de ejecución y verificación

Fase 0 → 1 → 2 → 5 (datos) → 3 → 4. Al cerrar cada fase: `tsc`, lint y una revisión en `localhost:3002` en escritorio y celular. Cloudbeds se valida en el dominio de preview.
