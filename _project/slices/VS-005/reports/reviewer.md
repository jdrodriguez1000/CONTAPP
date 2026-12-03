# Ronda 1 — reviewer — VS-005
**Fecha:** 2026-12-03 · **Rama revisada:** `feature/VS-005-borrar-todo` (`f2e25cc`) vs. `main` · **Nivel de riesgo:** Alto (2), aprobado por el usuario

## Resumen
El código de la app es pequeño, claro y sigue el plan al pie de la letra: `index.html` (+7/−1), `src/main.ts` (+17) y `src/styles.css` (+56/−2). Tipos, lint (complejidad ≤ 10) y unitarias en verde; TDD visible en los 3 lotes; ningún archivo fuera del plan. **0 Bloqueantes.** 2 hallazgos: 1 **Refactor futuro del cambio** (una ayuda de prueba copiada, 11 líneas) y 1 **Deuda técnica preexistente** (DT-017, DT-019, DT-020 y DT-022 siguen abiertas; cambian sus números de línea). La mutación da exactamente los números de VS-004 (counting 97,06 %, inputFilter 93,55 %).

## Resultado de las herramientas
| Revisión | Comando | Resultado |
|---|---|---|
| 1. Duplicación | `npx jscpd src tests --min-lines 10` | 10 clones (128 líneas, 1,14 %), **todos en `tests/`**; en `src/` y en el CSS, 0. **1 del cambio** (hallazgo 1): `tests/e2e/clear-button.spec.ts:420-430` ≈ `tests/e2e/field-helpers.ts:49-59`. **9 preexistentes**, los mismos 9 de VS-004 con las líneas corridas (hallazgo 2): `colored-text.spec.ts:97-110` ≈ `published.spec.ts:421-435`; `colored-text.spec.ts:1018-1029` ≈ `:1037-1048`; `group-look.spec.ts:381-391` ≈ `published.spec.ts:344-353`; `notice.spec.ts:642-652` ≈ `:663-673`; `published.spec.ts:65-75` ≈ `skeleton.spec.ts:5-10`; `published.spec.ts:345-365` ≈ `:471-492`; `:345-356` ≈ `:572-583`; `:371-381` ≈ `:394-402`; `round1.spec.ts:14-27` ≈ `unit/round1.test.ts:4-14`. Ninguno de esos 9 cae en un bloque que esta slice agregó: lo nuevo de `published.spec.ts` son 3 `import`, la línea 76 (`EVIDENCE`), `:141-147` (TC-001) y `:586-619` (TC-101/TC-104 publicada) |
| 2. Complejidad | `npx eslint .` (regla `complexity: ["error", { max: 10 }]`, `eslint.config.js:11`) | Sin errores ni avisos |
| 3. Código sin uso | `npx knip` | 5 archivos de `.claude/hooks/` y la dependencia `jscpd`: falsos positivos ya conocidos (VS-001, D-020; `jscpd` se usa con `npx`). `numberRow` (`tests/e2e/field-helpers.ts:86`) y el tipo `Key` (`tests/e2e/group-helpers.ts:8`): **DT-019**, preexistentes. Tipo `PaintClass` (`src/coloredText.ts:6`): interfaz pública del plan VS-003 §5.2, ya aclarado en VS-003 y VS-004. **Nada nuevo de esta slice:** `CLEAR_BUTTON_TEXT`, `screenText`, `tapClearButton` y `expectEmptied` se importan desde otros archivos |
| 4. Fuera de alcance | `git log --name-only main..HEAD` contra el plan §3 y §4 | Mapa de abajo: cada archivo tiene su paso. Ninguna dependencia nueva (`package.json`, lockfile y configuración sin cambios) |
| 5. Tipos | `npx tsc --noEmit` | Sin errores |
| 6. Pruebas | `npm run test:unit` | 8 archivos, **628/628 en verde** (no cambian en esta slice). Las E2E no las puedo correr (guarda); las leí completas, ver "Calidad de las pruebas" |
| 7. TDD visible | `git log --oneline main..HEAD` y `git log --name-only` | Bien en los 3 lotes (abajo) |
| 8. Reglas del proyecto | Lectura del diff de `src/` e `index.html` | Bien (abajo) |
| 9. Legibilidad | Lectura | Bien; 3 sugerencias de estilo |
| 10. Mutación | `npx stryker run` | 162 mutantes en `src/counting.ts` y `src/inputFilter.ts`: 149 muertos, 8 sobrevivientes, 1 sin cobertura, 4 con error. **Iguales a VS-004.** Detalle en "Pruebas de mutación" |

