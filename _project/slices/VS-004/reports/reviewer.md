# Ronda 1 — reviewer — VS-004
**Fecha:** 2026-12-01 · **Rama revisada:** `feature/VS-004-aviso-amable` (HEAD `426ee6b`; último commit con código `9479b05`) vs. `main` (`git diff main...HEAD`) · **Nivel de riesgo:** Alto (aprobado por el usuario, `clasificacion-9c.md`)

## Resumen
El código de la app está en buen estado. Es poco (`src/notice.ts` tiene 20 líneas; `inputFilter.ts` +28/−12; `main.ts`, `styles.css` e `index.html` con cambios pequeños) y sigue el plan: tipos y lint (complejidad ≤ 10) sin errores, 628/628 unitarias en verde, ninguna duplicación en `src/` ni en el CSS, y el TDD se ve en el historial en cada paso.

**0 bloqueantes.** Hay **2 hallazgos del cambio**, los dos Refactor futuro y los dos en `tests/`: (1) al reescribirse TC-047 se perdió el caso "lo pegado empieza igual que lo que sigue", y la mutación lo confirma con 3 mutantes nuevos que sobreviven; (2) 2 bloques de prueba copiados. Hay **1 hallazgo preexistente**: deudas ya registradas (DT-017, DT-019, DT-020, DT-022) que siguen abiertas, con notas para actualizar sus filas. No repito DT-026 ni DT-027.

## Resultado de las herramientas
| Revisión | Comando | Resultado |
|---|---|---|
| 1. Duplicación | `npx jscpd src tests --min-lines 10` | 9 clones (117 líneas, 1,20 %), **todos en `tests/`**; en `src/` y en el CSS, 0. **2 del cambio** (hallazgo 2): `notice.spec.ts:642-652` ≈ `:663-673` y `published.spec.ts:568-579` (TC-098, nuevo) ≈ `:341-352` (TC-055). **7 preexistentes:** `colored-text.spec.ts:97-110` ≈ `published.spec.ts:417-431`, `colored-text.spec.ts:1018-1029` ≈ `:1037-1048`, `published.spec.ts:341-361` ≈ `:467-488` y `:367-377` ≈ `:390-398` (DT-022); `group-look.spec.ts:381-391` ≈ `published.spec.ts:340-349` (DT-020); `published.spec.ts:62-72` ≈ `skeleton.spec.ts:5-10` y `round1.spec.ts:14-27` ≈ `unit/round1.test.ts:4-14` (DT-017) |
| 2. Complejidad | `npm run check` (incluye `eslint .`, regla `complexity: ["error", { max: 10 }]` en `eslint.config.js:11`) | Sin errores ni avisos |
| 3. Código sin uso | `npx knip` | 5 archivos de `.claude/hooks/` y la dependencia `jscpd`: falsos positivos ya conocidos (VS-001, D-020). `numberRow` (`tests/e2e/field-helpers.ts:70`) y el tipo `Key` (`tests/e2e/group-helpers.ts:8`): **DT-019**, preexistentes. Tipo `PaintClass` (`src/coloredText.ts:6`): interfaz pública del plan VS-003 §5.2, ya aclarado en VS-003. **Nada nuevo de esta slice**: `showNotice`, `hideNotice`, `hasForeignLetter`, `contrast`, `KEYBOARD_LIMIT` y las ayudas movidas se usan |
| 5. Tipos | `npm run check` (incluye `tsc --noEmit`) | Sin errores |
| 6. Pruebas | `npm run test:unit` | 8 archivos, **628/628 en verde** |
| 7. TDD visible | `git log --oneline main..HEAD` y `git log --stat main..9479b05` | Bien en cada paso (abajo) |
| 10. Mutación | `npx stryker run` | 162 mutantes en `src/counting.ts` y `src/inputFilter.ts`: 149 muertos, 8 sobrevivientes, 1 sin cobertura, 4 con error (no compilan). Detalle en "Pruebas de mutación" |

Las filas 4 (alcance), 8 (reglas) y 9 (legibilidad) son de lectura: abajo, en el mapa y en "Lo que revisé y está bien".

