# Revisión de cierre, ronda 1 — VS-003
**Fecha:** 2026-11-30 · **Rama revisada:** `feature/VS-003-letras-en-su-grupo` (HEAD `ce12bd3`) vs. `main` (`git diff main...HEAD`) · **Nivel de riesgo:** Alto (aprobado por el usuario, `clasificacion-9c.md`)

## Resumen
El código de la app está en buen estado. Es corto (`src/coloredText.ts` 88 líneas; `counting.ts`, `main.ts`, `styles.css` e `index.html` con cambios pequeños), sigue el plan al pie de la letra y pasa todas las herramientas: tipos, lint con complejidad ≤ 10, 461 unitarias en verde y ninguna duplicación en `src/`. El TDD se ve en el historial en cada paso.

**0 bloqueantes.** Hay 4 hallazgos del cambio (3 Refactor futuro y 1 Deuda técnica, todos en `tests/` o en la configuración de mutación) y 1 preexistente (deudas ya registradas, DT-017, DT-019 y DT-020, que siguen abiertas). La ronda 1 no tocó la app. Las 27 `test.fixme` de BRK-U-1 y BRK-U-2 son deuda aprobada por el usuario y no se cuentan como pruebas saltadas sin motivo; abajo opino cómo quedaron marcadas (hallazgos 2 y 3).

## Resultado de las herramientas
| Revisión | Comando | Resultado |
|---|---|---|
| Duplicación | `npx jscpd src tests --min-lines 10` | 9 clones (115 líneas, 1,51 %), **todos en `tests/`**; en `src/` y en el CSS, 0. **6 del cambio** (hallazgo 1). **3 preexistentes:** `group-look.spec.ts:394` ≈ `published.spec.ts:363` (DT-020), `published.spec.ts:48` ≈ `skeleton.spec.ts:5` y `round1.spec.ts:13` ≈ `unit/round1.test.ts:4` (DT-017) |
| Complejidad | `npx eslint .` (regla `complexity` máx. 10) | Sin errores ni avisos |
| Código sin uso | `npx knip` | 5 archivos de `.claude/hooks/` y la dependencia `jscpd`: **falsos positivos ya conocidos** (VS-001, D-020). `numberRow` (`tests/e2e/field-helpers.ts:59`) y el tipo `Key` (`tests/e2e/group-helpers.ts:8`) son **DT-019**, preexistentes (hallazgo 5). Tipo `PaintClass` (`src/coloredText.ts:6`): es interfaz pública del plan §5.2 (`export type PaintClass`). Igual que con `CharacterGroup` en VS-002, **no es hallazgo** |
| Tipos | `npx tsc --noEmit` | Sin errores |
| Pruebas | `npm run test:unit` | 7 archivos, **461/461 en verde** |
| Mutación | `npx stryker run` | 140 mutantes en `src/counting.ts` y `src/inputFilter.ts`: 131 muertos, 5 sobrevivientes, 0 sin cobertura, 4 con error. Los 5 están en líneas **preexistentes** (ver la sección de mutación) |

**Dependencias nuevas:** ninguna. `package.json`, el lockfile y la configuración (`playwright.config.ts`, `stryker.config.json`, `vitest.config.ts`, `eslint.config.js`, `.github/`) no cambian, igual que dice el plan §2.2.

