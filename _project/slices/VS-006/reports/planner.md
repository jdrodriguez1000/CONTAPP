# Plan — VS-006

# Reporte del planner — VS-006
**Fecha:** 2026-12-03

## Resumen
El plan tiene 10 pasos (P-1 a P-10, los del esbozo aprobado) en 4 lotes, unas ~145 líneas de app en total y **ninguna dependencia nueva**:
- **Lote 1 (F-008):** nombre, ícono de 180 × 180 y "ábreme como app" en `index.html` y `public/`. Termina con una comprobación temprana en el iPhone.
- **Lote 2:** la copia guardada y abrir sin internet, con un *service worker* propio (`src/serviceWorker.ts`, que se publica como `/sw.js`), su lógica probada en `src/offlineCopy.ts` y un `vite.config.ts` nuevo.
- **Lote 3:** la espera máxima de 2,5 s y la versión nueva.
- **Lote 4:** la prueba publicada y la lista del iPhone.

Las pruebas sin conexión usan un servidor de prueba propio que corta la red. Playwright no ve lo que pide el service worker fuera de Chromium.

## Librerías verificadas
No hay librerías nuevas. Lo que se usa del stack vigente y de la plataforma lo verifiqué con Context7 el 2026-12-03:

| Librería | Versión | Fuente (ID de Context7) | Para qué |
|---|---|---|---|
| Vite | 8.3.5 (ya instalada) | `/vitejs/vite/v8.3.5` | `build.rolldownOptions.input` (dos entradas, solo en la construcción); carpeta `public/` copiada tal cual a la raíz |
| Rolldown (dentro de Vite 8) | la de Vite 8.3.5 | `/rolldown/rolldown` | `output.entryFileNames` como función; `[name]` = clave del objeto `input`; un módulo compartido entre entradas se vuelve un fragmento común (de ahí la regla de P-4) |
| Playwright | 1.64.1 (ya instalada) | `/microsoft/playwright/v1.64.1` | "Service workers are only supported on Chromium-based browsers"; `BrowserContext.route` "will not intercept requests intercepted by Service Worker"; CLI `--viewport-size="ancho,alto"` |
| Plataforma web (MDN) | vigente | `/mdn/content` | `apple-touch-icon` de 180 × 180 para iPhone 3x; `theme-color` con `media`; `<meta name="color-scheme">`; `background_color` puede cambiarse por el modo; `FetchEvent.respondWith` / `waitUntil`; `Response.error()`; `Cache.add` falla si la respuesta no es `ok` |
| WebKit / Safari | Safari 15, 15.4, 16.4 y 26.0 | `/websites/webkit` | `apple-touch-icon` tiene prioridad sobre los íconos del manifiesto (15.4); sin ícono, iOS 16.4 pone un monograma; manifiesto con `display: standalone` abre como app; iOS 26: todo sitio agregado abre como app web salvo que el usuario apague "Open as Web App"; `theme-color` pinta la barra de estado en Safari (15) |
| Vercel | vigente | `/websites/vercel` | `cache-control: public, max-age=0, must-revalidate` por defecto: con internet siempre llega la versión publicada, así que no hace falta `vercel.json` (DT-004 no se toca) |

**Sin documentación vigente encontrada** (no se adivinó, queda para la foto o la grabación del lote 1):
- qué muestra el iPhone mientras abre una app web;
- `apple-touch-startup-image`;
- si `theme-color` también pinta la zona de la hora en modo app y no solo en Safari.

## Respuestas a lo que pidió el Manager (verificado)
1. **Ícono:**
   - Es un solo PNG de 180 × 180 en `<link rel="apple-touch-icon">`. No hace falta otro tamaño: MDN da 180 × 180 para los iPhone 3x, y los iPhone 2x lo reducen.
   - Safari y la app instalada usan el mismo archivo: el `apple-touch-icon` tiene prioridad sobre los íconos del manifiesto (WebKit, Safari 15.4).