**Dependencias nuevas:** ninguna. `package.json`, el lockfile y la configuración (`playwright.config.ts`, `stryker.config.json`, `vitest.config.ts`, `eslint.config.js`, `.github/`) no cambian, como dice el plan §2.2.

**TDD visible:**
- P-1: `207bfe8` test (pruebas + esqueleto que devuelve `false`) → `1af98e9` feat → `ba9634c` refactor (solo pruebas).
- P-2: `4902287` test → `14bef0a` feat → `7db66e0` refactor (solo pruebas). `14bef0a` no toca `main.ts` (criterio de P-2).
- P-3: `50040f7` test(acceptance) → `17e63f4` feat (una condición en `main.ts`).
- P-4 y P-5: `7868d92` test(acceptance) → `02d5477` feat(P-4) → `6fff300` feat(P-5).
- P-6 y P-7: `2a8d956` test(acceptance) → `ae048ab` feat(P-6) → `9479b05` feat(P-7).
- Ningún `feat` toca archivos de prueba. Los `refactor` solo tocan pruebas que el coder escribió en el mismo lote. P-8 es solo de pruebas y P-9 es manual.

## Mapa de archivos
| Archivo | Paso(s) según los commits | ¿En el plan? | Nota |
|---|---|---|---|
| `index.html` | `feat(P-4)` `02d5477` | Sí (P-4) | La región es idéntica al plan §5.1, después de `colored-text` |
| `src/inputFilter.ts` | `test(P-1)` `207bfe8` (esqueleto), `feat(P-1)` `1af98e9`, `feat(P-2)` `14bef0a` | Sí (P-1, P-2) | Además de `isForeignLetter`, el coder separó `splitCharacter` y `removeInvisibles` (lo declara en su reporte: así `hasForeignLetter` no copia cómo se separan teclas y emojis). Las expresiones regulares no cambian (criterio de P-1) |
| `src/inputFilter.test.ts` | `207bfe8`, `4902287`, `ba9634c`, `7db66e0` | Sí (coder) | |
| `src/main.ts` | `feat(P-3)` `17e63f4`, `feat(P-4)` `02d5477`, `feat(P-7)` `9479b05` | Sí (P-3, P-4, P-7) | Solo la condición de `applyChange`, la región, la llamada a `showNotice` y la de `hideNotice` en `pageshow`. Ninguna escritura nueva al campo (DT-003 no empeora) |
| `src/notice.ts` | `feat(P-4)` `02d5477`, `feat(P-5)` `6fff300` | Sí (P-4, P-5) | Texto y duración sin exportar (L-058) |
| `src/styles.css` | `feat(P-4)` `02d5477`, `feat(P-6)` `ae048ab` | Sí (P-4, P-6) | |
| `tests/unit/notice.test.ts` | `test(acceptance)` `50040f7` | Tester (P-1, P-2) | |
| `tests/unit/round1.test.ts` | `50040f7` | Tester (§7) | Ver hallazgo 1 (TC-047) |
| `tests/e2e/notice.spec.ts` | `50040f7`, `7868d92`, `2a8d956` | Tester (P-2 a P-7) | |
| `tests/e2e/notice-helpers.ts` | `2a8d956` | No (soporte) | El plan §5.3 pone las ayudas en `field-helpers.ts`. Este archivo nuevo solo junta los estilos del aviso y `expectAnnouncedOnce`, que usan `notice.spec.ts` y `published.spec.ts` (L-042). No agrega comportamiento a la app |
| `tests/e2e/field-helpers.ts` | `50040f7`, `7868d92`, `2a8d956` | Tester (§5.3) | Además de lo que pide §5.3, recibe `HISTORY_WAYS`, `written`, `CASA_WRITTEN`, `expectColorsOfTheText`, `watchRequests`, `expectOnlyTheApp`, `expectEntered` y `withPausedClock`, que antes estaban copiados en varios archivos. Es soporte y **paga parte de DT-022** (ver hallazgo 3) |
| `tests/e2e/color-helpers.ts` | `7868d92` | Tester (§5.3, `contrast`) | Con el corte `0.04045`, como pide el plan |
| `tests/e2e/captures.spec.ts` | `50040f7`, `7868d92`, `2a8d956` | Tester (lotes 1 a 3) | Sin los estados 7 y 7b de VS-003 |
| `tests/e2e/colored-text.spec.ts`, `foreign-letters.spec.ts`, `group-look.spec.ts`, `max-length.spec.ts`, `round1.spec.ts` | `50040f7`, `7868d92` | Tester (§7) | Las `test.fixme` de DT-023 siguen igual |
| `tests/e2e/screen.spec.ts`, `typing.spec.ts` | `7868d92` | Tester (§7, P-4) | Usan `expectNoNotice` (L-042) |
| `tests/e2e/didactic-screen.spec.ts` | `2a8d956` | Tester (§5.3, `KEYBOARD_LIMIT`) | |
| `tests/e2e/published.spec.ts` | `2a8d956` | Tester (P-8) | `EVIDENCE` apunta a VS-004 |
| `_project/slices/VS-004/plan.md` | `50040f7` | Manager | Aclaración del Manager a §5.2 (ª y º no avisan), escrita en el plan |
| `_project/slices/VS-004/reports/*.md` | `docs(VS-004)` y los `test(acceptance)` | Manager / agentes | |
| `_project/slices/VS-004/evidence/**` (capturas, `iphone-*.md`, `published/`, `breaker-user/`, `breakers-repro/*.txt`) | `docs(VS-004)` | Manager / Generado | `evidence/capturas/lote-{1,2,3}/.last-run.json` los genera Playwright y quedaron en el commit otra vez, como en VS-003. Ya está propuesto ponerlos en `.gitignore` (L-070, pendiente en `progress.md`) |

