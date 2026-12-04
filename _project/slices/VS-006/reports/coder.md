# Lote 1 — VS-006
**Fecha:** 2026-12-04 · **Rama:** feature/VS-006-instalar-sin-internet

## Pasos construidos
| Paso | Commits (test → feat → refactor) | Casos de prueba cubiertos | Razón del rojo |
|---|---|---|---|
| P-1 | `c5e4284` (tester) → `9050662` → sin refactor | TC-115 (2 pruebas) | `link rel="manifest"`: esperado 1, hay 0 · `link rel="apple-touch-icon"`: esperado 1, hay 0 |
| P-2 | `c5e4284` (tester) → `16bbdcf` → sin refactor | TC-116, TC-117 (13 pruebas) | Con solo P-1: TC-116 `display of the manifest`: esperado `standalone`, recibido `undefined` · TC-117 cabecera `theme-color tags`: esperado 2, hay 0. Disposición y teclado de TC-117 son control (pasan desde el rojo) |
| P-3 | `c5e4284` (tester) → sin código → — | TC-118, TC-119 (6), TC-120 | Rojo del lote: sin manifiesto no hay `start_url` que abrir (visto en la corrida de rojo: `link rel="manifest"`, hay 0). En verde con P-2 sin código nuevo |

## Explicación para el usuario
### P-1 — Nombre e ícono para la pantalla de inicio
La app ahora publica una "tarjeta de presentación" (`public/manifest.webmanifest`) que dice que se llama `Contapp`. También publica una imagen cuadrada de 180 × 180 con el dibujo «a b 1» (`public/apple-touch-icon.png`). Esa imagen se obtuvo tomándole una "foto" con el motor de Safari al dibujo original (`src/appIcon.svg`). En `index.html`, dos líneas `<link>` le dicen al iPhone dónde están la tarjeta y la imagen.

### P-2 — Abrir a pantalla completa
En la tarjeta se agregó "ábreme como app" (`display: standalone`), empezando en la dirección de siempre. En `index.html`, tres líneas `<meta>` le dicen al iPhone que la página tiene modo claro y oscuro y de qué color pintar la franja de la hora en cada uno: blanco o pizarra. En `src/styles.css` solo cambió un comentario que recuerda que ese color está escrito en los dos sitios. Dentro de la pantalla no cambia nada.

### P-3 — Todo igual desde el ícono
No lleva código. Las pruebas abren la app por la dirección de inicio que declara la tarjeta, con el tamaño de pantalla completa, y comprueban que contar, avisar y borrar funcionan igual, que abre vacía y que no pide permisos.

## Estado de las pruebas
- **Revisión estática** (`npm run check`): ok.
- **Unitarias** (`npm run test:unit`): 628/628.
- **E2E completa** (`npm run test:e2e`, con `--output` en el scratchpad y `--reporter=line`): 520 pruebas, 8 procesos: **485 en verde, 8 en rojo por tiempo agotado (30 s), 27 omitidas** (7,2 min).
- **Repetición L-076** (`--last-failed --workers=1`): **8/8 en verde** (15,6 s). Total efectivo: 493 en verde, 0 en rojo, 27 omitidas.
  - Los 8: TC-063 (3), TC-053, TC-118, TC-119 "atrás y adelante", TC-087 (2).
- **E2E del lote** (`home-screen.spec.ts`, 24): en verde dentro de la completa, contando TC-118 y TC-119 "atrás y adelante" con su repetición.
- **P-3:** TC-118 a TC-120 en verde. P-3 no tiene commit ni cambios en `src/`, `index.html` o `public/` (`git diff --stat HEAD -- src index.html public` vacío tras el commit de P-2).
- **Capturas** (`npx playwright test --project=captures --output=_project/slices/VS-006/evidence/capturas/lote-1`): 140/140; **32 archivos `f008-…`** en la carpeta (16 en claro y 16 en oscuro). Miré dos (recién abierta 390 × 797 claro; aviso con teclado 320 × 288 oscuro): se ven como se espera.

## Líneas de app
`git diff --numstat c5e4284 -- src index.html public`: `index.html` +5, `public/manifest.webmanifest` +8, `src/appIcon.svg` +8, `src/styles.css` +2 −1. **Total 23 agregadas** (estimación ~25); en `src/`, 10 agregadas y 1 quitada (estimación ~9). El PNG (4330 bytes) es generado y no cuenta.