2. **Zona de la hora:**
   - Dos `<meta name="theme-color">` por modo (`#ffffff` y `#142017`).
   - Sin `apple-mobile-web-app-status-bar-style` (`black-translucent` deja la hora siempre blanca y mete la página debajo de ella) y sin `viewport-fit=cover`. Así la página empieza debajo de la hora sin CSS nuevo.
   - Lo que no tiene documentación vigente es que en modo app la zona se pinte con `theme-color`. Si queda negra en oscuro, F-008 §5.3 lo acepta. Lo confirma la foto del lote 1.
3. **Mientras abre:**
   - No encontré documentación vigente de qué muestra el iPhone ni de `apple-touch-startup-image`.
   - Va `<meta name="color-scheme" content="light dark">`.
   - El manifiesto va **sin** `background_color`: un solo color, el blanco, sería el destello en oscuro.
   - Las imágenes de arranque no se construyen: las decide la grabación del lote 1 (R-3).
4. **Copia sin internet:**
   - Con internet, la app abre con la red si responde en 2,5 s; si no responde, con la copia.
   - Después de cada apertura con internet se guarda la copia **entera** de esa versión y luego se borra la anterior.
   - Como los nombres de los archivos de Vite cambian con su contenido, nunca se mezclan dos versiones.
   - Los 2,5 s salen de A-003 (3 s) menos 0,5 s para dibujar.
5. **iOS 26:**
   - Todo sitio agregado a inicio abre como app web salvo que el usuario apague el interruptor: manda el interruptor (D-031).
   - El manifiesto sigue sirviendo para iOS 16.4 a 18 (D-026).

## Piezas del stack por decidir
- Ninguna. El service worker y el manifiesto son de la plataforma web, no son piezas nuevas del stack. `vite.config.ts` es la configuración de Vite (D-011) y no cambia `build.target` (D-026).

## Lo que debe hacer el usuario
- **Antes de empezar:** aprobar el plan y responder Q-1 a Q-4.
- **Al cerrar el lote 1:** comprobación temprana en su iPhone, de unos 10 min (plan §2.6):
  - borrar el ícono viejo y agregar el nuevo;
  - fotos de la hoja "Agregar a inicio" y de la app sin barra, en claro y en oscuro;
  - una grabación al abrir en oscuro;
  - el teclado con la frase de 2 líneas.
- **Lote 4, P-10:** la lista completa de 16 puntos, con fotos y grabaciones (unos 30 min). Incluye el modo avión, el wifi sin internet si se puede y la versión nueva.
- **Al final:** aceptar la preview. Después de la fusión, si usa la de producción, borrar el ícono de la preview y agregar el de `contapp-tawny.vercel.app`: son copias distintas.

**Para el Manager (no para el usuario), plan §2.3:**
- Prueba de humo del service worker en WebKit de Playwright (Q-1).
- Agregar `public` (antes del lote 1) y `vite.config.ts` (antes del lote 2) a la zona de escritura del coder.
- Generar `public/apple-touch-icon.png` con el comando de §2.4 si la guarda del coder no lo deja (L-070).
- Si se aprueba Q-2, sumar `src/offlineCopy.ts` a `stryker.config.json`.

## Preguntas para el usuario
- **Q-1 — ¿Qué hacemos si las pruebas automáticas no pueden correr el "ayudante" en WebKit?**
  - **El problema:** la documentación de Playwright (la herramienta de pruebas) dice que su soporte de *service workers* es "solo de Chromium" (el motor de Chrome). No dice si WebKit (el motor de Safari, D-009) los ejecuta en esta máquina (Windows) o en la CI (Linux). Las E2E de F-009 dependen de eso.
  - **Mi recomendación:** antes de aprobar el plan (o antes del lote 2), el Manager corre una prueba de humo de 10 min en las dos máquinas. Según el resultado:
    - **(a)** si funciona en las dos, el plan sigue tal cual;
    - **(b)** si funciona solo en Linux, las E2E sin conexión corren solo en la CI y se saltan en Windows con un mensaje claro;
    - **(c)** si no funciona en ninguna, esas E2E corren en un proyecto de Playwright con Chromium y la medida del iPhone 13, sin tocar las demás.
  - **Contra:** (b) deja sin prueba local la parte sin internet. (c) suma la instalación de Chromium en la CI (más tiempo, cadena de entrega, riesgo Alto 7) y prueba el ayudante en otro motor; la prueba real en Safari queda solo en la lista del iPhone (P-10).
