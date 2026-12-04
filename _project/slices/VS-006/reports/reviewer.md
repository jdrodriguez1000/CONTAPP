# Revisión de calidad — VS-006 — ronda 1
**Fecha:** 2026-12-04 · **Rama revisada:** `feature/VS-006-instalar-sin-internet` (HEAD `bb23582`; último commit de código o pruebas `b7d79af`) vs. `main` · **Nivel de riesgo:** Alto (1, 5, 7), aprobado por el usuario

## Resumen
El código de la app es corto, claro y copia el plan al pie de la letra: `src/offlineCopy.ts` (64 líneas), `src/serviceWorker.ts` (68), `src/main.ts` (+7), `vite.config.ts` (14), `index.html` (+5), el manifiesto, el SVG y un comentario en `styles.css`. Tipos, lint (complejidad ≤ 10), knip y las 684 unitarias en verde; TDD visible en los 3 lotes con código; ningún archivo fuera del plan. **Mutación de `offlineCopy.ts`: 100 % (52 de 52 mutantes muertos, ningún sobreviviente).**
**0 Bloqueantes.** 4 hallazgos: **del cambio**, 1 Deuda técnica (≈ 90 líneas de ayudas de prueba copiadas de `home-screen.spec.ts` a `published.spec.ts`, punto 1 del Manager), 1 Refactor futuro (22 líneas copiadas entre TC-118 y TC-124) y 1 Deuda técnica (la condición `isAppPage` sin prueba, punto 2 del Manager); **preexistente**, 1 Deuda técnica (DT-017, DT-019, DT-020 y DT-022 siguen abiertas; cambian sus números de línea).

## Resultado de las herramientas
| Revisión | Comando | Resultado |
|---|---|---|
| 1. Duplicación | `npx jscpd src tests --min-lines 10` | 17 clones (350 líneas, 2,50 %), **todos en `tests/`**; en `src/` y en el CSS, 0. **7 del cambio:** 6 entre `tests/e2e/home-screen.spec.ts` y `tests/e2e/published.spec.ts` (`:35-53` ≈ `:630-647`; `:87-164` ≈ `:647-718`; `:126-166` ≈ `:680-721`; `:170-183` ≈ `:740-752`; `:187-215` ≈ `:756-781`; `:220-238` ≈ `:787-804`) → hallazgo 1; y `home-screen.spec.ts:438-459` ≈ `offline.spec.ts:333-354` → hallazgo 2. **10 preexistentes**, los mismos de VS-005 con las líneas corridas 4 (la slice agregó 4 líneas de `import` arriba en `published.spec.ts`): `clear-button.spec.ts:420-430` ≈ `field-helpers.ts:53-63`; `colored-text.spec.ts:97-110` ≈ `published.spec.ts:425-439`; `colored-text.spec.ts:1018-1029` ≈ `:1037-1048`; `group-look.spec.ts:381-391` ≈ `published.spec.ts:348-357`; `notice.spec.ts:642-652` ≈ `:663-673`; `published.spec.ts:69-79` ≈ `skeleton.spec.ts:5-10`; `published.spec.ts:349-369` ≈ `:475-496`; `:349-360` ≈ `:576-587`; `:375-385` ≈ `:398-406`; `round1.spec.ts:14-27` ≈ `unit/round1.test.ts:4-14` → hallazgo 4. Ninguno de esos 10 cae en un bloque que esta slice agregó (lo nuevo de `published.spec.ts` son los `import`, la línea 80 `EVIDENCE` y `:624-854`) |
| 2. Complejidad | `npx eslint .` (regla `complexity: ["error", { max: 10 }]`) | Sin errores ni avisos. Las funciones nuevas de `src/` tienen como mucho 2 ramas |
| 3. Código sin uso | `npx knip` (en la carpeta de la rama, con `node_modules`, L-106) | **No marca `src/serviceWorker.ts`** (lo toma como entrada por `vite.config.ts`): R-8 del plan queda cerrado, no hace falta `knip.json` (punto 3 del Manager; pendiente 1 del coder, lote 3). **Nada nuevo de la slice:** `APP_NAME`, `readCopies`, `waitForOfflineCopy`, `startAppServer`, `AppServer` y `SeenRequest` se importan en otros archivos. Lo que marca es todo preexistente y ya conocido: 5 archivos de `.claude/hooks/` y la dependencia `jscpd` (falsos positivos, D-020; `jscpd` se usa con `npx`); `numberRow` (`tests/e2e/field-helpers.ts:194`) y el tipo `Key` (`tests/e2e/group-helpers.ts:8`): **DT-019**; el tipo `PaintClass` (`src/coloredText.ts:6`): interfaz pública del plan VS-003 §5.2, aclarado en VS-003, VS-004 y VS-005 |
| 4. Fuera de alcance | `git log --name-only --oneline main..HEAD -- src tests index.html public vite.config.ts stryker.config.json` contra el plan §3, §4 y §6 | Mapa de abajo: cada archivo tiene su paso. Ninguna dependencia nueva (`package.json` y lockfile sin cambios, plan §2.2). Sin `TODO`, código comentado ni `console.log` en `src/` |
| 5. Tipos | `npx tsc --noEmit` | Sin errores |
| 6. Pruebas | `npm run test:unit` | 9 archivos, **684/684 en verde**. Las E2E no las puedo correr (guarda): las leí completas y me apoyo en las corridas del coder (lote 3: 508 en verde, 27 omitidas, 0 en rojo) y del Manager (`clasificacion-9c.md`) |
| 7. TDD visible | `git log --oneline main..HEAD` y `git log --name-only` | Bien en los 4 lotes (abajo) |
| 8. Reglas del proyecto | Lectura del diff de `src/`, `index.html`, `public/` y `vite.config.ts` contra el plan §2.4 y §5 | Bien (abajo) |
| 9. Legibilidad | Lectura | Bien; 3 sugerencias de estilo |
| 10. Mutación | `npx stryker run` (`stryker.config.json`: `counting.ts`, `inputFilter.ts`, `offlineCopy.ts`, D-057) | 214 mutantes: 201 muertos, 8 sobrevivientes, 1 sin cobertura, 4 con error. **`offlineCopy.ts`: 52/52 muertos (100 %).** `counting.ts` 97,06 % e `inputFilter.ts` 93,55 %: **iguales a VS-005**, como pide el plan §2.5. Detalle en "Pruebas de mutación" |