## Variables de entorno nuevas
- Ninguna.

## Desviaciones del plan
- Ninguna en el código. El PNG lo generé yo con el comando exacto de §2.4 (la guarda lo permitió).
- Los commits `feat(P-1)` y `feat(P-2)` **no llevan la línea `Co-Authored-By`**: la guarda bloquea los caracteres `<` y `>` en los comandos y no busqué otra vía.

## Pendientes para el Manager
- **Revisar el puerto 4173** (L-067): la corrida colgada (tarea `bj50linia`, ver abajo) terminó sola o la cerraron, con código 127 y sin resumen, después de escrito este reporte. No pude comprobar si su servidor sigue vivo.
- Quedan sin commit `_project/slices/VS-006/evidence/capturas/` y este reporte.

## Fallo sin explicar
1. **Corrida colgada.** Comando: `npx playwright test tests/e2e/home-screen.spec.ts --project=iphone --reporter=line` (con P-2 en la carpeta, antes de su commit). Imprimió el comienzo de la prueba 24 de 24 (TC-120) y no imprimió resumen; seguía así más de 20 min después de lanzada y yo no podía detenerla. Más tarde terminó con **código de salida 127**, también sin resumen; no sé qué la cerró, ni si se colgó en TC-120 o al cerrar. TC-120 sola pasó (8,3 s) y pasó en la completa.
2. **TC-119 "volver atrás y otra vez adelante": falló 2 de 4** por `Test timeout of 30000ms exceeded`: falló en la corrida colgada y en la completa con 8 procesos (ahí, en `locator.textContent`); pasó sola (28,5 s, con la corrida colgada todavía abierta) y en la repetición con 1 proceso. En la corrida colgada, la foto de la página del error muestra la app vacía con los 4 conteos en 0.
   - Evidencia: `test-results/home-screen-TC-119-—-casa--020b8-in-aviso-CA-67-C-010-D-017--iphone/` (`error-context.md` y `trace.zip`, de la corrida colgada; la próxima corrida de Playwright sin `--output` la borra). Salida completa de la corrida con 8 procesos: `C:\Users\USUARIO\AppData\Local\Temp\claude\293a3372e17fa8eb\bb071061-29dd-4e4a-9bb4-7fedaeb23d0e\tasks\be81nub4i.output`.
   - Causa que sospecho, sin comprobar: carga de la máquina (L-076), agravada por la corrida colgada. El tiempo de 28,5 s sola está muy cerca del límite: conviene mirarla en la CI.

## Lecciones propuestas
- En el paquete o en la guarda del coder, prever la línea `Co-Authored-By` (p. ej. permitir `<` `>` dentro del mensaje de commit) — hoy la guarda y la atribución chocan.
- Dar a los agentes una forma de detener sus propias corridas colgadas, o poner `--global-timeout` en las corridas E2E — una corrida sin tope quedó viva y no se pudo cerrar.