**Archivos del plan que no aparecen en el diff:**
- `tests/unit/colored-text-pending.test.ts:38` (plan §7). El tester explica que esa línea prueba `findPending` y no pasa por el filtro (`tester.md`, pregunta 2). Lo comprobé: la fila del plan estaba equivocada y la prueba sigue en verde sin cambios. El caso "a" + ç + tecla + "b" está reescrito en `tests/unit/round1.test.ts`.
- Las fotos `p9-<punto>-<modo>.jpg` de P-9: `iphone-manual.md` dice que no hay fotos ("8 de 8 puntos bien, sin fotos", commit `9f563fa`). No es un tema de código, pero el plan las pide para dar P-9 por terminado: lo decide el Manager con el usuario, como en VS-003.

## Hallazgos
| # | Tipo | Origen | Archivo:línea | Qué pasa (tipo de fallo) | Por qué importa | Sugerencia |
|---|---|---|---|---|---|---|
| 1 | Refactor futuro | Del cambio | `tests/unit/round1.test.ts:179-196` y `tests/e2e/round1.spec.ts:242-281` (TC-047) | **Un borde se perdió al reescribir la prueba:** TC-047 se llama "pegar sobre una selección algo que empieza igual" y antes comprobaba que, en `"casa"` con `"as"` seleccionado, pegar `"aç"` dejaba `"caa"`. Ahí se ve si la app calcula bien dónde empieza lo nuevo cuando lo pegado empieza con la misma letra que sigue. Ahora todos los casos con `ç` borran todo, y ese resultado sale igual aunque el comienzo se calcule mal. El único caso silencioso que queda (`"banana"` entera) parte de un campo vacío, así que no tiene nada que comparar. La mutación lo confirma: 3 mutantes de `findNewStart` (`src/inputFilter.ts:81` y `:85`) sobreviven ahora y en VS-003 morían (ver "Pruebas de mutación") | Esa parte del filtro decide qué es lo "recién escrito". Si alguien la cambia mal, una letra válida pegada junto a un carácter que se rechaza en silencio se perdería y ninguna prueba avisaría. Hoy el código está bien; lo que falta es la prueba que lo protege | Agregar el caso con un rechazo **silencioso** en lugar de la `ç`. Unitaria: `applyInput("ca", "ca\u{0663}a", 3)` → `{ text: "caa", cursor: 2 }` (con los mutantes da `{ text: "ca", cursor: 2 }`). E2E: con `"casa"`, seleccionar `"as"` (1 a 3) y pegar `"a\u{0663}"` → `"caa"`, `2/1/0/0`, cursor 2, sin aviso (`expectState`). Lo escribe el tester o el coder, según decida el Manager |
| 2 | Refactor futuro | Del cambio | `tests/e2e/notice.spec.ts:643-652` ≈ `:664-673`; `tests/e2e/published.spec.ts:568-579` ≈ `:341-352` (y `:467-488`) | **Código de prueba copiado** (jscpd, 11 y 12 líneas): (a) en la misma prueba de TC-086 (CA-45) se instala dos veces, línea por línea, el mismo registro del aviso en `window`; (b) TC-098 publicada copia por tercera vez el bloque "salir del campo, recargar, nada guardado y solo la app" de TC-055 y TC-080 | Es la misma clase de copia que DT-022: si cambia qué cuenta como "no sale nada del celular" (C-010), hay que acordarse de cambiarlo en tres pruebas publicadas. En pruebas pesa menos que en la app, y ningún clon pasa mucho del umbral | (a) Una función local `watchNoticeAtEndOfEvents(page)` llamada dos veces. (b) Una función en `published.spec.ts` (p. ej. `expectNothingLeftAfterReload(app, context, requests, typed)`) que usen TC-055, TC-080 y TC-098. Se puede hacer junto con DT-022 |
| 3 | Deuda técnica | Preexistente | `tests/e2e/field-helpers.ts:70`, `tests/e2e/group-helpers.ts:8` y los clones preexistentes de la tabla de herramientas | **Deudas registradas que siguen abiertas:** DT-019 (exportaciones sin uso), DT-017, DT-020 y DT-022 (pruebas copiadas). No son de esta slice | No bloquea. Lo anoto para que las filas queden al día: (1) esta slice **pagó parte de DT-022**: `contrast`/`luminance` y `HISTORY_WAYS` ya no están copiados (están en `color-helpers.ts` y `field-helpers.ts`); (2) en DT-019, `numberRow` está ahora en `field-helpers.ts:70` (la fila dice `:58`) | El Manager actualiza las filas de DT-022 (qué queda) y DT-019 (la línea). Siguen en el lote de mantenimiento de pruebas |