**TDD visible:**
- Lote 1: `c5e4284` test(acceptance) (solo `tests/`) → `9050662` feat(P-1) (`index.html`, `public/`, `src/appIcon.svg`) → `16bbdcf` feat(P-2) (`index.html`, manifiesto, `src/styles.css`). P-3 sin código (`git diff -- src index.html public` vacío, como pide el plan).
- Lote 2: `57a30c4` chore (Manager: `stryker.config.json`, plan §2.3, D-057) · `199db84` test(acceptance) (solo `tests/`) → `8939a0f` feat(P-4) (`src/main.ts`, `offlineCopy.ts`, `serviceWorker.ts`, `vite.config.ts`) → `cb5094c` feat(P-5) (`offlineCopy.ts`, `serviceWorker.ts`). P-6 sin código.
- Lote 3: `a48b38c` test(acceptance) (solo `tests/`) → `53ebcd9` feat(P-7) → `6758896` feat(P-8) (solo `offlineCopy.ts` y `serviceWorker.ts`).
- Lote 4: `b7d79af` test(acceptance) (solo `published.spec.ts`, P-9). Sin código.
- Ningún `feat` toca archivos de prueba. Rojos leídos y escritos en `reports/tester.md` (lotes 1 a 4) y `reports/coder.md` (columna "Razón del rojo").