## Autorrevisión
**Rondas:** 2 · **Ronda 1:** 0 ❌ → sin commits de refactor · **Ronda 2:** 0 ❌ · **Líneas en src/:** 10 (+23 contando `index.html` y `public/`; estimación del plan: ~25, `src/` ~9)

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | TDD visible | ✅ | `git log --oneline main..HEAD`: `c5e4284 test(acceptance)` → `9050662 feat(P-1)` → `16bbdcf feat(P-2)`. P-3 sin código |
| 2 | Rojo leído | ✅ | Columna "Razón del rojo"; TC-116 y la cabecera se corrieron en rojo con P-1 ya en su commit |
| 3 | Verde fresco | ✅ | `npm run build` antes de las corridas por paso; sin cambios de código desde `16bbdcf`. No pude revisar el puerto 4173 (`netstat` no permitido); el paso de rojo a verde con archivos que solo existen en esta carpeta muestra que se sirvió esta compilación. La completa pudo reutilizar el servidor de la corrida colgada, que sirve el mismo `dist/` |
| 4 | Ninguna prueba ablandada | ✅ | `git diff c5e4284..HEAD --stat -- tests` vacío |
| 5 | Sin "solo esta" ni "saltar" | ✅ | Búsqueda de `.only(` y `test.skip(` en `tests/`: 0 resultados. Las 27 omitidas son `test.fixme` anteriores (reporte del tester) |
| 6 | Alcance | ✅ | `git diff c5e4284..HEAD --stat`: `index.html`, `public/apple-touch-icon.png`, `public/manifest.webmanifest`, `src/appIcon.svg`, `src/styles.css`, todos en los archivos de P-1 y P-2 |
| 7 | Configuración sin tocar | ✅ | `playwright.config.ts`, `package.json`, `tsconfig.json`, `eslint.config.js`: sin diferencias; `vite.config.ts` no se creó (es del lote 2) |
| 8 | Interfaces exactas | ✅ | `<head>` y manifiesto copiados de §2.4 y §5.1; TC-115, TC-116 y TC-117 cabecera comparan los valores exactos |
| 9 | Caracteres especiales y banderas | ✅ | No agregué escapes ni expresiones regulares |
| 10 | Pantalla (filas 1 a 7 de design-system) | ✅ | 1–4: la pantalla no cambia (E2E completa y capturas). 5: sin CSS nuevo; los colores escritos en `theme-color` y en `appIcon.svg` los fija el plan (§2.4) y F-008 §5.1. 6: sin controles ni textos nuevos. 7: TC-117 disposición a 390 y 320 |
| 11 | Refactor acotado | ✅ | No hubo refactor |
| 12 | Sin restos | ✅ | Búsqueda de `console.log`, `TODO`, `FIXME` en `src/`: 0 resultados |
| 13 | Tamaño | ✅ | 23 líneas agregadas contra ~25 (sección "Líneas de app") |
| 14 | Saboteador | ✅ | P-1: sin `<link rel="manifest">` falla TC-115 (nombre); sin `<link rel="apple-touch-icon">`, TC-115 (ícono). P-2: sin `"display": "standalone"` falla TC-116; sin los `theme-color`, TC-117 cabecera. P-3 (sin código propio; depende de `"start_url"`): sin ese campo fallan TC-118 a TC-120. Razonado sobre las aserciones y visto en los rojos; no hice daños nuevos |
| 15 | Prueba del usuario | ✅ | "Explicación para el usuario"; no hay funciones nuevas |

STATUS: DONE

# Lote 2 — VS-006
**Fecha:** 2026-12-04 · **Rama:** feature/VS-006-instalar-sin-internet (sin subir)

## Pasos construidos
| Paso | Commits (test → feat → refactor) | Casos de prueba cubiertos | Razón del rojo |
|---|---|---|---|
| P-4 | `199db84` (tester) → `8939a0f` → sin refactor | TC-125 "con internet" y `/sw.js` sin `import`; TC-025; unitarias `appFilesIn` y `saveCopy` (27) | E2E TC-125 (3) y TC-025: `waitForOfflineCopy` recibe `no active service worker`. Unitarias, con un esqueleto vacío sin commit: 23 aserciones (p. ej. `expected [] to deeply equal [ '/manifest.webmanifest', …(3) ]`; `promise resolved "undefined" instead of rejecting`). 4 pasaban con el esqueleto porque esperan "nada" (3 listas vacías y "la copia ya tiene `/`") |
| P-5 | `199db84` (tester) → `cb5094c` → sin refactor | TC-122 (3), TC-123, TC-125 sin conexión; unitarias `pickOpening` reglas 1 a 3 (12) | E2E, con la compilación de P-4: `page.reload` / `page.goto`: `Failure when receiving data from the peer` (6 en rojo, TC-124 incluida). Unitarias, con un esqueleto sin commit: 12/12 en la aserción (`opening.response` no es la respuesta esperada; `fromNetwork` falso en vez de verdadero) |
| P-6 | `199db84` (tester) → sin código → — | TC-124, TC-126 | TC-124: la recarga sin conexión no abría (rojo de arriba). TC-126 es control: pasaba desde el rojo. Ambas en verde con P-5 |

No escribí pruebas propias: el rojo es el commit del tester y cubre lo construido.

## Explicación para el usuario
### P-4 — La copia de la app en el celular
Se agregó el **ayudante** (`src/serviceWorker.ts`), un programa pequeño que vive en el celular. La primera vez que la app abre con internet, el ayudante pide la página y guarda una copia de los archivos de la app. Esa lógica está en `src/offlineCopy.ts`: lee en la página qué archivos nombra y los guarda **todos o ninguno**. La página principal se guarda de última, así que una copia que la tiene está completa. En `src/main.ts` se le pide al navegador que instale el ayudante, y `vite.config.ts` hace que se publique como `/sw.js`. Lo que el niño escribe nunca pasa por ahí.

