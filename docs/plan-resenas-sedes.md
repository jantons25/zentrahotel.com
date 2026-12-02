# Plan — Sección "Reseñas" en las landings de sede (Balta, Plaza, San José)

Estado: **implementado (fases 1–5)** · 01-dic-2026. Datos y selección en `docs/resenas-fase1-datos.md`; código en `src/features/reviews/` (sección `VenueReviews`, datos, cálculos); tests con `npm run test:unit`.
Referencia visual: la sección de reseñas de un anuncio de Airbnb (nota grande con estrella y número de reseñas; fila con distribución 5→1 y notas por categoría con ícono; reseñas en dos columnas con avatar, nombre, procedencia, estrellas, fecha, tipo de estadía, texto cortado con "Mostrar más"; enlace "¿Cómo funcionan las reseñas?" al final). Se replica **la estructura**, no el estilo: se usa la línea gráfica y los colores actuales del sitio.

Antes de escribir código: leer la guía correspondiente en `node_modules/next/dist/docs/` (según `AGENTS.md`).

---

## Contexto del código (lo que ya existe)

- Cuerpo de las tres landings: `src/features/venues/components/venue-page-view.tsx`. Orden actual:
  1. `VenueHeroSection`
  2. `VenueRooms` (envoltorio) → `VenueSpacesMosaic` + un `Container` en grid de dos columnas (`lg:grid-cols-[minmax(0,1fr)_22rem]`):
     - izquierda: `VenueOverview`, `VenueRestSection`, `VenueServices`
     - derecha (lg+): `VenueBookingCard` (tarjeta "Reserva directa", `sticky top-[calc(var(--h-header)+1.5rem)]`, en `venue-booking-aside.tsx`)
  3. `VenueLocation`
  4. `VenuePolicies`
  5. `VenueBookingBar` (barra inferior fija, solo < lg)
- Calificaciones por OTA ya cargadas en `src/features/hotel-intros/data/hotel-intros.ts` (`ratings`: `ota`, `score`, `scale`, `label`, `reviews`), con tipos `OtaId` / `OtaRating` en `src/features/hotel-intros/types/index.ts`.
- Distintivo de cada OTA (inicial sobre el color de la marca, sin copiar logotipos) y nombres: `src/features/hotel-intros/components/ota-logo.tsx` (`OtaLogo`, `otaNames`).
- Componentes reutilizables: `VenueHeading` (eyebrow + título), `VenueExpandable` ("Mostrar más/menos"), `venue-policy-dialog.tsx` (modal), `VENUE_ICONS` (`venue-icons.ts`), fuente display `--font-venues-display`.
- Textos: `messages/es.json` y `messages/en.json` (namespace `venuePage.*`). Datos bilingües con `LocalizedString` + `pick()` (`src/lib/i18n-pick`).
- Capturas de Google Hoteles del 01-dic-2026 en `public/images/reseñas/` (no publicar; mover fuera de `public/` o borrar al terminar): Balta 4,1 (398) · Plaza 4,8 (8) · San José 5,0 (2).

Fuentes cargadas hoy por sede:

| Sede | Booking (/10) | Expedia (/10) | Airbnb (/5) | Tripadvisor (/5) | Google (/5) |
|---|---|---|---|---|---|
| Balta | 8,1 · 168 | 7,2 · 11 | 4,0 · 4 | 4,8 · 87 | 4,1 · 398 |
| Plaza | 9,0 · 14 | 10 · 2 | — | — | 4,8 · 8 |
| San José | 9,6 · 5 | 6,0 · 4 | — | — | 5,0 · 2 |

Estas cifras se **actualizan** en la Fase 1 (p. ej. el anuncio de Airbnb de la referencia muestra 5,0 · 3 reseñas y los datos dicen 4,0 · 4: confirmar qué anuncio corresponde a qué sede).

---

## Decisiones aprobadas

### D1 · Escala única: sobre 5 ★
- Booking y Expedia (sobre 10) se convierten con `nota / 2` (9,0 → 4,5). Airbnb, Tripadvisor y Google ya están sobre 5.
- Se muestra con un decimal y separador según idioma (`4,2` en es, `4.2` en en).
- Donde se cite una OTA concreta (tarjeta de reseña y franja de fuentes) se muestra también la **nota original** ("9,0/10 en Booking") para que sea verificable.

### D2 · Calificación general: promedio ponderado por número de reseñas
`general = Σ(nota_en_5 × reseñas) / Σ reseñas`

Evita que una OTA con 2 reseñas pese igual que una con 398. Con los datos actuales:

| Sede | General | Reseñas totales |
|---|---|---|
| Balta | 4,2 (4,17) | 668 |
| Plaza | 4,6 (4,64) | 24 |
| San José | 4,2 (4,18) | 11 |

### D3 · Distribución 5→1 (barras de "Valoración general")
Se suman los histogramas que publica cada OTA, llevados a 5 niveles:

| Nivel | Google | Tripadvisor | Expedia | Booking (filtros de puntuación) |
|---|---|---|---|---|
| 5 | 5★ | Excelente | 10 | 9+ |
| 4 | 4★ | Muy bueno | 8 | 7–9 |
| 3 | 3★ | Normal | 6 | 5–7 |
| 2 | 2★ | Malo | 4 | 3–5 |
| 1 | 1★ | Pésimo | 2 | 1–3 |

Airbnb no publica distribución: entra en la nota general pero no en las barras. Las barras se dibujan en proporción al total de reseñas con distribución.

### D4 · Seis categorías unificadas

| Zentra | Booking | Expedia | Airbnb | Tripadvisor |
|---|---|---|---|---|
| **Limpieza** | Limpieza | Limpieza | Limpieza | Limpieza |
| **Atención** | Personal | Servicio y personal | Comunicación + Check-in (promedio) | Servicio |
| **Confort** | Confort | Comodidad de la habitación | — | Habitaciones + Calidad del sueño (promedio) |
| **Instalaciones** | Instalaciones y servicios | Estado de la propiedad e instalaciones | Exactitud | — |
| **Ubicación** | Ubicación | — | Ubicación | Ubicación |
| **Calidad-precio** | Relación calidad-precio | — | Precio | Calidad-precio |

- Cada categoría = promedio ponderado (por reseñas de cada OTA) de las OTAs que la publican, convertidas a /5.
- Se descartan: WiFi (Booking) y respeto al medio ambiente (Expedia).
- Si Google muestra notas por aspecto (Habitaciones / Servicio / Ubicación) se suman a Confort / Atención / Ubicación.
- Una categoría sin ninguna fuente para esa sede no se muestra.
- Íconos de Lucide (añadir a `VENUE_ICONS` si faltan): Limpieza → `SprayCan`/`Sparkles`, Atención → `ConciergeBell`, Confort → `BedDouble`, Instalaciones → `Building2`, Ubicación → `MapPin`, Calidad-precio → `Tag`.

### D5 · Selección de reseñas
- ~6 por sede, mezclando OTAs (al menos una de cada OTA con reseñas de texto).
- Últimos 24 meses, nota ≥ 4,5/5 (≥ 9/10), con algo concreto (ubicación, limpieza, personal, desayuno, descanso).
- Tarjeta: avatar con **inicial** en colores de marca (no se usan las fotos de los huéspedes) + distintivo pequeño de la OTA · **solo nombre de pila** · país/ciudad si la OTA lo muestra · mes y año · tipo de viaje/estadía si existe · estrellas (/5) · nota original · enlace a la reseña o ficha original.
- Texto **tal cual** lo escribió el huésped (en Booking, la parte positiva), máx. ~300 caracteres, cortado a 3 líneas con "Mostrar más".
- Bilingüe: se guarda el original y una traducción al otro idioma, marcada "Traducido del español" / "Translated from English".
- **Checkpoint:** antes de programar, entregar al usuario la preselección (8–10 candidatas por sede) para que apruebe cuáles salen.

### D6 · Ubicación en la página y tarjeta de "Reserva directa" (nuevo)
- La sección va **después de "Servicios" y antes de "Ubicación"**, y ocupa **todo el ancho** de la pantalla (dentro de `Container`).
- La tarjeta "Reserva directa" de la derecha **deja de estar fija al llegar a "Reseñas"**: se acompaña al usuario solo durante descripción, "Tu lugar de descanso" y servicios.
- Cómo: renderizar `<VenueReviews>` **fuera del grid de dos columnas** (después del `</Container>` del grid, todavía dentro de `VenueRooms` o justo después). El `sticky` de `VenueBookingCard` está limitado a su columna del grid, así que al terminar el grid la tarjeta se queda en su sitio y sube con el scroll; no hace falta JS.
- Verificar que la tarjeta no se monte encima de la sección ni deje un hueco raro al final de la columna (la columna derecha ya se estira a la altura de la zona: `hidden py-12 md:py-14 lg:block`).
- En celular/tablet no cambia nada: la barra inferior fija `VenueBookingBar` sigue visible en toda la página.

### D7 · Diseño
- Encabezado con `VenueHeading` (eyebrow "Opiniones" / "Reviews"; título tipo "Lo que dicen nuestros huéspedes", con el énfasis en itálica `text-primary` como en "Ubicación").
- Resumen: "★ 4,2 · 668 reseñas" grande, en la fuente display.
- Fila de 7 columnas en desktop (distribución 5→1 + 6 categorías con nota y ícono), separadas por líneas finas `border-secondary/10`, como en la referencia.
- Reseñas en 2 columnas (lg), 1 columna en celular.
- Franja final **"Reseñas reunidas de"**: por cada OTA, `OtaLogo` + nombre + nota original en su escala + número de reseñas + enlace a la ficha.
- Enlace **"¿Cómo calculamos la nota?"** → modal (patrón de `venue-policy-dialog.tsx`) que explica: conversión a /5, promedio ponderado, categorías unificadas, criterio de selección y **fecha de actualización**.
- Celular: distribución arriba, categorías en grilla de 2 columnas, 3 reseñas visibles + botón "Ver todas las reseñas" (`VenueExpandable`). Sin scroll horizontal de página; gutter de 16 px.
- Fondo: alternar con las secciones vecinas ("Ubicación" usa `bg-accent`; Reseñas en `bg-background`).