- **Q-2 — ¿Sumamos `src/offlineCopy.ts` a la prueba de mutación?** (L-081; cambia D-020)
  - **Mi recomendación: sí.** Sus reglas deciden C-010 (qué entra en la copia) y C-017 (nunca una mezcla de versiones).
  - **Contra:** la revisión de cierre tarda un poco más.
  - **Alternativa:** dejarlo como deuda, con disparador "la próxima slice que toque la copia".
- **Q-3 — Para comprobar en su iPhone que "se ve la versión nueva" (CA-75, CA-76, P-10 punto 13), ¿aprueba una versión de prueba que diga `Contapp 2` en el título?**
  - **El problema:** sin un cambio visible, usted no puede distinguir la versión nueva de la vieja (la app no muestra su versión).
  - **Mi recomendación:** el Manager publica en la preview de la rama un commit temporal que cambia el título a `Contapp 2`. Usted comprueba que lo ve en la primera apertura con internet, y que con modo avión sigue `Contapp 2`. Luego el Manager publica la reversión, y con internet usted vuelve a ver `Contapp`.
  - **Contra:** ese commit temporal deja la CI en rojo, porque las pruebas exigen el título `Contapp`. Queda en la historia de la rama, aunque se revierte antes de la aceptación.
  - **Alternativa:** no hacerlo y aceptar CA-75 solo con la prueba automática TC-128. Contra: CA-76 pide que usted lo confirme en el iPhone.
- **Q-4 — ¿Aprueba que la app espere a internet como máximo 2,5 s al abrir?**
  - **Mi recomendación: sí.** A-003 dice que la app debe estar a la vista en 3 s o menos, y los 0,5 s que quedan son para leer la copia y dibujar la pantalla. Sin conexión (modo avión) no espera nada.
  - **Contra:** con un internet muy lento (que tarda más de 2,5 s), esa vez abre la versión guardada y no la nueva. La nueva se ve en la siguiente apertura con mejor señal.

## Decisiones o lecciones propuestas
- **Decisión (plan de VS-006):** la copia para usar sin internet se hace con un *service worker* propio, sin dependencias:
  - al abrir, primero la red con una espera máxima de 2,5 s, y si no, la copia;
  - la copia de cada versión se guarda entera o nada, con el nombre `contapp-<código>`, después de cada apertura con internet, y la anterior se borra;
  - `vite.config.ts` con dos entradas (`/sw.js` en la raíz);
  - ícono `apple-touch-icon` de 180 × 180, `theme-color` por modo y manifiesto sin colores;
  - pruebas sin conexión con un servidor de prueba que corta la red.
  - **Alternativas descartadas:** `vite-plugin-pwa` (dependencia grande, y por defecto hace P-3 b); imágenes de arranque sin documentación vigente; `setOffline` y `route` de Playwright (no ven al service worker fuera de Chromium).
- **Decisión:** `NETWORK_WAIT_MS = 2500` (Q-4).
- **Lección propuesta (Herramienta):** "Playwright documenta su soporte de service workers solo para Chromium, y `route` no ve lo que el service worker pide. Antes de planear pruebas sin conexión en WebKit, una prueba de humo; y la red se corta con un servidor de prueba propio, no con `route` ni `setOffline`." → VEGU.
- **Lección propuesta (Proceso, acierto):** "Lo que la documentación vigente no confirma del dispositivo (zona de la hora y pantalla al abrir en modo app) se lleva a una comprobación temprana en el primer lote, antes de construir lo que depende de ello."
- **Glosario (`project-context`):** además de lo que propusieron el architect y el designer:
  - "Ayudante que guarda la copia" → `serviceWorker` (archivo `src/serviceWorker.ts`, publicado como `/sw.js`);
  - `offlineCopy` se usa como nombre de archivo (`src/offlineCopy.ts`);
  - `appIcon`, en `src/appIcon.svg`.