### P-5 — Abrir sin internet
Cuando se abre la app, el ayudante intenta primero internet. Si internet falla o responde mal, abre la copia. Si nunca hubo copia, deja que el iPhone muestre su propio error. Para los demás archivos (dibujos, código, colores) mira primero la copia y, si no están, los pide a internet. Todavía **no** hay límite de espera para un wifi que no contesta, ni se cambia la copia cuando hay versión nueva: eso es el lote 3.

### P-6 — Usar todo sin internet
No lleva código. Las pruebas comprueban que sin internet se cuenta, se pinta, se avisa y se borra igual, y que si la conexión se va o vuelve no aparece ningún mensaje ni sale lo escrito.

## Estado de las pruebas
- **Revisión estática** (`npm run check`): ok.
- **Unitarias** (`npm run test:unit`): 667/667.
- **E2E completa** (`npm run test:e2e -- --global-timeout=900000 --reporter=line --output=<scratchpad>/e2e-full`): 529 pruebas, 8 procesos: **502 en verde, 27 omitidas, 0 en rojo** (4,1 min). No hubo que repetir ninguna.
- **E2E del lote:** `offline.spec.ts` 9/9 (sola, con 1 proceso: 21,6 s, y dentro de la completa); `typing.spec.ts` 7/7 con TC-025.
- **Capturas** (`npx playwright test --project=captures --output=_project/slices/VS-006/evidence/capturas/lote-2 --global-timeout=900000 --reporter=line`): **152/152** (1,6 min), con las 12 `f009-…`. Miré dos (sin conexión vacía 390 × 797 claro; aviso sin conexión 320 × 548 oscuro): la app se ve completa, con sus dibujos.
- **`dist/sw.js`:** existe (1,27 kB); la prueba "sin ningún `import`" está en verde.

## Líneas de app
`git diff --numstat 199db84..HEAD`: `src/offlineCopy.ts` +47, `src/serviceWorker.ts` +54, `src/main.ts` +7, `vite.config.ts` +14. **`src/`: 108** (estimación ~80, **+35 %**) · **total: 122** (estimación ~95, +28 %). Por debajo del tope de ~200. El desvío está sobre todo en `serviceWorker.ts` (54 contra ~30): tipos escritos a mano, comentarios y líneas en blanco.

## Variables de entorno nuevas
- Ninguna.

## Desviaciones del plan
- Ninguna en el código.
- Detalle de P-4: al instalarse, "si falla, no se instala" incluye que `/` responda sin `ok` (p. ej. 500): en ese caso no se guarda nada.
- Los commits `feat` **no llevan la línea `Co-Authored-By`**: la guarda bloquea `<` y `>` (L-046).

## Pendientes para el Manager
1. **`npx knip` NO se corrió:** mi guarda no lo permite. Falta comprobar que no marque `src/serviceWorker.ts` como archivo sin uso (P-4, R-8). Si lo marca, hay que consultar (sería un `knip.json`).
2. **Subir la rama y mirar la CI:** el ayudante en WebKit sobre Linux solo se ha probado en Windows (Q-1). El tiempo local de la completa no sirve para comparar R-9 con la CI.
3. **Observación para P-8 o breaker-code (no la cambié):** el manifiesto y el ícono no llevan código de contenido en el nombre y se sirven "primero la copia", y la copia se nombra solo por la huella del HTML. Una versión que cambie **solo** uno de esos dos archivos, con el mismo HTML, seguiría entregando el viejo. Sale de leer el código y §5.2; no lo probé.
4. **Observación (R-5):** al instalarse solo compruebo que `/` responda `ok`; R-5 habla además de "tipo `basic` y misma dirección", que el plan ubica al guardar después de abrir con la red (P-8). Conviene decidir si el `install` también debe exigirlo.
5. **Sin verificar en lo publicado:** las E2E usan el servidor de prueba sobre `dist/`. El camino sin conexión contra Vercel (sus cabeceras) se prueba en P-9 o con el modo avión en la preview.
6. Queda sin commit `_project/slices/VS-006/evidence/capturas/lote-2/` y este reporte.
7. No pude revisar si quedó vivo algún servidor en el puerto 4173 (L-067). Las dos corridas de cierre terminaron solas y con resumen.

## Fallo sin explicar
Ninguno.