**Nota de seguridad (una línea, para el agente security):** el aviso se escribe con `replaceChildren(document.createTextNode(...))`, nunca con `innerHTML` (`src/notice.ts:12`). En `src/` no hay `localStorage`, `sessionStorage`, `indexedDB`, `fetch`, `sendBeacon` ni `console.log`, y el aviso no lleva nada de lo escrito.

## Lo que revisé y está bien
- **Una sola regla (plan §2.3 punto 1, R-8):** `keepAllowed` y `hasForeignLetter` usan la misma `isForeignLetter` sobre el mismo `removeInvisibles(splitCharacter(...).judged)`. No hay dos versiones de "letra de otro idioma". `SPANISH_LETTER`, `LETTER`, `INVISIBLE`, `NUMBER_KEY`, `EMOJI_START` y `STUCK_TO_EMOJI` no cambian (criterio de P-1).
- **Reglas del proyecto:** recorrido por grafemas con `Intl.Segmenter` y en NFC (C-014); ninguna expresión regular nueva y ninguna con la bandera `i`; nada se guarda ni sale (C-010); sin `innerHTML`; el único texto nuevo de la pantalla es el aprobado (F-006 §5.4), escrito con `\u{00A1}` y `\u{1F60A}` (L-018); la app no llama `focus()` ni `blur()` (TC-093 a lo comprueba).
- **Valores del dominio:** `NOTICE_DURATION_MS = 5000` (A-002) es una constante con nombre, sin exportar y con su comentario, como pide el plan §5.2 (igual que `MAX_TEXT_LENGTH` con A-001). El `104px` quedó en un solo token (`--size-card-min-height`).
- **Interfaces públicas:** `hasForeignLetter(text: string): boolean`, `InputResult` con `notice?: true`, `showNotice(region)`, `hideNotice(region)`, `data-testid="notice"` (no empieza por `count-`) y la región fuera del `<dl>`: idénticos a §5.1 y §5.2.
- **Nombres:** en inglés. `notice` no está todavía en el glosario de `project-context` (ver "Notas para el Manager").
- **Calidad de las pruebas:** leí `tests/unit/notice.test.ts`, `src/inputFilter.test.ts` (diff), `tests/unit/round1.test.ts` (diff), `tests/e2e/notice.spec.ts` completo, `notice-helpers.ts`, y los diffs de `field-helpers.ts`, `color-helpers.ts`, `published.spec.ts`, `captures.spec.ts`, `foreign-letters.spec.ts`, `max-length.spec.ts`, `colored-text.spec.ts`, `group-look.spec.ts`, `round1.spec.ts`, `screen.spec.ts`, `typing.spec.ts` y `didactic-screen.spec.ts`. Prueban lo visible (texto exacto letra por letra, estilos leídos juntos, cajas, árbol accesible, peticiones) y no detalles internos. El tiempo se mide con el reloj simulado, sin esperas reales (L-076), con bordes en 4999/5000 ms. Los silencios usan `toStrictEqual` para comprobar que **no** traen `notice`. Las ayudas tienen su control (`contrast` 21:1 y 1:1; el registro de temporizadores comprueba que ve 1 antes de esperar 0). No hay `.only`, `.skip`, `TODO` ni `console.log`.
- **Trazabilidad:** TC-085 a TC-098 tienen pruebas con su ID en el nombre (`notice.test.ts`, `notice.spec.ts`, `published.spec.ts`, `captures.spec.ts`, `max-length.spec.ts`, `colored-text.spec.ts`). TC-099 es manual (`evidence/iphone-manual.md`). DT-011 (a) tiene su prueba (`notice.test.ts:45` y `:145`).
- **Comentarios:** explican el porqué y coinciden con el código. Por ejemplo, `src/inputFilter.ts:109` ("Checked before filtering and cutting at the limit"), `src/notice.ts:9-10` (nodo nuevo sin pasar por vacío) y el de `display: none` en el CSS.