**TDD visible:**
- Lote 1: `4ebfc3e` test(acceptance) → `63c9128` feat(P-1) (solo `index.html` y `src/styles.css`; `src/main.ts` sin tocar, como pide P-1).
- Lote 2: `f59c989` test(acceptance) → `b05fff4` feat(P-2) → `6bf625b` feat(P-3) (solo `src/main.ts`). P-4 sin código (control).
- Lote 3: `9dec9bf` test(acceptance) → `bd28354` feat(P-6) (solo `src/main.ts`, una línea) → `d9a1f93` feat(P-7) (solo `src/styles.css`). P-5 sin código (control); P-8 y P-9 solo pruebas y evidencia.
- Ningún `feat` toca archivos de prueba; los `test(acceptance)` solo tocan `tests/` (y el reporte y la evidencia del tester). Rojos leídos: tester (`evidence/tester-lote-1-rojo.md`, `tester-lote-3-rojo.md`, `reports/tester.md` lote 2) y coder (lotes 2 y 3).

## Mapa de archivos
| Archivo | Paso(s) según los commits | ¿En el plan? | Nota |
|---|---|---|---|
| `index.html` | `feat(P-1)` `63c9128` | Sí (P-1, §2.3 punto 1) | Idéntico al bloque del plan: `title-row`, `<h1>` sin cambios, `<button type="button">`, SVG con `aria-hidden` y 3 `path` de `ICONS.eraser`, `<span>Borrar</span>`. Sin `aria-label` |
| `src/styles.css` | `feat(P-1)` `63c9128`, `feat(P-7)` `d9a1f93` | Sí (P-1, P-7, §2.3 punto 2) | 4 tokens, `/* TitleRow */`, margen del título en 0, `/* ClearButton */`, `:active`, `:focus-visible`, `svg`, anillo del campo con tokens; P-7: `flex-wrap`, `flex: none`, `white-space: nowrap`. Sin `:hover`, `transition` ni `box-shadow` |
| `src/main.ts` | `feat(P-2)` `b05fff4`, `feat(P-3)` `6bf625b`, `feat(P-6)` `bd28354` | Sí (P-2, P-3, P-6, §5.2) | `clearButton`, `clearAll` en el orden exacto de §5.2, `click` y `mousedown`. No toca `showNotice`/`hideNotice` ni `filterChange`, `applyChange`, `undoStaleHistory`, `input`, `compositionend`, `scroll` ni `pageshow` |
| `tests/e2e/clear-button.spec.ts` | `4ebfc3e`, `f59c989`, `9dec9bf` | Tester (P-1 a P-7) | Archivo nuevo del plan §3. Ver hallazgo 1 (`openUntouched`) |
| `tests/e2e/field-helpers.ts` | `4ebfc3e`, `f59c989` | Tester (§5.3) | `CLEAR_BUTTON_TEXT`, `screenText`, `expectScreenNotice` (controles exactos `[clear-button, text-field]`), `tapClearButton`, `expectEmptied` |
| `tests/e2e/captures.spec.ts` | `4ebfc3e`, `f59c989` | Tester (§4, lotes 1 y 2) | Estados 1 a 8 y 4b de F-007. El lote 3 no lo cambia (§4: "los del lote 2 otra vez") |
| `tests/e2e/didactic-screen.spec.ts` | `4ebfc3e`, `9dec9bf` | Tester (§7: TC-060, TC-061 espacios, TC-061/TC-112 aproximación) | |
| `tests/e2e/screen.spec.ts` | `4ebfc3e` | Tester (§7, TC-001) | Conserva los ceros exactos con `screenText("0/0/0/0")` (tester, lote 1, pregunta 2) |
| `tests/e2e/notice.spec.ts` | `4ebfc3e` | Tester (§7, `:766`) | Solo se quita la línea de "1 control" |
| `tests/e2e/published.spec.ts` | `9dec9bf` | Tester (P-8) | `EVIDENCE` → VS-005, TC-001 publicada y TC-101/TC-104 publicada |
| `_project/slices/VS-005/reports/*.md` (`tester`, `coder`, `designer`, `breaker-user`, `breaker-code`, `clasificacion-9c`) | `docs(VS-005)` | Manager / agentes | |
| `_project/slices/VS-005/evidence/tester-lote-{1,3}-rojo.md`, `iphone-lote-2.md`, `iphone-manual.md` | `docs(VS-005)` | Tester / Manager (P-9) | |
| `_project/slices/VS-005/evidence/published/*.png` (14) | `e06597c` | Manager (P-8) | Solo las del verde (L-050). `VS-004/evidence/published/` sin cambios |
| `_project/slices/VS-005/evidence/capturas/lote-{1,2,3}/**` | `docs(VS-005)` | Generado (coder, §4) | `lote-{1,2,3}/.last-run.json` los genera Playwright y quedaron en el commit otra vez, como en VS-003 y VS-004 (L-070, `.gitignore` pendiente) |
| `_project/slices/VS-005/evidence/breaker-user/**` (`BRK-U-vs005.spec.ts.txt` y 12 capturas) | `f2e25cc` | Manager (etapa 9) | Copia en `.txt`: no la corre ninguna suite ni la ve `knip` |