## Mapa de archivos
| Archivo | Paso(s) según los commits | ¿En el plan? | Nota |
|---|---|---|---|
| `index.html` | `feat(P-3)` `de855b0` | Sí (P-3) | La envoltura es idéntica al plan; el `<textarea>` conserva sus atributos y su orden |
| `src/counting.ts` | `test(P-2)` `0a23e2d` (esqueleto) → `feat(P-2)` `76d018d` | Sí (P-2) | `classify`, `VOWELS`, `CONSONANTS`, `DIGIT` y `ONLY_WHITE_SPACE` no cambian (criterio de P-2) |
| `src/coloredText.ts` | `test(P-2)`, `feat(P-2)`, `feat(P-3)`, `test(P-4)` `4313f67` (esqueleto), `feat(P-4)` `3705401`, `feat(P-5)` `57bb923` | Sí (P-2 a P-5) | Funciones y tipos idénticos a §5.2 |
| `src/coloredText.test.ts` | `test(P-2)`, `test(P-4)` | Sí (coder) | |
| `src/main.ts` | `feat(P-3)`, `feat(P-4)`, `feat(P-5)` | Sí (P-3 a P-5) | Ninguna asignación nueva a `textField.value` ni a `setSelectionRange` (DT-003 no empeora). La única asignación nueva es `coloredText.scrollTop` |
| `src/styles.css` | `feat(P-3)` | Sí (P-3) | Selector compartido de geometría, `font-kerning: none` (aprobado), sin `::selection` propio y `.char--emoji` sin color |
| `tests/unit/counting.test.ts` | `test(acceptance)` `a979a04` | Tester (P-1) | DT-010 |
| `tests/unit/colored-text.test.ts` | `a979a04` | Tester (P-2) | |
| `tests/unit/colored-text-pending.test.ts` | `test(acceptance)` `aea7a7d` | Tester (P-4) | El plan no nombra este archivo, pero §5.2 dice que las funciones "las prueba el tester en `tests/unit/`". Es soporte: unitarias de `findPending` y de `paintPieces` con `pending`, sin comportamiento nuevo |
| `tests/e2e/colored-text.spec.ts` | `54ed373`, `aea7a7d`, `b30c380`, `70984fa`, ronda 1 (`8188a07`, `480d081`, `ce12bd3`) | Tester (P-3 a P-6, ronda 1) | |
| `tests/e2e/color-helpers.ts` | `54ed373`, `aea7a7d`, `b30c380`, `70984fa`, `8188a07` | Tester (P-3, §5.3) | El plan permite este archivo. `readLines` es de la ronda 1 |
| `tests/e2e/field-helpers.ts` | `54ed373`, `aea7a7d`, `70984fa` | Tester (P-3, P-4) | |
| `tests/e2e/didactic-screen.spec.ts`, `tests/e2e/typing.spec.ts` | `54ed373` | Tester (P-3) | Usan la función compartida (L-042) |
| `tests/e2e/captures.spec.ts` | `54ed373`, `aea7a7d`, `b30c380`, `70984fa` | Tester (lotes 2 a 4) | |
| `tests/e2e/published.spec.ts` | `a979a04`, `70984fa` | Tester (P-1, P-7) | `EVIDENCE` apunta a la carpeta de VS-003 |
| `_project/slices/VS-003/plan.md` y `reports/*.md` | `docs(VS-003)` | Manager / agentes | Las aprobaciones del usuario del 2026-11-30 |
| `_project/slices/VS-003/evidence/**` (capturas, fotos, notas, `breakers-repro/*.txt`) | `docs(VS-003)` | Manager / Generado | `evidence/capturas/lote-4/.last-run.json` es un archivo que genera Playwright (`{"status":"passed"}`) y se subió por descuido: en el lote 3 se pidió borrarlo. No afecta a la app (ver lecciones propuestas) |

**Archivos del plan que no aparecen en el diff:**
- Las fotos `p8-<punto>-<modo>.jpg` de P-8. `evidence/iphone-manual.md` dice que el Manager no las recibió y que el registro se basa en lo que informó el usuario. El plan pide "resultado y foto en los dos modos" para dar por terminado P-8. No es un tema de código, pero el Manager debe decidirlo antes de cerrar.
- `fix(P-6)` en `src/styles.css`: no hizo falta, porque TC-078 pasó con lo de P-3, como preveía el plan.