## Lecciones propuestas
- Permitir al coder `npx knip` en su guarda, o dejar escrito en el plan que lo corre el Manager — el plan pide consultarlo según su resultado y el coder no puede ejecutarlo.

## Autorrevisión
**Rondas:** 2 · **Ronda 1:** 0 ❌ → sin commits de refactor · **Ronda 2:** 0 ❌ · **Líneas en src/:** 108 (estimación del plan: ~80)

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | TDD visible | ✅ | `git log --oneline`: `199db84 test(acceptance)` → `8939a0f feat(P-4)` → `cb5094c feat(P-5)`. P-6 sin código |
| 2 | Rojo leído | ✅ | Columna "Razón del rojo", leída antes de cada `feat` |
| 3 | Verde fresco | ✅ | `npm run build` antes de las corridas E2E; la completa y las capturas, con el código de `cb5094c`. `offline.spec.ts` sirve el `dist/` recién compilado desde su propio servidor |
| 4 | Ninguna prueba ablandada | ✅ | `git diff 199db84..HEAD --stat`: ningún archivo de `tests/` |
| 5 | Sin "solo esta" ni "saltar" | ✅ | Búsqueda de `.only(` y `test.skip(` en `tests/` y `src/`: 0 resultados. Las 27 omitidas son las mismas del lote 1 |
| 6 | Alcance | ✅ | Solo `src/main.ts`, `src/offlineCopy.ts`, `src/serviceWorker.ts` y `vite.config.ts` (P-4 y P-5). Búsqueda en `src/` de `NETWORK_WAIT_MS`, `waitMs`, `clients.claim`, `postMessage`, `controllerchange`, `visibilitychange`: 0 resultados (nada de P-7 ni P-8) |
| 7 | Configuración sin tocar | ✅ | Solo `vite.config.ts`, que pide P-4; `tsconfig.json`, `eslint.config.js`, `playwright.config.ts`, `package.json` y `stryker.config.json` sin diferencias |
| 8 | Interfaces exactas | ✅ | `COPY_PREFIX`, `appFilesIn`, `saveCopy` y `pickOpening` (dos parámetros) y los tipos de §5.2; `vite.config.ts` y el registro de `main.ts` como en §2.4. Solo `serviceWorker.ts` importa `offlineCopy.ts` (búsqueda en `src/`) |
| 9 | Caracteres especiales y banderas | ✅ | Sin escapes nuevos; la única expresión regular (`appFilesIn`) no usa la bandera `i` |
| 10 | Pantalla (filas 1 a 7 de design-system) | ✅ | No aplica: sin pantalla, textos ni CSS nuevos (E2E completa y capturas) |
| 11 | Refactor acotado | ✅ | No hubo refactor |
| 12 | Sin restos | ✅ | Búsqueda de `console.log`, `TODO`, `FIXME` en `src/`: 0 resultados; los esqueletos del rojo quedaron reemplazados. `knip` pendiente (punto 1 de "Pendientes") |
| 13 | Tamaño | ✅ | 108 en `src/` contra ~80 (+35 %); 122 en total contra ~95; bajo el tope de ~200 |
| 14 | Saboteador | ✅ | P-4: sin `event.waitUntil(saveFirstCopy())` no hay copia y falla TC-125 con internet; sin el registro en `main.ts`, igual (`no active service worker`, visto en el rojo). P-5: sin `event.respondWith(...)` fallan TC-122 y TC-123 (visto en el rojo). P-6 (sin código propio): depende de "primero la copia" en `appFile`; sin ella TC-122 y TC-124 abren sin código ni estilos. Razonado sobre las aserciones y los rojos; no hice daños nuevos |
| 15 | Prueba del usuario | ✅ | "Explicación para el usuario" |

STATUS: DONE

# Lote 3 — VS-006
**Fecha:** 2026-12-04 · **Rama:** feature/VS-006-instalar-sin-internet (sin subir)