## Mapa de archivos
| Archivo | Paso(s) según los commits | ¿En el plan? (Sí / No / Tester / Manager / Generado) | Nota |
|---|---|---|---|
| `index.html` | `feat(P-1)` `9050662`, `feat(P-2)` `16bbdcf` | Sí (P-1, P-2, §2.4 punto 1, §5.1) | Las 3 `<meta>` y las 2 `<link>` con los atributos exactos de §5.1, después de `<title>`. Nada de lo prohibido (`status-bar-style`, `capable`, `startup-image`, `viewport-fit`) |
| `public/manifest.webmanifest` | `9050662`, `16bbdcf` | Sí (P-1, P-2) | Idéntico a §2.4: 6 campos, sin `icons`, `background_color` ni `theme_color` |
| `public/apple-touch-icon.png` | `9050662` | Generado (P-1, comando de §2.4) | 4330 bytes; TC-115 lee sus píxeles |
| `src/appIcon.svg` | `9050662` | Sí (P-1, §2.4 punto 2) | Idéntico letra por letra al SVG del plan; no se importa (knip no lo mira) |
| `src/styles.css` | `16bbdcf` | Sí (P-2, solo el comentario) | El comentario de `:root` pedido en P-2 |
| `src/main.ts` | `feat(P-4)` `8939a0f` | Sí (P-4, §2.4 punto 3) | El bloque del plan, igual: `PROD`, `"serviceWorker" in navigator`, `load`, `register("/sw.js").catch(() => undefined)`. No importa `offlineCopy.ts` |
| `src/offlineCopy.ts` | `8939a0f`, `cb5094c`, `53ebcd9`, `6758896` | Sí (P-4, P-5, P-7, P-8, §5.2) | `COPY_PREFIX`, `NETWORK_WAIT_MS`, `appFilesIn`, `pickOpening`, `saveCopy` con las firmas exactas de §5.2; `copyNameOf` y `answerInTime` privadas |
| `src/serviceWorker.ts` | `8939a0f`, `cb5094c`, `53ebcd9`, `6758896` | Sí (P-4, P-5, P-7, P-8, §5.2) | Tipos a mano idénticos a §5.2; importa solo `offlineCopy.ts`. Ver hallazgo 3 (`isAppPage`) |
| `vite.config.ts` | `8939a0f` | Sí (P-4, §2.4 punto 3) | Idéntico al bloque del plan |
| `stryker.config.json` | `chore` `57a30c4` | Manager (§2.3, Q-2, D-057) | Solo suma `src/offlineCopy.ts` a `mutate` |
| `tests/e2e/home-screen.spec.ts` | `c5e4284` | Tester (P-1 a P-3) | TC-115 a TC-120. Ver hallazgos 1 y 2 |
| `tests/e2e/offline.spec.ts` | `199db84`, `a48b38c` | Tester (P-4 a P-8) | TC-122 a TC-128. Ver hallazgo 2 |
| `tests/e2e/app-server.ts` | `199db84` | Tester (§5.3) | El servidor de prueba de §5.3 completo (`down`, `silent`, `publishVersion`, `upstream`, `requests`) |
| `tests/e2e/field-helpers.ts` | `c5e4284`, `199db84` | Tester (§5.3) | `APP_NAME`, `screenText` con él, `readCopies`, `expectNothingStored` con la regla de D-055 (sus llamadas viejas sin tocar), `waitForOfflineCopy` |
| `tests/e2e/typing.spec.ts` | `199db84` | Tester (P-4, TC-025) | Solo agrega `waitForOfflineCopy` antes de contar peticiones; sigue exigiendo cero |
| `tests/e2e/captures.spec.ts` | `c5e4284`, `199db84`, `a48b38c` | Tester (§4, lotes 1 a 3) | `f008-…` (32), `f009-…` (12); `F007_KEYBOARD` movida arriba sin cambiar su contenido; `blur` de D-059 en el lote 3 |
| `tests/e2e/published.spec.ts` | `b7d79af` | Tester (P-9) | `EVIDENCE` → VS-006, TC-115 (2), TC-116 y TC-122 publicadas. Ver hallazgo 1 |
| `tests/unit/offline-copy.test.ts` | `199db84`, `a48b38c` | Tester (P-4, P-5, P-7, P-8, §5.2) | 56 unitarias |
| `_project/slices/VS-006.md`, `_project/slices/VS-006/plan.md` | `docs(VS-006)` | Manager / planner | Definición y plan (ajustes de P-5 y P-6 aprobados el 2026-12-04, `0b76757`) |
| `_project/slices/VS-006/reports/{tester,coder,designer,breaker-code,breaker-user,clasificacion-9c}.md` | `docs(VS-006)` | Agentes / Manager | |
| `_project/slices/VS-006/evidence/humo-service-worker.md`, `comprobacion-iphone-lote1.md` | `docs(VS-006)` | Manager (§2.3 Q-1; §2.6) | |
| `_project/slices/VS-006/evidence/breaker-code/BRK-C.test.ts.txt`, `breaker-user/{BRK-U-reporter.ts.txt, BRK-U-repro.spec.ts.txt, results.txt}`, `breaker-user/shots/*.png` (7) | `bb23582` | Manager (etapa 9c) | Copias en `.txt`: no las corre ninguna suite ni las ve knip ni jscpd |
| `_project/slices/VS-006/evidence/capturas/lote-{1,2,3}/**` (456 archivos) | `docs(VS-006)` | Generado (coder, §4) | `lote-{1,2,3}/.last-run.json` los genera Playwright y quedaron en el commit otra vez, como en VS-003 a VS-005 (`.gitignore` pendiente, L-070) |

**Archivos del plan que no aparecen en el diff:** `_project/slices/VS-006/evidence/published/` (capturas `tc-116-al-abrir.png` y `tc-122-sin-conexion.png` del verde de P-9 sobre la preview del commit a aceptar) y `evidence/iphone-manual.md` + `evidence/iphone/` (P-10). Son de etapas que el Manager y el usuario hacen después de esta revisión; no son tema de código.