## Hallazgos
| # | Tipo | Origen | Archivo:línea | Qué pasa (tipo de fallo) | Por qué importa | Sugerencia |
|---|---|---|---|---|---|---|
| 1 | Refactor futuro | Del cambio | `tests/e2e/colored-text.spec.ts:92-105` ≈ `published.spec.ts:440-454`; `colored-text.spec.ts:425-438` ≈ `group-look.spec.ts:72-82`; `colored-text.spec.ts:743-760` ≈ `round1.spec.ts:82-101`; `published.spec.ts:364-376` ≈ `:490-503`; `published.spec.ts:390-400` ≈ `:413-421`; `colored-text.spec.ts:1082-1093` ≈ `:1101-1112` | **Código de prueba copiado** (jscpd, de 11 a 18 líneas cada uno). El más delicado es la **fórmula de contraste WCAG** (`luminance` y `contrast`), copiada de `group-look.spec.ts`. También se copian la forma de deshacer y rehacer de TC-044 (`HISTORY_WAYS`), "escribir casa letra por letra", en la versión local y en la publicada, y el bloque "recargar, nada guardado, solo la app" | Es la misma clase de copia que DT-008 y DT-020: si mañana cambia una regla (el contraste mínimo o qué cuenta como "no sale nada", C-010), hay que acordarse de cambiarla en dos o tres sitios, y una copia vieja puede seguir en verde sin probar lo nuevo. En pruebas pesa menos que en la app, y ningún clon pasa mucho del umbral | Llevar `luminance` y `contrast` a `group-helpers.ts` y que lo usen las dos pruebas. Exportar `HISTORY_WAYS` desde una ayuda compartida. Juntar el bloque de recargar y comprobar en una función de `published.spec.ts`. Hacerlo junto con DT-020 |
| 2 | Refactor futuro | Del cambio | `tests/e2e/colored-text.spec.ts:1770-1772` | **Comentario que contradice el código:** dice que el barrido falló con `"-5"` y que "the others protect the rules of line breaking that already work". Pero `DEBT_SWEEP_PAIRS` (`:1687`) también deja en fixme a `"-0"`, que según el tester también estaba en rojo | Quien retome la deuda leerá que `-0` es un control que funciona y puede no esperar que falle | Decir "With `-5` and `-0` it failed (both fixme, BRK-U-1)" |
| 3 | Refactor futuro | Del cambio | `tests/e2e/colored-text.spec.ts:1687`, `:1736-1759` y `:1773-1797` | **Control que depende de la letra de la máquina (L-044):** las 12 parejas activas del barrido y el BRK-U-2 "reducido" a 320 miden dónde se corta la línea, igual que las frases que el tester marcó enteras en `ce12bd3`. Su propia lección dice que los verdes de un grupo expuesto "no sirven como control". Hoy pasan en Windows y en la CI | Si cambia la letra de la CI (una imagen nueva de Ubuntu o de WebKit), pueden pasar a rojo por la deuda BRK-U y no por un defecto nuevo, como ya pasó con 5 pruebas en la corrida 46482141092. Además, `test.fixme` no avisa cuando la deuda se arregla: las 27 siguen saltadas en silencio | Sin cambio ahora. En la fila de la deuda BRK-U, anotar que estas pruebas activas son "controles frágiles" y el procedimiento para retomarla que dejó el tester (quitar `test.fixme`, `DEBT`, `DEBT_SWEEP_PAIRS` y `debtAt`). Si vuelven a fallar en la CI, marcarlas como el resto del grupo sin otra ronda |
| 4 | Deuda técnica | Del cambio | `tests/e2e/colored-text.spec.ts:1018-1042` | **Prueba que fija un defecto como esperado:** el TC-083 "componer sobre una letra seleccionada" exige `painted: "CV_V"` con `counts: "2/2/0/0"`, es decir, 3 letras pintadas y 4 contadas, que es justo BRK-C-1. El título lo presenta como regla ("deja los conteos de antes de componer"). Solo el comentario de `:1018` aclara que es el comportamiento vigente | Cuando se pague BRK-C-1, esta prueba se pondrá en rojo, y alguien puede leerlo como una regresión y "arreglar" el código para volver al defecto. Es una prueba de caracterización legítima (decisión del usuario), pero debe estar atada a su deuda | En la fila de BRK-C-1 de `tech-debt.md`, nombrar esta prueba como la que hay que cambiar al pagarla (esperado `2/1/0/0` mientras espera, según el tester). Si se toca el archivo, agregar al título "(comportamiento vigente, deuda BRK-C-1)" |
| 5 | Deuda técnica | Preexistente | `tests/e2e/field-helpers.ts:59`, `tests/e2e/group-helpers.ts:8` y los clones de DT-017 y DT-020 | **Deudas registradas que siguen abiertas:** DT-019 (exportaciones sin uso), DT-017 y DT-020 (pruebas duplicadas). DT-019 dice "al tocar otra vez esas ayudas", y esta slice tocó `field-helpers.ts` sin atenderla | No bloquea, porque no es del cambio. Lo anoto para que el Manager actualice el "cuándo" de esas filas: el momento que nombraban ya pasó | Mover DT-017, DT-019 y DT-020, junto con el hallazgo 1, a un lote de mantenimiento de pruebas o a la próxima slice que toque `tests/e2e/*-helpers.ts` |