## Pasos construidos
| Paso | Commits (test → feat → refactor) | Casos de prueba cubiertos | Razón del rojo |
|---|---|---|---|
| P-7 | `a48b38c` (tester) → `53ebcd9` → sin refactor | TC-127 (E2E x2 y unitarias de tiempo) | Unitarias, 8 en la aserción: `expected undefined to be 2500`; `settled at 2500 ms: expected false to be true`; `at 2500 ms: expected undefined to be Response`; sin copia, `the copy looked for when the limit passed: expected "vi.fn()" to be called`. Las otras 4 de TC-127 pasaban desde el rojo (controles y casos sin límite). E2E x2: `page.reload` / `page.goto: Timeout 10000ms exceeded` esperando `commit` (el ayudante esperaba a la red para siempre) |
| P-8 | `a48b38c` (tester) → `6758896` → sin refactor | TC-128 (E2E x4, 1 de control, y unitarias de borrado) | Unitarias, 4: la lista de cachés conservaba `contapp-0000000000000000` (y las demás copias viejas) junto a la nueva. E2E x3: `waitForOfflineCopy` recibe `the / of the copy does not name /assets/v2-index-D1W92U1F.js`. El control de TC-128 y la unitaria de control pasaban desde el rojo |

- Corrí el rojo antes de escribir código: unitarias 12 en rojo y 44 en verde; `offline.spec.ts` 5 en rojo y 10 en verde.
- El commit de P-7 se hizo con las 4 unitarias de P-8 todavía en rojo (lote en rojo de una vez, L-090): 680/684.
- No escribí pruebas propias ni toqué las del tester.

## Explicación para el usuario
### P-7 — Wifi que no contesta
Al abrir la app, el ayudante le da a internet **2,5 segundos**. Si en ese tiempo no responde, abre la copia guardada en el celular, así la pantalla aparece en 3 segundos o menos. Si no hay ninguna copia, no tiene otra cosa que mostrar y sigue esperando a internet. La regla está en `src/offlineCopy.ts` (`pickOpening`) y `src/serviceWorker.ts` le pasa el tiempo.

### P-8 — Versión nueva
Cada vez que la app abre con internet, el ayudante guarda la copia de **esa** versión mientras la pantalla ya se está viendo. La copia nueva se guarda entera, y solo entonces se borra la anterior; si algo falla a medias, queda la anterior completa. Antes de guardar revisa que la respuesta sea buena y venga de la misma dirección de la app. Con la app abierta no cambia nada. Archivos: `src/offlineCopy.ts` (`saveCopy`) y `src/serviceWorker.ts` (`openApp`).

## Estado de las pruebas
- **Revisión estática** (`npm run check`): ok.
- **Unitarias** (`npm run test:unit`): **684/684**.
- **E2E del lote:** `npx playwright test tests/e2e/offline.spec.ts --project=iphone --workers=1`: **15/15** (39,4 s).
- **E2E completa** (`npm run test:e2e -- --global-timeout=580000 --reporter=line --output=<scratchpad>/e2e-full`): 535 pruebas, 8 procesos: **508 en verde, 27 omitidas, 0 en rojo** (4,4 min). TC-127 pasó en la corrida completa; no hubo que repetir nada.
- **Capturas** (`npx playwright test --project=captures --output=_project/slices/VS-006/evidence/capturas/lote-3 --global-timeout=580000 --reporter=line`): **152/152** (1,5 min). **No comparé los hash con las del lote 2** (L-095): mi guarda no tiene un comando para eso.
- Antes del cierre corrí `npm run build`: `dist/sw.js` 1,68 kB; la prueba "sin ningún `import`" está en verde.

## Líneas de app
`git diff --shortstat 1a62d8a..HEAD -- src/`: **42 agregadas, 11 quitadas** (neto +31) en 2 archivos: `src/offlineCopy.ts` +21 −4, `src/serviceWorker.ts` +21 −7. Estimación ~25: **+68 %** por líneas agregadas (+24 % neto). Bajo el tope de ~200. El desvío está en `serviceWorker.ts` (21 contra ~10: la condición de qué respuesta se guarda, en su propia función, y sus comentarios).

## Variables de entorno nuevas
- Ninguna.

## Desviaciones del plan
- Ninguna en el código. Las preguntas 1 a 3 del tester no se construyeron (bordes que esperan, decisión del usuario): `install` sigue como en P-4.
- Los commits `feat` no llevan la línea `Co-Authored-By`: la guarda bloquea `<` y `>` (L-046).