**Archivos del plan que no aparecen en el diff:** las fotos `p9-<punto>-<modo>.jpg` de P-9. `iphone-manual.md` dice que el usuario confirmó los 8 puntos de palabra y no entregó fotos, como en VS-004 (D-047). No es tema de código; lo decide el Manager con el usuario.

## Hallazgos
| # | Tipo | Origen | Archivo:línea | Qué pasa (tipo de fallo) | Por qué importa | Sugerencia |
|---|---|---|---|---|---|---|
| 1 | Refactor futuro (§8 paso 3; precedente: clones de 11–12 líneas en pruebas, VS-003 hallazgo 1 y VS-004 hallazgo 2) | Del cambio | `tests/e2e/clear-button.spec.ts:420-432` ≈ `tests/e2e/field-helpers.ts:49-61` | **Ayuda de prueba copiada** (jscpd, 11 líneas): `openUntouched` repite línea por línea `openApp` (registrar los diálogos, abrir `/`, esperar el campo y los `0/0/0/0`) y solo cambia el final: no enfoca el campo y comprueba que no tiene el foco | Si mañana cambia cómo se abre la app en las pruebas (p. ej. otra espera o otro registro de diálogos), hay que acordarse de cambiarlo en dos sitios; si se cambia en uno solo, las pruebas de "campo sin foco" (TC-107 y su control) abrirían la app distinto que las demás sin que nadie lo note. En pruebas pesa menos que en la app | En `field-helpers.ts`, separar la parte común en una función sin foco (p. ej. `openUnfocused(page)`, que haga las líneas 50-58 y devuelva `{ page, field, dialogs }`), y que `openApp` la llame y luego haga `field.focus()`. `openUntouched` queda como `openUnfocused` + su comprobación `not.toBeFocused()`. Se puede hacer en el lote de mantenimiento de pruebas, junto con DT-022 |
| 2 | Deuda técnica (§8 paso 0: preexistente, cita DT) | Preexistente | `tests/e2e/field-helpers.ts:86`, `tests/e2e/group-helpers.ts:8` y los 9 clones preexistentes de la tabla de herramientas | **Deudas registradas que siguen abiertas:** DT-019 (exportaciones sin uso), DT-017, DT-020 y DT-022 (pruebas copiadas). No son de esta slice y no crecieron | No bloquea. Lo anoto para que las filas de deuda digan dónde está hoy cada cosa: las líneas se corrieron porque la slice agregó código arriba | El Manager actualiza las líneas: DT-019 → `numberRow` en `field-helpers.ts:86` (la fila dice `:70`); DT-022 → TC-098 publicada en `published.spec.ts:572-583` ≈ `:345-356` (VS-004 decía `:568-579` ≈ `:341-352`). Siguen en el lote de mantenimiento de pruebas |