**Nota de seguridad (una línea, para el agente security):** `showColoredText` arma la capa con `createElement` y `textContent`, nunca con `innerHTML` (`src/coloredText.ts:58-64`), y TC-080 lo prueba con `<b>a</b> &`. En `src/` no hay `localStorage`, `fetch` ni `console.log`.

## Lo que revisé y está bien
- **TDD visible:**
  - P-2: `a979a04` y `0a23e2d` → `76d018d`.
  - P-3: `54ed373` → `de855b0`.
  - P-4: `aea7a7d` y `4313f67` → `3705401`.
  - P-5: `aea7a7d` → `57bb923`.

  Los commits `test(P-X)` solo agregan pruebas y esqueletos (que lanzan un error o devuelven `[]` o `{0,0}`). Ningún `feat` toca pruebas. P-1, P-6 y P-7 son solo de pruebas, con un criterio escrito antes. P-8 es manual.
- **Trazabilidad:** TC-065 a TC-080, TC-083 y TC-084 tienen pruebas con su ID en el nombre, en `tests/unit/` y `tests/e2e/`. TC-081 es la regresión de pruebas existentes, que siguen sin cambios. TC-082 es manual (`iphone-manual.md`). DT-010 tiene sus 4 pruebas. La mutación lo confirma: **ya no sobrevive ningún mutante de `src/counting.ts:8-9`** (criterio (c) de P-1), así que DT-010 se puede marcar como atendida.
- **Reglas del proyecto:**
  - Recorrido por grafemas con `Intl.Segmenter` y juicio en NFC (C-014): `classifyCharacters` normaliza cada grafema antes de llamar a `classify`.
  - Ninguna expresión regular nueva de letras con la bandera `i`. `EMOJI` usa propiedades Unicode.
  - Un solo origen de la regla: `paintPieces` y `countCharacters` salen de `classifyCharacters` (TC-066).
  - Nada se guarda ni sale del celular, y no hay textos nuevos en pantalla.
  - Nombres en inglés y del glosario (`characterGroup` → `CharacterGroup`, `vowel`, `consonant`, `digit`, `other`).
  - Interfaces idénticas a §5.1 y §5.2 (`data-testid="colored-text"` no empieza por `count-`).
- **Calidad de las pruebas:** prueban lo visible (notación por carácter, colores calculados, píxeles alineados, árbol accesible, peticiones). Las ayudas de medida tienen su "control de la herramienta" que demuestra que muerden (L-045), con la capa corrida 2 px o más angosta. No hay `test.only`, `skip` sin motivo, `TODO` ni `console.log`. Las 27 `test.fixme` llevan su motivo (`DEBT`) y su comentario de decisión, y el tester dejó escrito cómo retomarlas.
- **Comentarios de la app:** explican el porqué y coinciden con el código. Ejemplos: `commonEnd` ("in `aa` → `aaa` the same letter is not counted twice"), el `<br>` final, `color` que se conserva para la marca de composición y `font-kerning`.

## Sugerencias de estilo (máx. 3, solo en la ronda 1)
- `tests/e2e/colored-text.spec.ts:37`: quedó una línea en blanco dentro de la lista de `import` (resto de una edición de la ronda 1). Quitarla deja la lista continua y ordenada.
- `tests/e2e/colored-text.spec.ts:1681`, `:1705`, `:1719`, `:1758` y `:1777`: el mismo comentario largo en español aparece 5 veces, además de la constante `DEBT`, que ya dice lo mismo. Basta con un comentario arriba del bloque y `DEBT` en cada `test.fixme`. Además, los demás comentarios del archivo están en inglés (C-013). Un solo comentario en inglés se lee mejor y no se desactualiza en cinco lugares.
- `src/coloredText.ts:15`: es el tercer `Intl.Segmenter` igual del proyecto, con un tercer nombre (`characters`; ya existen `graphemes` en `counting.ts:12` y `segmenter` en `inputFilter.ts:22`). Usar el mismo nombre en los tres archivos, o exportarlo de uno solo, ayuda a ver que es la misma pieza (ya se sugirió en VS-001).

Se omitieron 2 sugerencias de estilo.

## Pruebas de mutación
Archivos mutados: `src/counting.ts` y `src/inputFilter.ts` (configuración de D-020, sin cambiarla). Duración: 16 s.