## Hallazgos
| # | Tipo (Bloqueante / Refactor futuro / Deuda técnica) | Origen (Del cambio / Preexistente) | Archivo:línea | Qué pasa (tipo de fallo) | Por qué importa | Sugerencia |
|---|---|---|---|---|---|---|
| 1 | **Deuda técnica** (§8 paso 2: atajo consciente, declarado por el tester en `tester.md` lote 4, pregunta 3). Nota: por el umbral de la tabla (bloques de más de ~10 líneas) el paso 1 diría Bloqueante; lo clasifico como deuda siguiendo el criterio que el proyecto ya aplica a los clones en pruebas (VS-003 hallazgo 1, VS-004 hallazgo 2, VS-005 hallazgo 1; checklist §2: "la duplicación en pruebas pesa menos"). Si el Manager o el usuario prefieren no sumar deuda, es un cambio solo de pruebas, de riesgo bajo, que cabe en una ronda 2 | Del cambio (las dos copias son nuevas) | `tests/e2e/published.spec.ts:630-804` ≈ `tests/e2e/home-screen.spec.ts:35-238` (6 clones de jscpd, ≈ 90 líneas distintas) | **Ayudas de prueba copiadas entre la prueba local y la publicada:** `declaredAddress`, `readManifest`, los colores `BOARD`/`VOWEL`/`CONSONANT`/`DIGIT`, `ICON_SIZE`, `COLOR_TOLERANCE`, `MARGIN`, los 12 puntos de `SAMPLES`, `decodeIcon` y los cuerpos de TC-115 (×2) y TC-116 están dos veces, casi letra por letra. Es la misma clase de deuda que DT-020 (local frente a publicada) | Si mañana cambia el ícono o el manifiesto (p. ej. otro color o un campo nuevo), hay que cambiar las dos copias; si se cambia una sola, la prueba local y la publicada dejan de pedir lo mismo sin que nada avise. Es la copia más grande del repositorio | Llevar esas ayudas a un archivo de ayudas compartido (p. ej. `tests/e2e/home-screen-helpers.ts`; un `.spec.ts` no puede importar otro): `declaredAddress`, `readManifest`, `SAMPLES` y sus colores, `decodeIcon` y una función `expectIconOfTheApp(page, context)` con las aserciones de TC-115; las dos pruebas la llaman. Exportar solo lo que se importa y correr `npx knip` (L-058). Propuesta: sumarlo a DT-020 y pagarlo en el lote de mantenimiento de pruebas (con DT-017, DT-019 y DT-022), como pidió el tester |
| 2 | Refactor futuro (§8 paso 3; precedente: VS-005 hallazgo 1) | Del cambio (las dos copias son nuevas) | `tests/e2e/home-screen.spec.ts:438-459` ≈ `tests/e2e/offline.spec.ts:333-354` (22 líneas) | **Recorrido de prueba copiado:** TC-118 y TC-124 repiten el mismo tramo ("ç" con el aviso a 4999 y 5000 ms, "sol" → `1/2/0/0` y `CVC`, Borrar, 100 "a" y el 101, Borrar y otra vez el foco) | Si cambia una regla de ese recorrido (p. ej. el tiempo del aviso, A-002), hay que cambiarla en dos pruebas; olvidar una deja una de las dos probando una regla vieja | Una función en `field-helpers.ts` (p. ej. `expectTheUsualRun(app)`) con el tramo común; TC-118 y TC-124 la llaman y cada una conserva solo lo suyo (TC-124: "a1" + `\u{0663}`). Junto con DT-022, en el lote de mantenimiento de pruebas |
| 3 | Deuda técnica (§8 paso 2: atajo consciente; el plan §8 R-5 dejó esta condición a "revisión de código" y no a una prueba) | Del cambio | `src/serviceWorker.ts:37-40` (usada en `:48`) | **Condición de guardado sin prueba que la muerda:** si se quita `isAppPage` (o solo su `!response.ok`), no falla ninguna prueba (pendiente 3 del coder, lote 3; `serviceWorker.ts` no entra en la mutación, plan §2.5). Hay dos partes distintas: (a) **`!response.ok` sí se alcanza**: con el ayudante activo y **sin** copia (el caso que deja DT-029), si la red responde 500, `pickOpening` devuelve esa respuesta con `fromNetwork: true` (regla 3) y solo `isAppPage` impide guardar la página de error como `/`; (b) **`type !== "basic"` y el origen no se alcanzan** con una dirección HTTPS (breaker-code, "Lo que revisé y resistió": una redirección de navegación llega como `opaqueredirect`, con `ok` falso, y el `fetch` es del mismo origen). No es un fallo de la app hoy | La parte (a) protege que el celular no guarde una página de error como si fuera la app: si un cambio futuro la borra por descuido, sin internet se abriría esa página de error y ninguna prueba lo avisaría. Las partes (b) son defensa que el plan pidió (R-5); no hace falta probarlas | Una unitaria de la parte (a), con el ayudante cargado en Vitest y `caches`/`fetch` falsos (como el arnés de `evidence/breaker-code/BRK-C.test.ts.txt`): **sin ninguna copia**, una navegación a `/` cuya red responde `500` con un HTML que no nombra archivos → la respuesta que sale es ese 500 y, después del `waitUntil`, `caches.keys()` es `[]` (nada guardado). Con `isAppPage` quitado, la prueba ve una caché `contapp-…` y falla. Pagarla junto con DT-029 (mismo disparador: antes de publicar una versión nueva), porque DT-029 es el camino que deja al ayudante sin copia |
| 4 | Deuda técnica (§8 paso 0: preexistente, cita DT) | Preexistente | `tests/e2e/field-helpers.ts:194`, `tests/e2e/group-helpers.ts:8` y los 10 clones preexistentes de la tabla de herramientas | **Deudas registradas que siguen abiertas:** DT-019 (exportaciones sin uso), DT-017, DT-020 y DT-022 (pruebas copiadas). No son de esta slice y no crecieron | No bloquea. Lo anoto para que las filas de deuda digan dónde está hoy cada cosa: las líneas se corrieron porque la slice agregó código arriba | El Manager actualiza las líneas: DT-019 → `numberRow` en `field-helpers.ts:194` (la fila dice `:86`); DT-022 → TC-098 publicada en `published.spec.ts:576-587` ≈ `:349-360` (VS-005 decía `:572-583` ≈ `:345-356`); `openUntouched` en `clear-button.spec.ts:420-430` ≈ `field-helpers.ts:53-63` (antes `:49-61`). Siguen en el lote de mantenimiento de pruebas |