### D8 · SEO y legal
- **No** añadir `AggregateRating`/`Review` en JSON-LD: Google no admite reseñas "propias" de LocalBusiness/Hotel para fragmentos enriquecidos, y agregar reseñas de terceros va contra sus directrices.
- Las condiciones de Tripadvisor y Booking restringen reproducir sus reseñas fuera de sus widgets/APIs. Mitigación aprobada: fragmentos cortos (≤ ~300 caracteres), siempre con fuente y enlace al original, solo nombre de pila, sin fotos. Alternativa sin riesgo para Tripadvisor: su widget oficial (no se usa por ahora).

---

## Fases de ejecución

### Fase 1 · Recolección (Claude in Chrome)
Por cada sede × OTA, leer la ficha **pública** y registrar:
- nota global, escala, número de reseñas, etiqueta ("Fantástico"), URL de la ficha, fecha de lectura;
- subnotas por categoría (nombres originales y escala original);
- distribución por niveles (D3);
- 8–10 reseñas candidatas: nombre de pila, procedencia, fecha, tipo de viaje, nota, texto, URL.

URLs a localizar: Booking, Expedia, Airbnb, Tripadvisor y Google Maps de cada sede. **Preguntar al usuario** si Plaza y San José tienen anuncio en Airbnb o ficha en Tripadvisor, y qué anuncio(s) de Airbnb corresponden a Balta. Si una ficha no aparece, pedir el enlace.

Salida: tabla de datos + preselección de reseñas para aprobación del usuario (checkpoint D5).

### Fase 2 · Datos y normalización
Nueva feature `src/features/reviews/`:
- `types/index.ts`: `OtaId`, `OtaSource` (score, scale, reviews, label, url, fetchedAt, `subscores` con claves originales, `distribution` [5]), `ZentraCategory`, `GuestReview` (ota, firstName, origin, date, tripType, score, scale, text: `LocalizedString`, originalLocale, url).
- `data/venue-reviews.ts`: datos **tal como los publica cada OTA**, por sede (`balta` / `plaza` / `san-jose`).
- `lib/normalize.ts`: funciones puras → `toFive()`, `overall()`, `distribution()`, `categories()` (tabla de mapeo D4). Opcional: test unitario en `tests/` con los números de D2.
- Mover `OtaLogo`, `otaNames` y `OtaId` a esta feature; `hotel-intros` los importa desde aquí y **sus `ratings` se derivan de `venue-reviews.ts`** (una sola fuente de verdad para home y landing).

### Fase 3 · Componentes
- `src/features/reviews/components/venue-reviews.tsx` (server): encabezado, resumen, fila de distribución + categorías, grilla de reseñas, franja de fuentes, enlace al modal.
- Subcomponentes cliente solo donde haga falta (texto con "Mostrar más", modal de metodología).
- Integrar en `venue-page-view.tsx` según D6 (fuera del grid; antes de `VenueLocation`).

### Fase 4 · i18n
- Claves nuevas en `messages/es.json` y `messages/en.json` bajo `venuePage.reviews` (eyebrow, título, "reseñas", nombres de categorías, "Mostrar más", "Ver todas", "Reseñas reunidas de", "¿Cómo calculamos la nota?", textos del modal, "Traducido del…").
- Formato numérico con la configuración regional (`Intl.NumberFormat`).

### Fase 5 · Verificación (vista previa)
- Las 3 sedes en es y en.
- Desktop: la tarjeta "Reserva directa" se mantiene fija hasta el final de "Servicios" y **no** acompaña a "Reseñas"; la sección ocupa todo el ancho.
- Celular (375 px) y tablet: sin scroll horizontal, barra inferior de reserva visible, categorías en 2 columnas, "Ver todas" funciona.
- Modo oscuro (si aplica), consola sin errores, `npm run lint` y build.
- Cotejar a mano las notas calculadas con la tabla de D2 actualizada.

### Cierre
- ✅ `hotel-intros` ya no guarda notas: las deriva de `venue-reviews.ts` (comentario actualizado).
- ✅ Capturas de trabajo movidas de `public/images/reseñas/` a `docs/resenas-capturas/`.
- ✅ Refresco mensual: el modal dice "Los revisamos cada mes" y muestra `REVIEWS_UPDATED_AT`. Para actualizar: releer las fichas, cambiar cifras y `REVIEWS_UPDATED_AT` en `venue-reviews.ts`, y ajustar los valores esperados en `tests/unit/reviews-normalize.test.mjs`.
- Ajustes a D3/D4 que salieron de los datos: Airbnb sí entra en las barras; la "Location" de Expedia suma a Ubicación; las "Amenities" de Expedia se descartan.
- Las barras de 1 y 2 estrellas se muestran vacías (decisión del 02-dic-2026). Esas reseñas cuentan igual en la nota general y en el total sobre el que sale cada porcentaje.