## Autorrevisión
**Rondas:** 2 · **Ronda 1:** 5 ❌ → corregí:
- (1) la firma de `pickOpening`: con `waitMs` obligatorio, las unitarias del lote 2 no compilaban contra la versión de P-5; ahora es opcional (§5.2, P-5, P-7);
- (2) "guardar al instalarse solo si no hay copia" estaba en P-4 y otra vez en P-8; queda solo en P-4, y P-8 lo cita;
- (3) el "rojo de verdad" de P-6 tenía una frase rota; ahora separa TC-124 (rojo) y TC-126 (control con dos daños);
- (4) el lote 4 no tenía su línea `Estimación`;
- (5) la tabla de textos decía `N\u{00FA}meros` en lugar del texto de pantalla `Números`.

**Ronda 2:** 1 ❌, que depende de una decisión del usuario: el punto 15, por Q-1. Está en "Preguntas para el usuario".

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | Pasos = esbozo aprobado | ✅ | `VS-006.md` §8 y plan §3, uno al lado del otro: P-1 "Nombre e ícono para la pantalla de inicio" … P-10 "Comprobación en el iPhone del usuario", mismo número, nombre y naturaleza (cada título dice "esbozo N"). Ninguno agregado, partido ni juntado |
| 2 | Campos completos por paso | ✅ | Grep: 10 encabezados `### P-`, 10 "Prueba que va primero" y 10 "Terminado cuando". Cada paso lleva Feature y Casos, Capa, Archivos, Lecciones y Reglas de carpeta |
| 3 | "Prueba que va primero" dice qué falla y por qué | ✅ | P-1: no existe `link[rel=manifest]` · P-2: el manifiesto sin `display` y sin `theme-color` (lo demás es control con daño) · P-3: no hay `start_url` hasta P-2 · P-4: `waitForOfflineCopy` agota su espera sin ayudante, y no existe `offlineCopy.ts` · P-5: la recarga sin conexión no abre · P-6: TC-124 igual que P-5; TC-126 es control con dos daños · P-7: con la red callada espera para siempre · P-8: la copia sigue siendo la v1 · P-9: rojo contra la preview del lote 1 · P-10: comprobación temprana del lote 1 |
| 4 | Todos los TC en la trazabilidad | ✅ | F-008 tiene TC-115 a TC-121 y F-009 TC-122 a TC-129 (15 casos); plan §6: las 15 filas, cada una con al menos un paso |
| 5 | Archivos a modificar existen; nuevos no chocan | ✅ | Existen (leídos): `index.html`, `src/main.ts`, `src/styles.css`, `tests/e2e/field-helpers.ts`, `typing.spec.ts`, `published.spec.ts`, `captures.spec.ts`, `stryker.config.json`, `.claude/agents/coder.md`. Glob de `public/**`, `vite.config.*`, `src/offlineCopy*`, `src/serviceWorker*`, `src/appIcon*`, `tests/e2e/home-screen*`, `offline*`, `app-server*`, `tests/unit/offline-copy*`, `knip.json`: "No files found" |
| 6 | Nada fuera de la slice | ✅ | Plan §6, tabla archivo → paso: cada archivo se vincula a un paso y a F-008 o F-009. DT-004, DT-017, DT-019, DT-020 y DT-022 quedan fuera, con su porqué (§7) |
| 7 | Lotes ≤ ~200 con estimación y referencia | ✅ | ~25, ~95, ~25 y 0, cada uno con su línea `Estimación: … · referencia: …` (VS-005 lotes 1, 2 y 3, VS-004 lote 2) y la corrección por el desvío de VS-005 (−2 %, −20 %, −20 %) |
| 8 | Librerías con versión verificada | ✅ | No hay librerías nuevas. Lo que se usa de Vite 8.3.5, Playwright 1.64.1, Rolldown, MDN, WebKit y Vercel está verificado en Context7 el 2026-12-03 (tabla de arriba, con su ID). Lo que Context7 no tenía (pantalla al abrir, `apple-touch-startup-image`) **no** se usa y queda para la foto (R-3) |
| 9 | Ninguna pieza del stack elegida en silencio | ✅ | "Piezas del stack por decidir": ninguna; la alternativa con dependencia se descarta por escrito (§2.2) |
| 10 | Interfaces completas | ✅ | §5.1: cabecera exacta, manifiesto exacto, PNG con puntos de muestra, medidas de la pantalla completa simulada y tiempos. §5.2: `COPY_PREFIX`, `NETWORK_WAIT_MS`, `appFilesIn`, `pickOpening` y `saveCopy`, con firma, reglas y errores; los tipos del ayudante. §5.3: `APP_NAME`, `expectNothingStored`, `waitForOfflineCopy` y `app-server.ts` (modos, versiones, marcas, registro). Sin `data-testid` nuevos |
| 11 | Textos exactos = diseño | ✅ | §5.1, contra F-008 §5.8 y F-009 §5.2: `Contapp`, `Borrar`, `Escribe una palabra o frase`, `Vocales`, `Consonantes`, `Números`, `Otros` y el aviso con `\u{00A1}` y `\u{1F60A}` y espacios normales (= `NOTICE_TEXT`). Ninguno nuevo en la pantalla |
| 12 | Lecciones de medidas y tiempos; reglas de carpeta buscadas | ✅ | P-2 (posiciones): L-015, L-040, L-044, L-047, L-068, L-101, L-113 · P-3 y P-6 (aviso): L-092 · P-7 (tiempo): L-092, L-076. Reglas buscadas en el código: `coder.md:16` (zona sin `public` ni `vite.config.ts`), `tsconfig.json:6,11`, `eslint.config.js:8`, `vitest.config.ts:7`, `playwright.config.ts:5,18,36`, `stryker.config.json:6`; búsqueda de `.route(`, `setOffline`, `serviceWorker` y `networkidle` en `tests/` |
| 13 | Lo que ya se escapó antes | ✅ | L-031: ningún paso reescribe el campo (§3, convenciones) · L-042: `APP_NAME` en una sola constante, y `screenText` la usa · L-057: DT-017, DT-019, DT-020 y DT-022 nombradas y dejadas con su porqué (§7) · L-081: `offlineCopy.ts` propuesto a la mutación (Q-2); `serviceWorker.ts`, no (§2.5) · L-090: el "terminado" de cada paso son sus propias pruebas; la E2E completa, solo al cierre del lote (§3 y §4) |
| 14 | Variables solo con nombre; generados por etiqueta; línea de aprobación | ✅ | Solo `E2E_BASE_URL` (ya existe), sin valor. Archivos generados: `public/apple-touch-icon.png` (por su nombre, con el comando que lo genera) y `dist/sw.js`. `**Aprobación del plan:** Pendiente` en la línea 2 |
| 15 | Prueba del tester | ❌ (decisión del usuario, Q-1) | **Sí** para TC-115 a TC-121 y TC-129: interfaces de §5.1 a §5.3, sin leer `src/`. **Sí en el papel** para TC-122 a TC-128, con el servidor de §5.3 y las funciones de §5.2, **pero** su ejecución en WebKit depende de Q-1: si WebKit de Playwright no corre el ayudante, cambia dónde corren esas pruebas |
| 16 | Prueba del coder | ✅ | Cada paso se construye con §2.4 (código de `vite.config.ts`, del registro, del SVG y de la cabecera escrito) y §5.2, y se explica en dos frases ("Qué es, en sencillo"). P-3, P-6, P-9 y P-10 no tienen código de la app |

STATUS: DONE