**Nota de seguridad (una línea, para el agente security):** en el diff de `src/` e `index.html` no hay `innerHTML`, `localStorage`, `sessionStorage`, `indexedDB`, `fetch`, `XMLHttpRequest`, `sendBeacon` ni `console.log`; el SVG va escrito en la página (no pide nada a internet) y `clearAll` no lee ni envía lo escrito. El único `fetch` nuevo está en una prueba (`clear-button.spec.ts:163`, lee la hoja de estilos de la misma dirección).

## Lo que revisé y está bien
- **Reglas del proyecto (§6 del checklist):** el borrado no recorre el texto (no hay `.length` ni índices nuevos sobre lo escrito, C-014); ninguna expresión regular nueva en `src/`; nada se guarda ni sale (C-010); sin `innerHTML`; la app no propone texto (C-009; TC-113 lo comprueba). El único texto nuevo de la pantalla es `Borrar`, igual al diseño (F-007 §5.4) y escrito en un solo lugar de las pruebas (`CLEAR_BUTTON_TEXT`, L-042).
- **Nombres:** en inglés y con los nombres propuestos por el architect y el plan (`clearButton`, `clearAll`, `title-row`, `clear-button`). **Nota para el Manager:** el glosario de `project-context` todavía no tiene `clearButton` / `ClearButton` ni `TitleRow` (VS-005.md §3 lo deja como tarea del Manager). Tampoco `notice`, que ya estaba pendiente desde VS-004.
- **Interfaces públicas:** `data-testid` `title-row` y `clear-button` (no empiezan por `count-`), `clearAll` en el orden exacto de §5.2 (`value`, `scrollTop`, `acceptedText`, `selected`, `isHistoryStale`, `refreshScreen`, `focus`), y los tokens `--size-touch-button`, `--size-button-icon`, `--focus-ring-width`, `--focus-ring-offset` con los valores de §2.3.
- **DT-003 no empeora** en lo que el plan aprobó: `clearAll` usa la misma marca `isHistoryStale` que ya existía; no hay una segunda forma de "historial viejo". La consecuencia (deshacer apagado tras el primer borrado) la aceptó el usuario al aprobar el plan.
- **Valores del dominio:** el cambio no agrega números del dominio (A-001, A-002 no aparecen en el diff de `src/`). 56, 24, 3 y 2 px son tokens del sistema de diseño, no supuestos.
- **Comentarios de `src/main.ts:107-121`:** explican el porqué (el aviso no se toca; `focus()` dentro del toque por el iPhone; el `mousedown` mantiene el teclado). Coinciden con el código. Ver sugerencia de estilo 1.