## Sugerencias de estilo (máx. 3, solo en la ronda 1)
- `src/inputFilter.ts:38-41` — el comentario de `keepAllowed` podría decir que una letra de otro idioma nunca llega aquí, porque `applyInput` ya borró todo antes (la línea 41 queda como protección) — así quien lea el filtro no cree que las letras ajenas se siguen quitando en silencio.
- `tests/e2e/notice.spec.ts:553` — `SIDES` repite la constante de `notice-helpers.ts:8`; exportarla de ahí — una sola definición de "los 4 lados".
- `tests/e2e/notice.spec.ts:56`, `published.spec.ts:488`, `captures.spec.ts:108`, `tests/unit/notice.test.ts:18` — `C_CEDILLA` se define en cada archivo; en las E2E podría salir de `field-helpers.ts` junto a `NOTICE_TEXT` — la letra central de la slice quedaría escrita en un solo lugar.

Se omitió 1 sugerencia de estilo.

## Pruebas de mutación
`src/counting.ts` y `src/inputFilter.ts` (D-020; `hasForeignLetter` está en `inputFilter.ts`, plan §2.4). `src/notice.ts` (archivo nuevo con lógica: texto, temporizador y DOM) queda **fuera** por decisión del plan aprobada por el usuario (§2.4, D-035); se prueba con E2E (TC-091, TC-092, TC-094). Duración: 16 s.

| Archivo | Puntaje | Muertos | Sobrevivientes | Sin cobertura |
|---|---|---|---|---|
| `src/counting.ts` | 97,06 % | 33 | 1 | 0 |
| `src/inputFilter.ts` | 93,55 % | 116 | 7 | 1 |