**Nota de seguridad (una línea, para el agente security):** en `src/` no hay `innerHTML`, `localStorage`, `sessionStorage`, `indexedDB`, `XMLHttpRequest`, `sendBeacon` ni `console.log`; los únicos `fetch` y `caches` nuevos están en el ayudante, solo para peticiones `GET` del mismo origen (`serviceWorker.ts:66`), y nunca leen lo escrito (D-055). Las tres "aperturas cruzadas", "página sin sus archivos" y "abrir un archivo como página" ya son DT-029, DT-030 y DT-031.

## Lo que revisé y está bien
- **Reglas del proyecto (§6 del checklist):** el cambio no recorre texto escrito (C-014 no aplica); la única expresión regular nueva de `src/` (`appFilesIn`, `offlineCopy.ts:10`) no usa la bandera `i` y acepta solo rutas entre comillas dobles que empiezan por una sola `/`; nada de lo escrito se guarda ni sale (C-010 con la regla de D-055: la copia solo tiene archivos de la app); sin `innerHTML`; la app no agrega texto (C-009). Ningún texto de pantalla nuevo; `Contapp` vive en un solo lugar de las pruebas (`APP_NAME`, L-042).
- **Interfaces públicas (§5.1 y §5.2):** `COPY_PREFIX`, `NETWORK_WAIT_MS = 2500`, `appFilesIn(html)`, `pickOpening(network, readCopy, waitMs?)`, `saveCopy(html, storage)` y los 3 tipos del ayudante, idénticos al plan. `saveCopy` hace las cosas en el orden del contrato (abrir, "ya tiene `/`" → nada, `addAll`, `put("/")` con `text/html; charset=utf-8`, borrar las demás `contapp-…`; si `addAll` falla, borra la nueva y relanza). El ayudante: `install` guarda solo si no hay copia y llama `skipWaiting()`; nunca `clients.claim()`, mensajes ni recargas. Solo `serviceWorker.ts` importa `offlineCopy.ts` (regla de P-4).
- **Valores del dominio:** `NETWORK_WAIT_MS = 2500` sale de A-003 (3 s − 0,5 s), lo fija el plan (Q-4, aprobada) y su comentario cita A-003 (`offlineCopy.ts:20-22`): no es un número enterrado.
- **Comentarios:** explican el porqué y coinciden con el código (p. ej. `serviceWorker.ts:49`, el clon se toma antes de que la pantalla lea la respuesta; `offlineCopy.ts:46-47`, `/` va al final para que una copia con `/` esté completa). Ninguno contradice el código.
- **Glosario (nota para el Manager, no es hallazgo):** `project-context` §2 no tiene todavía los términos nuevos de esta slice: copia de la app (`offlineCopy`, `COPY_PREFIX`), ayudante (`serviceWorker`, `/sw.js`) y nombre de la app (`APP_NAME`). No hay sinónimos en conflicto.