### Calidad de las pruebas
Leí completos `clear-button.spec.ts` (1 167 líneas), el diff de `field-helpers.ts`, `captures.spec.ts`, `didactic-screen.spec.ts`, `screen.spec.ts`, `notice.spec.ts` y `published.spec.ts`.
- **Trazabilidad:** TC-100 a TC-113 tienen prueba con su ID en el título (`clear-button.spec.ts`, `didactic-screen.spec.ts` para TC-112 aproximación, `published.spec.ts` para TC-101/TC-104 publicada, `captures.spec.ts`). TC-114 es manual (`iphone-manual.md`, 8/8). Las restricciones duras de F-007 §7 tienen su caso (C-008 TC-102; C-009/C-010 TC-113 y TC-111; C-011 TC-104 y TC-110 b; C-012 TC-101 a TC-108; C-015 TC-103 y TC-104 borde; C-017 TC-101, 102, 104, 108, 110; C-018 TC-101, 103, 104, 108, 109; A-001/D-007 TC-102 y TC-104; A-002 TC-109; D-017 TC-111).
- **¿Prueban algo?** Sí. Cada línea de `clearAll` tiene una prueba que se pone en rojo sin ella: sin el `click`, TC-101 (rojo del lote 2); sin `acceptedText = ""`, TC-104 borde y TC-108 (daños del tester: vuelve `casa`, `casaç`); sin `focus()`, TC-105 (b) y TC-107 foco; sin el `preventDefault`, TC-105 (a) (`times the field lost the focus` 1); sin `isHistoryStale`, TC-110 (a) (`casacasa`, visto en el rojo); sin `scrollTop = 0` o sin `refreshScreen`, TC-102 de 8 líneas (alto y desplazamiento). Los controles (TC-107 control, TC-108, TC-109, TC-110 b, TC-111, TC-112) tienen cada uno su daño en rojo, documentado con su salida exacta.
- **Bordes:** 1 y 100 caracteres, 101 al pegar, solo espacios, 8 líneas desplazadas, emojis de varias partes, dos toques, campo vacío, 4 999 / 5 000 ms, composición terminada y cancelada, deshacer 1 y 3 veces con las 2 formas, recargar y volver, 320/359/360/390 px y letra más ancha. Ninguno de F-007 §7 queda sin prueba.
- **Señales de alerta:** sin `.only`, `.skip` ni `fixme` nuevos; las comparaciones son exactas salvo medidas de píxeles (±0,5 del plan); el reloj está pausado donde hay tiempo (TC-109, TC-110 b). La única espera real (`clear-button.spec.ts:971`, 1 s) es el mismo patrón ya usado en `round1.spec.ts:48` y `colored-text.spec.ts:1254` (el navegador repone valores tarde, TC-043), y está explicada en su comentario.
- **La ayuda `expectEmptied`** no comprueba el foco a propósito (plan §5.3) y lee campo, capa, pintado y conteos en una sola lectura (L-075).

## Sugerencias de estilo (máx. 3, solo en la ronda 1)
- `src/main.ts:107-114` — el comentario dice "the app is left as just opened", pero la línea `isHistoryStale = true;` es justo lo que **no** es como recién abierta (deshacer queda apagado) y no tiene explicación propia. Sugerencia: una línea encima, p. ej. `// Undo and redo must not bring back what was cleared (F-007 P-1): they stay off until reload (DT-003).` — así quien lea `clearAll` entiende por qué está esa marca sin ir al plan.
- `tests/e2e/clear-button.spec.ts:1058` — el parámetro desestructurado se llama `window`, igual que el objeto global del navegador que las demás funciones del archivo usan dentro de `evaluate`. Sugerencia: `viewport` (y en `readLayout`, `:1047`) — evita confundir "el tamaño medido" con "la ventana".
- `tests/e2e/clear-button.spec.ts:533`, `:536` y `:1035` — escriben `"clear-button"` a mano, aunque el archivo define `BUTTON` en `:61` para eso. Sugerencia: usar `BUTTON` también ahí — un solo lugar con el identificador del botón.

Se omitieron 0 sugerencias de estilo.