| Mutante (archivo:línea) | Cambio | Clasificación | Por qué |
|---|---|---|---|
| `src/inputFilter.ts:41` (2 mutantes: condición en `false` y `""` → texto) | `if (false) return ""` · `return "Stryker was here!"` | **Equivalente** (paso 1) | Rama inalcanzable: `keepAllowed` solo se llama desde `applyInput`, **después** de `if (hasForeignLetter(added))`, que juzga cada grafema con la misma condición. Ninguna letra ajena llega aquí; por eso Stryker marca el `return` como "sin cobertura". El plan (§2.3 punto 1) pide que las dos funciones usen la misma condición: es protección a propósito, no hallazgo (ver sugerencia de estilo 1) |
| `src/inputFilter.ts:42` | `if (false) return character` | **Equivalente** (paso 1) | Lo que llega aquí con una letra es exactamente una letra del español (sin marcas, por el `^…$` de `SPANISH_LETTER`). La rama de abajo devuelve lo mismo: `STARTS_WITH_MARK` y `FOREIGN_DIGIT` no aplican y `replace(MARKS, "")` no cambia nada |
| `src/inputFilter.ts:81` (2 mutantes) | `previousText.length + lengthAfter` · `Math.max(...)` | **Preexistente → `DT-propuesta`** (paso 2), ligado al hallazgo 1 | La línea no está en el diff, pero en VS-003 estos mutantes **morían** (el reporte del reviewer de VS-003 da 5 sobrevivientes y ninguno en `findNewStart`). Sobreviven ahora porque TC-047 "`as` ← `aç`" pasó a "borra todo". Caso que los mata: `applyInput("ca", "ca\u{0663}a", 3)` → `{ text: "caa", cursor: 2 }`. Con el mutante da `{ text: "ca", cursor: 2 }`: se pierde la "a" pegada |
| `src/inputFilter.ts:85` | `if (false \|\| …)` (sin `end > limit`) | **Preexistente → `DT-propuesta`** (paso 2), ligado al hallazgo 1 | El mismo caso lo mata (el comienzo avanza sobre la "a" pegada y `added` queda solo con el "٣") |
| `src/inputFilter.ts:115` | sin `.filter(Boolean)` | **Equivalente** (paso 1, preexistente) | Los `""` no ocupan lugar en `takeWhileItFits`. Ya estaba clasificado así en VS-001 y VS-003 |
| `src/inputFilter.ts:22` y `src/counting.ts:12` | `Intl.Segmenter("es-CO", {})` | **Equivalente** (paso 1, preexistente) | `granularity` vale `"grapheme"` por defecto. Igual que en VS-001 y VS-003 |

**Mutantes que ya no sobreviven:** las anclas `^` de `src/inputFilter.ts:6` (`NUMBER_KEY`) y `:16` (`SPANISH_LETTER`), que eran **DT-011**, mueren ahora con las pruebas de TC-085 ("U+0D4E before a / before a number key"). Es la parte (a) de DT-011, atendida en esta slice. La parte (b) (la regla de un Prepend delante de una tecla de número) sigue pendiente, como decidió el usuario.

## Deuda técnica propuesta
- DT-propuesta — La prueba del "comienzo de lo nuevo" en un pegado que empieza igual que lo que sigue (`findNewStart`, `src/inputFilter.ts:81` y `:85`) quedó sin prueba que la proteja al reescribirse TC-047 (hallazgo 1; 3 mutantes sobrevivientes). Arreglo: `applyInput("ca", "ca\u{0663}a", 3)` → `{ text: "caa", cursor: 2 }` y su E2E — impacto bajo hoy (el código está bien) — pagarla en esta ronda si el Manager la manda (son ~10 líneas de prueba, sin código de la app), o en la próxima entrega que toque `src/inputFilter.ts` (junto con DT-026 y DT-027).
- DT-propuesta — Copias de prueba nuevas (hallazgo 2): sumarlas a la fila de DT-022 — impacto bajo — lote de mantenimiento de pruebas.

## Lecciones propuestas
- **Al reescribir una prueba vieja porque su resultado pasa a ser "borra todo", conservar el borde que vigilaba con un rechazo silencioso** (como hizo el coder con "٣" en `src/inputFilter.test.ts`, "P-7: rejected input keeps the cursor" y "P-8: what the filter rejects takes no place") — porque "borra todo" da el mismo resultado aunque el cálculo intermedio esté mal, y la prueba sigue verde sin probar lo que dice su nombre. La mutación al cierre del lote lo habría mostrado.

## Notas para el Manager
- **Glosario:** `notice` ("aviso para el niño", componente `Notice`) lo propuso el architect en F-006 §5.5, y el plan y el código ya lo usan, pero la tabla del glosario de `.claude/skills/project-context/SKILL.md` §2 todavía no lo tiene. Propuesta: fila `Aviso` → `notice` (código) · `Notice` (diseño) — "mensaje para el niño cuando llega una letra de otro idioma (F-006, VS-004)".
- **DT-011:** la parte (a) se puede marcar como atendida (mutación arriba).
- **Fotos de P-9:** ver "Archivos del plan que no aparecen en el diff".