| Archivo | Puntaje | Muertos | Sobrevivientes | Sin cobertura |
|---|---|---|---|---|
| `src/counting.ts` | 97,06 % | 33 | 1 | 0 |
| `src/inputFilter.ts` | 96,08 % | 98 | 4 | 0 |

(Hubo 2 mutantes con error en cada archivo: no compilan, no cuentan como sobrevivientes).

| Mutante (archivo:línea) | Cambio | Clasificación | Por qué |
|---|---|---|---|
| `src/counting.ts:12` | `Intl.Segmenter("es-CO", {})` | Equivalente (preexistente) | `granularity` vale `"grapheme"` por defecto. Ya estaba clasificado así en VS-001. La línea no está en el diff |
| `src/inputFilter.ts:22` | `Intl.Segmenter("es-CO", {})` | Equivalente (preexistente) | El mismo motivo |
| `src/inputFilter.ts:93` | Quitar `.filter(Boolean)` | Equivalente (preexistente) | Los `""` no ocupan lugar en `takeWhileItFits`. Ya estaba clasificado así en VS-001 |
| `src/inputFilter.ts:6` | Quitar `^` de `NUMBER_KEY` | Preexistente: **DT-011** | Ya registrado (VS-004) |
| `src/inputFilter.ts:16` | Quitar `^` de `SPANISH_LETTER` | Preexistente: **DT-011** | Ya registrado (VS-004) |

**`src/coloredText.ts` tiene lógica y no se muta** (hallazgo de configuración, Refactor futuro, propuesto como DT abajo). `findPending`, `commonStart` y `commonEnd` tienen límites del tipo "uno más, uno menos": `limit - start`, `start >= end` y el agrandado a grafemas con `containing(end - 1)`. Esa lógica decide CA-33 (las fichas no cambian mientras se compone) y CA-23 (colores = fichas). Es justo el tipo de código donde la mutación encuentra bordes sin prueba, y las unitarias que lo cubren (`src/coloredText.test.ts`, `tests/unit/colored-text-pending.test.ts`) son rápidas. **Conviene sumarlo** a `mutate` en `stryker.config.json`. Eso cambia D-020, así que lo decide el usuario. No lo corrí con una opción de línea de comandos, porque reemplazaría la configuración.

## Deuda técnica propuesta
- DT-propuesta — Pruebas copiadas en VS-003 (hallazgo 1): la fórmula de contraste en `colored-text.spec.ts` y `group-look.spec.ts`, `HISTORY_WAYS` en `colored-text.spec.ts` y `round1.spec.ts`, "casa letra por letra" en la versión local y la publicada, y los bloques repetidos de `published.spec.ts` — Una regla que cambie (contraste mínimo, C-010) hay que cambiarla en varios sitios — Junto con DT-017, DT-019 y DT-020, en un lote de mantenimiento de pruebas.
- DT-propuesta — Sumar `src/coloredText.ts` a la mutación (`stryker.config.json`, cambia D-020) — Hoy los límites de `findPending` (composición, CA-33) no pasan por Stryker — Antes de la próxima slice que toque la composición, o junto con BRK-C-1.
- DT-propuesta — Completar las filas de las deudas BRK-U-1/BRK-U-2 y BRK-C-1 (hallazgos 2, 3 y 4): nombrar el TC-083 "sobre una letra seleccionada" como la prueba que cambia al pagar BRK-C-1; anotar que el barrido y el BRK-U-2 reducido a 320 son controles que dependen de la letra; corregir el comentario de `:1770-1772`; y copiar el procedimiento del tester para quitar las `test.fixme` — Sin esto, quien pague la deuda puede leer un rojo esperado como una regresión — Al registrar esas deudas en `main`, al cierre de la slice.

## Lecciones propuestas
- Al dejar como deuda un defecto con pruebas que lo fijan, el título de la prueba debe decir "comportamiento vigente, deuda X", no solo un comentario encima. El nombre es lo que se ve en el reporte cuando falla. — Por qué: el TC-083 sobre una selección parece una regla y, al pagar BRK-C-1, su rojo se puede confundir con una regresión.
- Cuando una slice agrega un archivo con lógica de reglas (aquí `src/coloredText.ts`), el plan debe decir si entra en la mutación (D-020). — Por qué: hoy la configuración de Stryker es una lista fija y el archivo nuevo quedó fuera sin que nadie lo decidiera.

STATUS: DONE