### Calidad de las pruebas
Leí completos `tests/unit/offline-copy.test.ts` (621 líneas), `tests/e2e/offline.spec.ts` (637), `tests/e2e/home-screen.spec.ts` (686), `tests/e2e/app-server.ts` (188) y los diffs de `field-helpers.ts`, `captures.spec.ts`, `published.spec.ts` y `typing.spec.ts`.
- **Trazabilidad:** TC-115 a TC-120 y TC-122 a TC-128 tienen prueba con su ID en el título (TC-115 y TC-116 también publicadas; TC-122 publicada; TC-127 y TC-128 también unitarias). TC-121 y TC-129 son manuales (P-10). Las restricciones duras citadas en F-008/F-009 tienen su caso (C-009/C-010 en TC-120, TC-125, TC-126; C-012 en TC-116, TC-122 a TC-124, TC-127; C-017 en TC-126 y TC-128; A-003 en TC-127).
- **¿Prueban algo?** Sí. Mutación de `offlineCopy.ts`: 52 de 52 muertos. Cada línea del ayudante salvo `isAppPage` (hallazgo 3) tiene una E2E que se pone en rojo sin ella (rojos del coder y daños del tester: sin `fetch` no abre; sin el límite de 2,5 s TC-127 se agota; sin `waitUntil(saveCopy)` TC-128 (b) se agota; "archivos primero por la red" → TC-127 no carga). TC-127 tiene cota de arriba **y de abajo** (≥ 2400 ms), así que un límite de 0 no pasa. Los controles (TC-117 disposición y teclado, TC-119 control de P-6, TC-126, TC-128 (a), TC-115/TC-116 publicadas) tienen cada uno su daño en rojo, documentado en `tester.md`.
- **Bordes:** 2499 / 2500 / 2501 ms y 99 / 100 con reloj falso; estados 200, 204, 299, 300, 404, 500; con y sin copia; red que falla antes y después del límite; copia sin `/`; cachés con nombre parecido a `contapp-`; versión 1 → 2 → 1; 4999 / 5000 ms del aviso; 100 y 101 caracteres. Los bordes sin regla definida quedaron como "bordes que esperan" o DT (decisión del usuario).
- **Señales de alerta:** sin `.only`, `.skip` ni `fixme` nuevos; comparaciones exactas (byte por byte en la copia) salvo los colores del ícono (±12, lo fija el plan) y medidas (±0,5); el reloj está pausado o falso donde hay tiempo del aviso o de `pickOpening`. Las esperas reales (`offline.spec.ts:302`, `:378`; `home-screen.spec.ts:573`) están explicadas en su comentario (ver un mensaje que llegue tarde); TC-127 mide tiempo real a propósito (el reloj de Playwright no mueve al ayudante; L-076, R-6).

## Sugerencias de estilo (máx. 3, solo en la ronda 1)
- `src/offlineCopy.ts:20-22` — `NETWORK_WAIT_MS` quedó entre `copyNameOf` y `answerInTime`; ponerla arriba, junto a `COPY_PREFIX` — así las dos constantes del contrato se leen juntas al abrir el archivo.
- `src/offlineCopy.ts:25` — `answerInTime` no dice qué devuelve; escribir `: Promise<Response | undefined>` como en las demás funciones — al usuario le dice de un vistazo que "nada" (`undefined`) es una respuesta posible, que es justo lo que decide `pickOpening`.
- `src/serviceWorker.ts:66` — la condición "no es `GET` o es de otra dirección" va en una sola línea larga; darle nombre con una función como `isForThisApp(request)`, en espejo de `isAppPage` — la línea se leería como la frase del comentario de arriba.

Se omitieron 0 sugerencias de estilo.

## Pruebas de mutación
`src/counting.ts`, `src/inputFilter.ts` y `src/offlineCopy.ts` (`stryker.config.json`, D-057) · 22 s · 684 pruebas en la corrida inicial
`src/serviceWorker.ts` (lógica nueva) **queda fuera de la mutación por decisión del plan** (§2.5: solo conecta eventos del navegador y se prueba con E2E, como `src/main.ts`); su condición sin prueba es el hallazgo 3 (L-081).