## Autorrevisión
**Rondas:** 2 · **Ronda 1:** 2 ❌ → (punto 6) agregué el contraste con la autorrevisión del coder, que faltaba; (punto 11) en el hallazgo 3 faltaba citar DT-017 y la línea nueva de DT-019 · **Ronda 2:** 0 ❌

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | 10 revisiones con resultado | ✅ | Tabla de herramientas (1, 2, 3, 5, 6, 7, 10 con su comando); 4 en el mapa; 8 y 9 en "Lo que revisé y está bien" y en las sugerencias de estilo. Ninguna herramienta falló |
| 2 | El mapa cubre cada archivo del diff | ✅ | `git diff --name-only main...HEAD`: `index.html`, 5 de `src/`, 2 de `tests/unit/`, 14 de `tests/e2e/`, `plan.md`, 7 reportes y `evidence/**` (agrupados en una fila). Todos en el mapa |
| 3 | Leí todas las pruebas de la slice | ✅ | Lista en "Calidad de las pruebas" (incluye `notice.spec.ts` de la línea 1 a la 1493) |
| 4 | Cada archivo nuevo con lógica está en la mutación o se dice que quedó fuera | ✅ | `src/notice.ts`: fuera por D-035 / plan §2.4, dicho en "Pruebas de mutación". `hasForeignLetter` está en `inputFilter.ts`, que sí se muta |
| 5 | Cada sobreviviente clasificado con su paso | ✅ | 8 sobrevivientes + 1 sin cobertura, todos en la tabla con paso 1 o 2 |
| 6 | Contraste con la autorrevisión del coder | ✅ | Revisé sus ✅ de los lotes 1 a 3: TDD (coincide con `git log`), "ninguna prueba ablandada" (`git log --stat`: los `feat` no tocan pruebas), alcance, interfaces, "sin restos" (`knip`, que el coder no pudo correr, no marca nada nuevo) y tamaño. Ninguno queda contradicho. El hallazgo 1 está en pruebas del tester, no en la tabla del coder |
| 7 | Hallazgos de rondas anteriores | ✅ | No aplica: es la ronda 1 |
| 8 | Cada hallazgo apunta a un archivo:línea real y su origen está comprobado | ✅ | H1: `round1.test.ts:179`, `round1.spec.ts:242` (en el diff de `50040f7`); H2: líneas de jscpd, `notice.spec.ts` es nuevo y `published.spec.ts:488-579` está en el diff de `2a8d956`; H3: `field-helpers.ts:70` (knip) y clones fuera de los hunks del diff (`git diff -U0`) |
| 9 | Cada clasificación cita su paso del árbol | ✅ | H1 y H2: §8 paso 3 (mejora real, no rompe regla ni umbral; precedente: clones de pruebas en VS-003 hallazgo 1). H3: §8 paso 0 (preexistente, cita DT). Mutantes: §10 pasos 1 y 2 |
| 10 | Cada Bloqueante o "Sería bloqueante" trae su caso exacto | ✅ | No hay bloqueantes ni "Sería bloqueante". Igual, H1 y los mutantes de `:81`/`:85` traen la entrada y el resultado exactos |
| 11 | Ningún hallazgo repite un DT de `tech-debt.md` | ✅ | `git show main:_project/tech-debt.md`: H3 cita DT-017, DT-019, DT-020 y DT-022; DT-026 y DT-027 no se repiten; H1 y H2 no están registrados |
| 12 | "Qué pasa" empieza por el tipo de fallo; máx. 3 pegas | ✅ | "Un borde se perdió…", "Código de prueba copiado", "Deudas registradas…"; 3 sugerencias, 1 omitida |
| 13 | Prueba del coder | ✅ | No hay bloqueantes. H1 trae la llamada exacta y el resultado esperado; H2, los archivos y una función propuesta |
| 14 | Prueba del usuario | ✅ | "Por qué importa" habla de letras que se pierden, de cambiar algo en tres lugares y de dejar las filas de deuda al día, sin jerga |

STATUS: DONE