## Pendientes para el Manager
1. **`npx knip`** y **subir la rama** (mirar TC-127 en la CI, Linux): quedan para ti.
2. **Posible hueco, para breaker-code (sale de leer el código, no lo probé):** leí "de la misma dirección" (§2.4) como "del mismo origen". Con eso, si alguien **abre en el navegador** otra ruta de la app que responda bien (p. ej. `/manifest.webmanifest` o el ícono), el ayudante la tomaría como la página: la guardaría como `/` de una copia nueva y borraría la buena, hasta la siguiente apertura de `/` con internet. Desde el ícono instalado solo se abre `/`. Si se quiere cerrar, la salida probable es guardar solo cuando la ruta sea `/`; es una decisión, no la tomé.
3. **La condición "buena, `basic` y de la misma dirección" no tiene prueba que la muerda:** si se quita `isAppPage`, no sé de ninguna prueba que falle (R-5 la deja a revisión de código).
4. **Para breaker-code (leído, no probado):** (a) si internet responde bien pero **después** de 2,5 s, se abre la copia y esa apertura no la renueva (es lo que dice el plan; con una red siempre lenta la versión nueva no llegaría); (b) dos aperturas a la vez de versiones distintas (dos pestañas justo al publicar) podrían borrarse la copia una a la otra.
5. No pude revisar si había otro servidor vivo en el puerto 4173 antes de la E2E completa (`reuseExistingServer`, L-067). `offline.spec.ts` y las capturas sin conexión usan su propio servidor sobre `dist/`.

## Fallo sin explicar
Ninguno.

## Lecciones propuestas
- Ninguna nueva.

## Autorrevisión
**Rondas:** 2 · **Ronda 1:** 0 ❌ → sin commits de refactor · **Ronda 2:** 0 ❌ · **Líneas en src/:** 42 agregadas (estimación del plan: ~25)

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | TDD visible | ✅ | `git log --oneline`: `a48b38c test(acceptance)` → `1a62d8a docs` → `53ebcd9 feat(P-7)` → `6758896 feat(P-8)` |
| 2 | Rojo leído | ✅ | Columna "Razón del rojo", leída antes del primer `feat`; la de P-8 se volvió a ver después de P-7 (4 unitarias y 3 E2E) |
| 3 | Verde fresco | ✅ | `npm run build` antes del cierre; unitarias, E2E completa y capturas con el código de `6758896`. Ver "Pendientes" 5 |
| 4 | Ninguna prueba ablandada | ✅ | `git diff --stat a48b38c..HEAD`: solo `src/offlineCopy.ts`, `src/serviceWorker.ts` y `VS-006.md` (commit `1a62d8a`, previo al lote) |
| 5 | Sin "solo esta" ni "saltar" | ✅ | Búsqueda de `.only(` y `test.skip(` en `tests/` y `src/`: 0 resultados |
| 6 | Alcance | ✅ | Solo los 2 archivos del mapa de P-7 y P-8 |
| 7 | Configuración sin tocar | ✅ | El mismo `--stat`: ningún archivo de configuración |
| 8 | Interfaces exactas | ✅ | `NETWORK_WAIT_MS = 2500`, `pickOpening(network, readCopy, waitMs?)`, prefijo `contapp-`; solo `serviceWorker.ts` importa `offlineCopy.ts` (búsqueda en `src/`) |
| 9 | Caracteres especiales y banderas | ✅ | Sin escapes ni expresiones regulares nuevas |
| 10 | Pantalla (filas 1 a 7 de design-system) | ✅ | No aplica: sin pantalla, textos ni CSS |
| 11 | Refactor acotado | ✅ | No hubo refactor |
| 12 | Sin restos | ✅ | Búsqueda de `console.log`, `TODO`, `FIXME` en `src/`: 0 resultados; sin funciones sin usar (`npm run check` ok; `knip` lo corre el Manager). `clients.claim`, `postMessage`, `controllerchange`, `visibilitychange`: 0 resultados |
| 13 | Tamaño | ✅ | 42 agregadas contra ~25 (+68 %), neto +31; bajo el tope de ~200 |
| 14 | Saboteador | ✅ | P-7: sin `NETWORK_WAIT_MS` en la llamada de `openApp` fallan las E2E de TC-127; sin la carrera de `answerInTime`, la unitaria "at 2500 ms it opens the copy". P-8: sin `event.waitUntil(...)` fallan 3 E2E de TC-128; sin el borrado, 4 unitarias de TC-128 (todo visto en los rojos). La condición `isAppPage` no está cubierta (Pendientes 3) |
| 15 | Prueba del usuario | ✅ | "Explicación para el usuario" |

STATUS: DONE