| Archivo | Puntaje | Muertos | Sobrevivientes | Sin cobertura |
|---|---|---|---|---|
| `src/offlineCopy.ts` | 100,00 % | 52 | 0 | 0 |
| `src/counting.ts` | 97,06 % | 33 | 1 | 0 |
| `src/inputFilter.ts` | 93,55 % | 116 | 7 | 1 |

(4 mutantes con error de compilación: 2 en `counting.ts` y 2 en `inputFilter.ts`, los mismos de VS-005.)

**`src/offlineCopy.ts`: ningún sobreviviente que clasificar.**

Los 9 de `counting.ts` e `inputFilter.ts` son **preexistentes** (la slice no tocó esos archivos) y exactamente los de VS-005, ya clasificados allí (`VS-005/reports/reviewer.md`, "Pruebas de mutación"):
| Mutante (archivo:línea) | Cambio | Clasificación | Por qué |
|---|---|---|---|
| `src/counting.ts:12` | `Intl.Segmenter("es-CO", {})` | Equivalente (§10 paso 1) | `granularity` vale `"grapheme"` por defecto |
| `src/inputFilter.ts:22` | `Intl.Segmenter("es-CO", {})` | Equivalente (§10 paso 1) | La misma razón |
| `src/inputFilter.ts:41` (2: condición en `false`; `""` → texto, sin cobertura) | `if (false) return ""` · `"Stryker was here!"` | Equivalente (§10 paso 1) | Rama inalcanzable: `applyInput` borra todo con `hasForeignLetter` antes |
| `src/inputFilter.ts:42` | `if (false) return character` | Equivalente (§10 paso 1) | La rama de abajo devuelve lo mismo |
| `src/inputFilter.ts:81` (2) | `previousText.length + lengthAfter` · `Math.max(...)` | Preexistente → **DT-028** (§10 paso 2) | Ya registrado con el caso que los mata |
| `src/inputFilter.ts:85` | sin `end > limit` | Preexistente → **DT-028** (§10 paso 2) | El mismo caso de DT-028 |
| `src/inputFilter.ts:115` | sin `.filter(Boolean)` | Equivalente (§10 paso 1) | Los `""` no ocupan lugar en `takeWhileItFits` |

## Deuda técnica propuesta
- DT-propuesta (hallazgo 1) — Ayudas de TC-115/TC-116 copiadas entre `home-screen.spec.ts` y `published.spec.ts` (≈ 90 líneas): llevarlas a un archivo de ayudas compartido — impacto: dos sitios que cambiar si cambia el ícono o el manifiesto — cuándo: lote de mantenimiento de pruebas; propuesta, como nota dentro de **DT-020** (misma clase: local frente a publicada) en lugar de un ID nuevo.
- DT-propuesta (hallazgo 2) — Tramo de TC-118 y TC-124 copiado (22 líneas): una función común en `field-helpers.ts` — impacto: una regla del aviso o del límite cambiada en una sola de las dos pruebas — cuándo: como nota dentro de **DT-022**, en el mismo lote.
- DT-propuesta (hallazgo 3) — `isAppPage` (`src/serviceWorker.ts:37-40`) sin prueba de su parte alcanzable (`!response.ok`): unitaria "sin copia, la red responde 500 → nada guardado" — impacto: borrar esa condición por descuido no lo avisaría nada, y sin internet se abriría una página de error — cuándo: junto con DT-029 (mismo disparador).
- Actualizar líneas de DT-019 y DT-022 (hallazgo 4): sin cambio de estado.

## Lecciones propuestas
- Cuando un paso del plan pide que la prueba publicada "haga lo mismo que" una local (`como en X.spec.ts`), el plan nombra también el archivo de ayudas compartido donde viven esas comprobaciones — un `.spec.ts` no puede importar otro, y sin ese archivo el tester solo puede copiar (DT-020, y otra vez aquí ≈ 90 líneas).
- Una condición defensiva que el plan pide y deja a "revisión de código" (aquí R-5) se separa en lo que se puede alcanzar y lo que no: lo alcanzable lleva su prueba en el mismo paso — si no, queda sin nada que la muerda y solo se descubre leyendo.