## Pruebas de mutación
`src/counting.ts` y `src/inputFilter.ts` (D-020, plan §2.4), que **no cambiaron** en esta slice. La lógica nueva (`clearAll`) vive en `src/main.ts`, que está fuera de la mutación por D-020 y se prueba con E2E (plan §2.4, aprobado); no hay archivos nuevos en `src/`. Duración: 16 s. **Stryker no dejó archivos:** `git status --porcelain --ignored` después de correrlo no muestra `.stryker-tmp/` ni `reports/` (sus reporteros son `clear-text` y `progress`, solo consola). Nada que limpiar.

| Archivo | Puntaje | Muertos | Sobrevivientes | Sin cobertura |
|---|---|---|---|---|
| `src/counting.ts` | 97,06 % (igual que VS-004) | 33 | 1 | 0 |
| `src/inputFilter.ts` | 93,55 % (igual que VS-004) | 116 | 7 | 1 |

| Mutante (archivo:línea) | Cambio | Clasificación | Por qué |
|---|---|---|---|
| `src/counting.ts:12` | `Intl.Segmenter("es-CO", {})` | **Equivalente** (§10 paso 1) | `granularity` vale `"grapheme"` por defecto. Igual que en VS-001, VS-003 y VS-004 |
| `src/inputFilter.ts:22` | `Intl.Segmenter("es-CO", {})` | **Equivalente** (§10 paso 1) | La misma razón |
| `src/inputFilter.ts:41` (2: condición en `false`, sobrevive; `""` → texto, sin cobertura) | `if (false) return ""` · `return "Stryker was here!"` | **Equivalente** (§10 paso 1) | Rama inalcanzable: `applyInput` borra todo con `hasForeignLetter` antes de llamar a `keepAllowed`, con la misma condición. Igual que en VS-004 |
| `src/inputFilter.ts:42` | `if (false) return character` | **Equivalente** (§10 paso 1) | Lo que llega es exactamente una letra del español y la rama de abajo devuelve lo mismo. Igual que en VS-004 |
| `src/inputFilter.ts:81` (2) | `previousText.length + lengthAfter` · `Math.max(...)` | **Preexistente → DT-028** (§10 paso 2) | Ya registrado; caso que los mata en la fila de DT-028: `applyInput("ca", "ca\u{0663}a", 3)` → `{ text: "caa", cursor: 2 }` |
| `src/inputFilter.ts:85` | `if (false \|\| …)` (sin `end > limit`) | **Preexistente → DT-028** (§10 paso 2) | El mismo caso de DT-028 lo mata |
| `src/inputFilter.ts:115` | sin `.filter(Boolean)` | **Equivalente** (§10 paso 1) | Los `""` no ocupan lugar en `takeWhileItFits`. Igual desde VS-001 |

Ningún "Sería bloqueante". Ningún mutante nuevo.

## Deuda técnica propuesta
- DT-propuesta — `openUntouched` copia `openApp` (hallazgo 1): sumarlo a la fila de DT-022 — impacto bajo (pruebas) — lote de mantenimiento de pruebas.
- DT-propuesta — Actualizar las líneas de DT-019 (`field-helpers.ts:86`) y DT-022 (`published.spec.ts:572-583` ≈ `:345-356`) (hallazgo 2) — impacto nulo (solo la ubicación) — al registrar el cierre de VS-005.

## Lecciones propuestas
- Ninguna nueva. Se confirma L-070: los `.last-run.json` de las capturas siguen entrando en los commits de evidencia (tercera slice seguida); conviene ponerlos en `.gitignore` en el próximo mantenimiento.