## Autorrevisión
**Rondas:** 2 · **Ronda 1:** 1 ❌ → (punto 8) en el hallazgo 4 las líneas del clon `openUntouched` estaban sin verificar contra la salida de jscpd de esta corrida; se tomaron de la salida (`clear-button.spec.ts:420-430` ≈ `field-helpers.ts:53-63`) · **Ronda 2:** 0 ❌

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | 10 revisiones con resultado | ✅ | Tabla de herramientas: 1, 2, 3, 5, 6 y 10 con su comando; 4, 7, 8 y 9 por lectura con su fuente (`git log --name-only`, plan §2.4 y §5). Ninguna herramienta falló. Las E2E no se corren (guarda): leídas, con las corridas del coder y del Manager |
| 2 | Mapa cubre cada archivo del diff | ✅ | `git diff --name-only main...HEAD`: 18 archivos fuera de `_project/` (uno por fila) + `VS-006.md`, `plan.md`, 6 reportes, 2 `.md` de evidencia, 4 `.txt` y 7 PNG de breakers, y 459 archivos de `evidence/capturas/` (agrupados) |
| 3 | Leí todas las pruebas de la slice | ✅ | `offline-copy.test.ts`, `offline.spec.ts`, `home-screen.spec.ts`, `app-server.ts` completos; diffs de `field-helpers.ts`, `captures.spec.ts`, `published.spec.ts`, `typing.spec.ts` (los 8 de `git diff --stat -- tests`) |
| 4 | Cada archivo nuevo con lógica está en la mutación o se reporta | ✅ | `offlineCopy.ts` en `mutate`; `serviceWorker.ts` fuera por el plan §2.5, reportado en "Pruebas de mutación" y en el hallazgo 3 (L-081). `vite.config.ts` es configuración |
| 5 | Cada sobreviviente clasificado con su paso | ✅ | `offlineCopy.ts`: 0. Los 9 preexistentes, con su paso §10 (1 o 2) en la tabla |
| 6 | Contraste con la autorrevisión del coder | ✅ | Coder lotes 1–3: punto 12 "sin funciones sin usar, knip lo corre el Manager" → knip lo confirma; punto 14 lote 3 ya declaraba `isAppPage` sin cubrir (coincide con el hallazgo 3, no lo contradice); puntos 1, 6, 7, 8 y 13 confirmados con `git log --name-only` y lectura. Tester: punto 1 (trazabilidad) confirmado; lote 4 pregunta 3 = hallazgo 1. Ningún ✅ contradicho |
| 7 | Desde la ronda 2: estado de hallazgos anteriores | ✅ | No aplica: ronda 1 |
| 8 | Archivo:línea real y origen comprobado | ✅ | H1 y H2: rangos de la salida de jscpd; las dos copias en archivos que la slice creó o en el bloque `:624-854` que agregó a `published.spec.ts` (diff leído). H3: `serviceWorker.ts:37-40` y `:48` (leído; archivo nuevo). H4: `field-helpers.ts:194` (knip), `group-helpers.ts:8` (knip), clones fuera de los bloques nuevos. Pegas: `offlineCopy.ts:20-22`, `:25`, `serviceWorker.ts:66` (leídos) |
| 9 | Cada clasificación cita su paso del árbol | ✅ | H1 §8 paso 2 (con la nota del paso 1), H2 paso 3, H3 paso 2, H4 paso 0 |
| 10 | Caso exacto de cada Bloqueante o "Sería bloqueante" | ✅ | No hay Bloqueantes ni "Sería bloqueante". Igual, H3 trae su caso (sin copia, red 500 → `caches.keys()` = `[]`) |
| 11 | Ningún hallazgo repite un DT | ✅ | `git show main:_project/tech-debt.md` leído: H1 y H2 se proponen como notas de DT-020 y DT-022; H3 no está en DT-029/030/031 (esas tratan aperturas cruzadas, archivos faltantes y la ruta, no la falta de prueba de `isAppPage`); H4 cita DT-017/019/020/022 |
| 12 | "Qué pasa" empieza por el tipo de fallo; máx. 3 pegas | ✅ | "Ayudas de prueba copiadas…", "Recorrido de prueba copiado…", "Condición de guardado sin prueba…", "Deudas registradas que siguen abiertas…"; 3 pegas |
| 13 | Prueba del coder: ¿corrige cada Bloqueante solo con su fila? | ✅ | No hay Bloqueantes. Las sugerencias de H1 a H3 nombran funciones, archivos y el caso exacto |
| 14 | Prueba del usuario: "Por qué importa" se entiende sin programar | ✅ | Hablan de "dos sitios que cambiar", "una prueba probando una regla vieja" y "sin internet se abriría una página de error" |

STATUS: DONE