## Autorrevisión
**Rondas:** 2 · **Ronda 1:** 2 ❌ → (a) punto 8: el hallazgo 2 citaba los clones de `published.spec.ts` como "preexistentes" sin comprobar que no caían en bloques nuevos: lo comprobé contra el diff (nuevo: imports, `:76`, `:141-147`, `:586-619`) y lo escribí en la tabla de herramientas; (b) punto 12: la primera pega decía solo "falta un comentario"; la reescribí con el texto propuesto y por qué ayuda · **Ronda 2:** 0 ❌

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | 10 revisiones con resultado | ✅ | Tabla de herramientas: 1, 2, 3, 5, 6 y 10 con su comando; 4, 7, 8 y 9 por lectura con su fuente. Ninguna herramienta falló. Las E2E no se corren (guarda); se leyeron y se apoyan en las salidas del tester, el coder y el Manager |
| 2 | Mapa cubre cada archivo del diff | ✅ | `git diff main...HEAD --stat`: 378 archivos = `index.html`, 2 de `src/`, 7 de `tests/e2e/`, 6 reportes, 4 `.md` de evidencia y el resto evidencia (capturas de 3 lotes, `published/`, `breaker-user/`), todos en filas o grupos del mapa |
| 3 | Leí todas las pruebas de la slice | ✅ | `clear-button.spec.ts` completo; diffs completos de `field-helpers.ts`, `captures.spec.ts`, `didactic-screen.spec.ts`, `screen.spec.ts`, `notice.spec.ts`, `published.spec.ts`. El coder no escribió pruebas (plan §3) |
| 4 | Archivos nuevos con lógica en la mutación | ✅ | No hay archivos nuevos en `src/`; `clearAll` está en `main.ts`, fuera por D-020 y plan §2.4 (dicho en "Pruebas de mutación") |
| 5 | Cada sobreviviente clasificado con su paso | ✅ | 8 sobrevivientes + 1 sin cobertura en 7 filas (`:41` y `:81` agrupan 2), cada una con §10 paso 1 o 2 |
| 6 | Contraste con la autorrevisión del coder | ✅ | Revisé sus 3 tablas: TDD (coincide con `git log`), "ninguna prueba ablandada" (los `feat` solo tocan `src/` e `index.html`), alcance, interfaces (orden de `clearAll` = §5.2), tamaño (+59/−4, +16, +4 coinciden con el diff). El "por razonamiento" de lote 2 #14 (sin `mousedown` falla TC-105 a) lo confirma el daño del tester (`fieldBlurs` 1). Lote 1 #2 ❌ (rojo no leído por el coder) lo declara él mismo. Nada contradicho |
| 7 | Hallazgos de rondas anteriores | ✅ | No aplica: ronda 1 |
| 8 | Archivo:línea real y origen comprobado | ✅ | H1: `clear-button.spec.ts:420-432` (archivo nuevo de la slice) y `field-helpers.ts:49-61` (leídos). H2: `field-helpers.ts:86` (knip), clones preexistentes fuera de los bloques nuevos del diff de `published.spec.ts`. Pegas: `main.ts:107-114`, `clear-button.spec.ts:533`, `:536`, `:1035`, `:1047`, `:1058`, `:61` (leídos) |
| 9 | Cada clasificación cita su paso | ✅ | H1: §8 paso 3 (con precedente). H2: §8 paso 0. Mutantes: §10 pasos 1 y 2 |
| 10 | Cada Bloqueante / "Sería bloqueante" con su caso exacto | ✅ | No hay. Los mutantes de DT-028 traen igual su caso (`applyInput("ca", "ca\u{0663}a", 3)` → `{ text: "caa", cursor: 2 }`) |
| 11 | Ningún hallazgo repite un DT | ✅ | `_project/tech-debt.md` leído: H2 cita DT-017, DT-019, DT-020, DT-022; mutantes citan DT-028; H1 no está registrado |
| 12 | "Qué pasa" empieza por el tipo de fallo; máx. 3 pegas | ✅ | "Ayuda de prueba copiada", "Deudas registradas que siguen abiertas"; 3 sugerencias, 0 omitidas |
| 13 | Prueba del coder | ✅ | No hay Bloqueantes. H1 trae la función propuesta, las líneas que mueve y quién la usa |
| 14 | Prueba del usuario | ✅ | "Por qué importa" habla de cambiar algo en dos sitios y de que las filas de deuda digan dónde está cada cosa, sin jerga |

STATUS: DONE
