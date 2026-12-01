# Plan de VS-004
# Reporte del planner — VS-004
**Fecha:** 2026-11-30

## Resumen
Plan en `_project/slices/VS-004/plan.md`: los **9 pasos del esbozo aprobado**, sin agregar, partir ni juntar ninguno, en **3 lotes**:
- **Lote 1 (P-1 a P-3, Alto):** la regla de qué letra pide aviso, y el borrado al escribir, pegar y componer. Aún sin mensaje.
- **Lote 2 (P-4, P-5, Alto ante la duda):** el mensaje y sus 5 s.
- **Lote 3 (P-6 a P-9, Normal):** tamaño y lugar exactos, volver atrás, prueba publicada e iPhone.

Son ~85 líneas de app en total. Lo pesado son las ~20 pruebas viejas que cambian en el lote 1.

La técnica:
- la regla del aviso sale de **la misma** condición con que el filtro rechaza hoy una letra (`hasForeignLetter` en `src/inputFilter.ts`);
- el borrado vive en `applyInput` (`{ text: "", cursor: 0, notice: true }`);
- el aviso es una región `role="status"` que **siempre** existe vacía, sin `display: none`;
- el tiempo se prueba con el **reloj simulado** de Playwright, sin esperas reales.

## Librerías verificadas
| Librería | Versión | Fuente (ID de Context7) | Para qué |
|---|---|---|---|
| Playwright (ya instalada, no es dependencia nueva) | 1.64.1 | `/microsoft/playwright/v1.64.1` (`docs/src/clock.md`) | `page.clock.install` antes de `goto`, `pauseAt` y `runFor`: medir los 5 s del aviso sin esperar (L-076) |
| MDN (documentación, no es dependencia) | — | `/mdn/content` (guía *ARIA live regions*) | La región de anuncio va vacía en el HTML inicial. `role="status"` es amable (no interrumpe). El comportamiento varía entre lectores |

**Dependencias nuevas: ninguna.**

## Piezas del stack por decidir
- Ninguna.

## Lo que debe hacer el usuario
- **Antes de empezar:** aprobar el plan y responder las preguntas de abajo.
- **Al cerrar el lote 1:** 3 fotos en el iPhone (plan §2.5):
  - mantener la "c" y elegir "ç";
  - mantener la "e" y elegir "è";
  - pegar `façade` desde Notas.

  Todavía sin mensaje.
- **Al cerrar el lote 2:** 4 comprobaciones en el iPhone: el mensaje con el teclado abierto, los 5 s, seguir escribiendo y **VoiceOver** (¿repite el mensaje con una 2.ª "ç"?).
- **Lote 3, P-9:** la lista completa de TC-099 (8 puntos, claro y oscuro, con fotos).
- **Al final:** aceptar la preview y el mensaje de fusión.

## Preguntas para el usuario
Ninguna detiene el plan: si el usuario lo aprueba sin decir otra cosa, se aplica la recomendación.

1. **"a" + signo de tecla (U+20E3), un caso raro.**
   - Hoy no entra, en silencio, porque es una letra del español con una marca de más.
   - **Recomiendo que dé aviso**, igual que "ç" + tecla. Sigue la misma regla de C-011: "una letra del español con una marca ajena es de otro idioma". Además deja una sola regla, sin excepción.
   - *Contra:* nadie la nombró en F-006 §2.
   - La tabla de TC-085 (plan §5.2) lleva la recomendación.
2. **DT-011, deuda que dice "se atiende en VS-004".**
   - La parte (a), "casa" + U+0D4E + "a", **entra en P-1**. Ahora espera el aviso, por la regla de los casos raros que usted aprobó el 2026-11-30.
   - La parte (b) pide una **regla nueva**: qué pasa con un carácter invisible delante de una tecla de número (1️⃣). No es de este aviso.
   - **Recomiendo** dejar (b) abierta y moverla al próximo lote de mantenimiento (L-057).
3. **Cambio de modo claro/oscuro con el aviso a la vista** (borde de VS-004.md §6).
   - Es **barato**: una prueba de control en P-6, con el reloj pausado y 0 líneas de app, porque el aviso usa solo tokens.
   - **Recomiendo incluirlo.**
   - *Contra:* agrega una prueba que no estaba en los TC. Si prefiere no hacerlo, se queda como borde que espera.
   - **No** está en el plan todavía: lo agrego si usted dice que sí.
4. **Mutación (L-081).**
   - `hasForeignLetter` va en `src/inputFilter.ts`, que ya está en Stryker.
   - **Recomiendo no** agregar `src/notice.ts`: solo tiene el texto, el temporizador y dos cambios de pantalla, y se prueba con E2E (Stryker corre solo Vitest).
   - Va en el plan §2.4.

## Decisiones o lecciones propuestas
- **Decisión (al aprobar el plan):** "Plan de VS-004 aprobado (9 pasos, 3 lotes). La regla del aviso es `hasForeignLetter`, que reutiliza la condición del filtro. El borrado va en `applyInput` con `notice: true`. El aviso es una región `role="status"` siempre presente y vacía, que se muestra cambiando su nodo de texto sin pasar por vacío. El tiempo se prueba con `page.clock`. `src/notice.ts` queda fuera de la mutación."
  - *Por qué:* fija la técnica que siguen el coder y el tester.
- **Glosario (`project-context` §2):** "Aviso (para el niño)" → `notice` (ya lo propuso el architect) y "Letra de otro idioma" → `foreignLetter` (`hasForeignLetter`).
  - *Por qué:* el código y las pruebas ya usan `foreign` (`foreign-letters.spec.ts`, `FOREIGN_DIGIT`). Mejor fijarlo que inventar otro nombre.
- **Hallazgo para el Manager (no es lección todavía):** `screen.spec.ts:76-78` (TC-001) y `typing.spec.ts:202-206` (TC-027) copian la comprobación "sin regiones de anuncio" que ya existe en `expectNoNotice`. El architect no las listó, porque buscó por nombre de la ayuda y no por el selector.
  - El plan las pasa a la función compartida (L-042).
  - Si se repite en otra slice, conviene una lección: "al cambiar una ayuda compartida, buscar también su **selector** copiado, no solo su nombre".
- **Posible lección → VEGU, si el reloj simulado da buen resultado en el lote 2:** "Un comportamiento con tiempo (un aviso que se va solo) se prueba con el reloj simulado de Playwright (`page.clock`), nunca con esperas reales. Con el reloj pausado tampoco corre `requestAnimationFrame`."

STATUS: DONE

# Respuestas del usuario
**Fecha:** 2026-11-30. El usuario aprobó el plan con las 4 recomendaciones y **sí** incluye la prueba del cambio de modo con el aviso a la vista (pregunta 3).

| Pregunta | Respuesta | Queda en el plan |
|---|---|---|
| 1 — "a" + signo de tecla | Recomendación: aviso | §5.2, tabla de TC-085: `a\u{20E3}` → `true`, como regla (una letra del español con una marca ajena es de otro idioma, C-011), sin la nota de "pregunta" |
| 2 — DT-011 | Recomendación: (a) entra, (b) no | P-1: atiende la parte (a). La (b) (invisible delante de una tecla de número) no entra y pasa al próximo lote de mantenimiento (L-057). El Manager actualiza la fila en `tech-debt.md` |
| 3 — Cambio de modo con el aviso a la vista | **Sí** | P-6: prueba de **control** con el reloj pausado y 0 líneas de app (detalle abajo) |
| 4 — Mutación | Recomendación: `src/notice.ts` fuera | §2.4 dice "Aprobado por el usuario el 2026-11-30" |

## Cambios hechos en `_project/slices/VS-004/plan.md`
- **§1, tabla de lotes (lote 3):** dice que el mensaje cambia de colores si el celular pasa a oscuro.
- **§2.4:** `src/notice.ts` fuera de la mutación, aprobado.
- **P-1:** DT-011 (a) entra y (b) queda fuera, con la regla y la fecha.
- **P-6:**
  - "Casos" y "Qué es" incluyen el borde de `VS-004.md` §6, que entra en esta slice.
  - Prueba nueva:
    - abrir en claro con el reloj pausado;
    - `casa` + "ç";
    - pasar a oscuro y volver a claro **sin recargar** y **sin** adelantar el reloj. El aviso sigue a la vista, con su texto, y sus colores pasan a los de §5.1. Campo, selección, conteos, capa y la caja del aviso quedan iguales, y la página es la misma (`markDocument` / `expectSameDocument`);
    - al final, `runFor(5000)` → el aviso se fue.
  - No se usa `changeMode` tal cual, porque termina con `expectNoNotice`; el tester reutiliza sus piezas sin copiar código (L-042).
  - Es control: el tester demuestra que muerde con un borde de color fijo inyectado (L-045).
- **§4, lote 3:** el trabajo A del tester suma esa prueba.
- **§6, trazabilidad:** fila nueva para el cambio de modo, en P-6.
- **Bordes que esperan:** el plan no tenía una lista propia de bordes, así que no hubo nada que quitar ahí. La lista está en `VS-004.md` §6, que no es mi zona: ese borde **sale** de la tabla (o se marca "entra en P-6") en `VS-004.md`, y lo ajusta el Manager o el architect.
- **No se tocó** la línea `**Aprobación del plan:**`.

STATUS: DONE

# Prueba en seco de autorrevision
**Fecha:** 2026-12-01 · **Plan revisado:** `_project/slices/VS-004/plan.md` (513 líneas, leído desde el disco en la rama `main`, aprobado por D-035) · **Una sola ronda, sin corregir nada:** `plan.md` no se modificó.

**Qué leí además del plan:** `AGENTS.md`, la skill `project-context`, `VS-004.md`, `F-006.md`, `src/main.ts`, las búsquedas en `src/inputFilter.ts`, `tests/e2e/*`, `playwright.config.ts`, `vitest.config.ts`, `stryker.config.json`, `package.json`, `src/styles.css` (tokens), `lessons.md` (L-031, L-042, L-057, L-058, L-062, L-076, L-081), `tech-debt.md` (DT-011, DT-024) y las "Métricas de la slice" de `clasificacion-9c.md` de VS-001 a VS-003.

**Resultado:** 14 ✅ · 2 ❌ (los puntos 7 y 13). Los dos son **errores del plan**, no decisiones del usuario.

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | Pasos = esbozo aprobado | ✅ | `VS-004.md` §8 tiene 9 pasos; el plan tiene P-1 a P-9 con el mismo número, nombre y naturaleza (cada encabezado dice "(esbozo N)"). El cambio de modo va dentro de P-6, como dice el esbozo (§8, "Recortado para caber en 10", D-035). No se agregó, partió ni juntó ningún paso |
| 2 | Campos de cada paso | ✅ | P-1 a P-9 tienen feature y `TC`, capa, archivos, prueba que va primero y "Terminado cuando". P-9 usa "Lista (criterio escrito antes, PI-5)" en vez de "Prueba que va primero": es manual, así que vale. Nota: la línea "Reglas de carpeta" solo está en P-2 y P-4. Los demás pasos no crean archivos nuevos, salvo P-1 (`tests/unit/notice.test.ts`), que sí entra en `vitest.config.ts:7` (`tests/unit/**/*.test.ts`). No hay choque, pero P-1 no lo dice |
| 3 | Rojo con qué falla y por qué | ✅ | P-1: falta `hasForeignLetter` (error de importación, L-062). P-2: la letra no entra pero `casa` se queda. P-3: con todo seleccionado vuelve `casa`. Lo comprobé en `src/main.ts:65-68`: `rest = ""` y `result.text === rest` → devuelve `acceptedText`. P-4: falta `notice`. P-5: el aviso nunca se va. P-6: falta el `min-height` de `notice`. P-7: `pageshow` con `persisted: true`. P-8: la preview del lote 1 no tiene aviso |
| 4 | Todos los `TC` en la trazabilidad | ✅ | F-006 §7 tiene TC-085 a TC-099 (15). Los 15 están en el plan §6, más DT-011 (a) y el cambio de modo |
| 5 | Archivos a modificar existen; nuevos no chocan | ✅ | Existen (Glob): `index.html`, `src/inputFilter.ts`, `src/inputFilter.test.ts`, `src/main.ts`, `src/styles.css`, `tests/e2e/{field-helpers,color-helpers,foreign-letters,round1,colored-text,group-look,max-length,captures,screen,typing,published,didactic-screen}.*`, `tests/unit/{round1,colored-text-pending,colored-text}.test.ts`. No existen: `src/notice.ts`, `tests/unit/notice.test.ts`, `tests/e2e/notice.spec.ts`. Las líneas citadas se movieron un poco: `expectRejected` empieza en `field-helpers.ts:223` (el plan dice `:222`) y `expectNoNotice` va de `:137` a `:145` (`VS-004.md` dice `:143`). No es grave: el nombre de la función alcanza para encontrarlas |
| 6 | Nada fuera de la slice | ✅ | Cada archivo se vincula con un paso: P-1 a P-7 en "Archivos", y las pruebas viejas en §7 con su lote y su paso. Lo que va "de más" tiene su origen: DT-011 (a) por decisión del usuario (L-057), el cambio de modo por D-035 y el token `--size-card-min-height` por F-006 §5.9 |
| 7 | Lotes ≤ ~200, con estimación **y referencia** | ❌ | Hay estimación con su desglose: ~30, ~45 y ~10 (§1 y §4, "Tamaño"). Falta la línea `Estimación: ~N líneas · referencia: <pieza parecida y cuánto midió>` en cada lote: ningún lote nombra una pieza ya construida que sirva de comparación |
| 8 | Librerías verificadas con Context7 | ✅ | No hay dependencias nuevas (§2.2). `page.clock` verificado en `/microsoft/playwright/v1.64.1` el 2026-11-30 (§2.3), que es la versión instalada (`package.json:21`, `"@playwright/test": "1.64.1"`). Las regiones de anuncio, en `/mdn/content` |
| 9 | Piezas del stack sin decidir | ✅ | Ninguna: el stack es D-011 sin cambios. La skill `project-context` ya no tiene marcas `COMPLETAR AL DECIDIR:` |
| 10 | Interfaces completas | ✅ | §5.2: `hasForeignLetter` (parámetros, resultado, "no lanza" y la tabla de TC-085), `InputResult`, `applyInput` (13 casos), `showNotice` y `hideNotice`. §5.1: `notice` y los demás identificadores. Tiempos: 5 000 ms, 4 500 sigue, 5 500 vacío, se reinicia con otra letra, `pageshow` lo quita. §5.3: ayudas de prueba con su firma. Nota menor: `openAppPaused(page)` no dice qué devuelve. Por el contexto es el `App` de `openApp` (`field-helpers.ts:22`) |
| 11 | Texto exacto = diseño | ✅ | El plan §5.1 y F-006 §5.4 dicen lo mismo, letra por letra: `¡Uy! Esa letra es de otro idioma. Escribe tu palabra otra vez 😊`. Nombra U+00A1, el espacio normal U+0020, el punto después de "idioma", U+1F60A sin punto final y sin salto de línea. Conté 63 caracteres (`.length` 64), igual que el plan. Los colores de §5.1 coinciden con `src/styles.css` (`#112211`, `#ffffff`, `#1f6b33` / `#f5f5ee`, `#142017`, `#ffdd55`) |
| 12 | Lecciones de medidas y tiempo; reglas de carpeta buscadas | ✅ | P-5: L-076, L-075 y L-080. P-6: L-010, L-044, L-068, L-047, L-052 y L-060. P-4: L-051 y L-078. Reglas de carpeta: `notice.spec.ts` no choca con `testMatch` de `captures` y `published` (`playwright.config.ts:18-28`, `testIgnore`). El prefijo `count-` y la lista `<dl>` están en P-4. Mutación en §2.4 |
| 13 | Lo que ya se escapó (L-031, L-042, L-057, L-081) | ❌ | **L-031 ✅**: P-2 y P-3 deciden deshacer y rehacer (TC-095, `isHistoryStale`) y la selección (P-3, `applyChange`). **L-057 ✅**: DT-011 (a) entra y (b) queda para el lote de mantenimiento; el Manager actualiza la fila. **L-081 ✅**: §2.4 deja `src/notice.ts` fuera de la mutación y `hasForeignLetter` dentro. **L-042 ❌**: dos ayudas de prueba que el plan manda usar **no son compartidas**, así que el tester tendría que copiarlas (ver el detalle) |
| 14 | Variables solo con nombre, generados por etiqueta, línea de aprobación | ✅ | No hay variables de entorno ni archivos generados con número. La línea `**Aprobación del plan:**` está bajo el título (hoy dice "Aprobado — usuario, 2026-11-30", como corresponde después de aprobarse) |
| 15 | Prueba del tester (por `TC`) | ✅ | TC-085: sí (tabla de §5.2). TC-086: sí, salvo dónde vive `contrast` (punto 13). TC-087 a TC-090: sí. TC-091 y TC-092: sí, con tiempos exactos (4 500 / 1 000; 3 000 + 4 500 + 1 000). TC-093: sí, de la (a) a la (e). TC-094: sí. TC-095: sí. TC-096: sí, con la secuencia de eventos. TC-097: sí. TC-098: sí, salvo dónde vive `KEYBOARD_LIMIT` (punto 13). TC-099: sí, con la lista de P-9. El tester puede escribir todas las pruebas. Lo de las dos ayudas se cuenta en el punto 13 para no contar el mismo rojo dos veces |
| 16 | Prueba del coder (por paso) | ✅ | P-1 a P-7 dicen archivo, función, condición y "Terminado" con su `git diff`. Las explico en 2 frases en las líneas "Qué es, en sencillo". P-8 y P-9 no tienen código del coder. Nota: §5.2 describe `showNotice` ya con su temporizador, pero P-4 dice "todavía no se va solo". Se entiende como "el contrato final; el temporizador llega en P-5", aunque P-4 podría decirlo con todas las letras |

## Detalle de los rojos

**❌ Punto 7: cada lote no tiene su referencia**
- **Qué falta:** la línea `Estimación: ~N líneas · referencia: <pieza parecida ya construida y cuánto midió>` en cada lote.
- **Dónde:** plan §4, viñeta "Tamaño (líneas de app, estimado)", y la columna de líneas de la tabla de §1.
- **Tipo:** error del plan. Hay una atenuante: el plan es del 2026-11-30 y este punto de la lista llegó con la autorrevisión del mismo día (`21d9f2b`).
- **Corrección propuesta (sin aplicar):**
  - Lote 1: `Estimación: ~30 líneas · referencia: el filtro de letras de VS-001 (keepAllowed y filterGrapheme) y la selección de applyChange (VS-001, ronda 1); medir con git diff --stat`.
  - Lote 2: `Estimación: ~45 líneas · referencia: la capa de colores de VS-003 (index.html + CSS + showColoredText)`.
  - Lote 3: `Estimación: ~10 líneas · referencia: el manejador de pageshow de VS-001 (D-017)`.
  - El planner saca el tamaño real de esas piezas con `git log` y `git diff --stat`. **No pude medirlo:** como planner solo puedo ejecutar Context7.
  - Además, las "Métricas de la slice" de VS-001 a VS-003 no registran líneas estimadas ni reales, así que todavía no hay ningún desvío con el que corregir.

**❌ Punto 13 (L-042): dos ayudas de prueba no son compartidas**
- **Qué falta:**
  - **`contrast`:** P-4, TC-086 dice "el contraste … calculado en la prueba como en TC-052". Esa función hoy está **copiada dos veces y sin exportar**: `tests/e2e/group-look.spec.ts:77` y `tests/e2e/colored-text.spec.ts:435`. Si el tester sigue el plan al pie de la letra, `notice.spec.ts` hace la **tercera copia**.
  - **`KEYBOARD_LIMIT = 417`:** P-6 lo usa ("con el teclado abierto … `KEYBOARD_LIMIT = 417`"), pero es una constante **sin exportar** de `tests/e2e/didactic-screen.spec.ts:396`. Pasa lo mismo: otra copia.
- **Dónde:** P-4 ("Cambios a ayudas compartidas" y TC-086), P-6 ("Con el teclado abierto") y §5.3 (lista de ayudas).
- **Tipo:** error del plan. §3, "Convenciones", promete que "ningún archivo los copia" (L-042), pero el plan no dice dónde viven estas dos.
- **Corrección propuesta (sin aplicar):**
  - En el trabajo A del lote 2 (P-4), el tester mueve `contrast` a `tests/e2e/color-helpers.ts`, la exporta y la importa en `notice.spec.ts`. Las dos copias viejas pasan a importarla en el mismo commit: son pruebas, no código de la app, y lo pide L-042.
  - En el lote 3 (P-6), lo mismo con `KEYBOARD_LIMIT` en `field-helpers.ts`, importada desde `didactic-screen.spec.ts` y `notice.spec.ts`.
  - Agregar las dos a §5.3 y a la tabla de §7 como "nueva".
  - Si el Manager prefiere no tocar las copias viejas (PI-3), la alternativa es exportarlas desde donde están y anotar la duplicación vieja como deuda técnica. Esa elección es de alcance de las pruebas y la consultaría con el usuario.

**Fuera de la lista, para el Manager**
- **F-006 desactualizada:** F-006 §3 ("Fuera de alcance") sigue diciendo que el cambio de modo con el aviso a la vista queda fuera, pero desde D-035 entra en P-6 (y `VS-004.md` §6 ya lo dice). No es mi zona: lo corrige el architect o el Manager.

## Sobre la lista
- **Ambiguo, punto 2:** su evidencia nombra 5 campos, pero la sección 3 del planner pide además "Lecciones" y "Reglas de carpeta". No queda claro si la falta de "Reglas de carpeta" en un paso sin archivos nuevos es ❌. **Propuesta:** "Reglas de carpeta: obligatoria si el paso crea un archivo; si no, `ninguna`".
- **Ambiguo, punto 14 en una prueba en seco:** pide la línea `Aprobación del plan: Pendiente`, pero un plan ya aprobado la tiene en "Aprobado". **Propuesta:** "la línea existe y solo la cambió el usuario o el Manager".
- **Imposible de verificar desde mi zona, punto 7:** la "referencia … cuánto midió" exige medir piezas pasadas con `git diff --stat`, y el planner solo puede ejecutar Context7. Además, `clasificacion-9c.md` → "Métricas de la slice" **no registra líneas**, así que el "desvío" que pide la sección 3 no existe todavía. **Propuesta:** que el Manager agregue la columna "Líneas estimadas / reales por lote" a las métricas y le pase al planner, en el paquete, el tamaño de las piezas de referencia.
- **Redundantes, puntos 15 y 13:** cuando a un `TC` le falta una ayuda compartida, el mismo hueco cuenta en los dos puntos. Lo conté solo en el 13. **Propuesta:** que el 15 diga "sin contar lo que ya cubren los puntos 10 y 13".
- **Redundantes, puntos 6 y 5:** casi se superponen, porque los dos recorren la lista de archivos. Se pueden dejar, pero la evidencia del 6 ("tabla archivo → paso") no es algo que el plan deba tener: alcanza con el campo "Archivos" de cada paso.
- **Faltó, citas a líneas de código:** el plan cita muchas líneas (`:222-239`, `:137-145`…) y algunas ya se movieron. **Propuesta:** "cada cita a una línea se comprobó con Grep el día del plan, o se cita por el nombre de la función".
- **Faltó, coherencia entre secciones del plan:** p. ej. §5.2 describe `showNotice` con su temporizador y P-4 dice que todavía no lo tiene. **Propuesta:** "lo que §5 describe en su estado final dice desde qué paso vale".
- **Faltó, coherencia con documentos aprobados de otras zonas:** p. ej. F-006 §3 contra D-035. **Propuesta:** "si el plan incluye algo que una feature deja fuera de alcance, el reporte lo señala para el Manager".

STATUS: DONE

# Correccion tras prueba en seco
**Fecha:** 2026-12-01 · **Autorizado por:** el usuario, 2026-12-01, a través del Manager. Solo (A) y (B). **No se tocó** la línea `**Aprobación del plan:**` ni el texto de ningún paso (P-1 a P-9).

## Lo cambiado en `_project/slices/VS-004/plan.md`
- **(A) §4, "Tamaño":** cada lote tiene su línea `Estimación`, con las medidas que tomó el Manager con `git show --shortstat` (solo `src/` e `index.html`, sin pruebas):
  - lote 1, ~30 → `a6f81c6` (selección en `applyChange`, +28/−2) y `dfb5ba4` (tildes en `filterGrapheme`, +8/−5);
  - lote 2, ~45 → `de855b0` (capa de colores de VS-003, +74/−8; el aviso es más chico porque no pinta letra por letra);
  - lote 3, ~10 → `812bfc8` (`pageshow`, +7).

  Queda anotado que las "Métricas de la slice" de VS-001 a VS-003 todavía no registran líneas, así que no hay desvío con el que corregir.
- **(B) §5.3:** viñeta nueva, "Ayudas que pasan a ser compartidas":
  - `contrast(first, second): number` se exporta desde `tests/e2e/color-helpers.ts` (lote 2, trabajo A, P-4). Las copias de `group-look.spec.ts:77` y `colored-text.spec.ts:435` pasan a importarla;
  - `KEYBOARD_LIMIT = 417` se exporta desde `tests/e2e/field-helpers.ts` (lote 3, trabajo A, P-6). La copia de `didactic-screen.spec.ts:396` pasa a importarla;
  - al final, `npx knip` (L-058).
- **(B) §7:** 4 filas nuevas, marcadas "nueva": `color-helpers.ts`; `group-look.spec.ts:77` y `colored-text.spec.ts:435`; `field-helpers.ts`; `didactic-screen.spec.ts:396`.
- **Hallazgo de la ronda 1, corregido dentro de (B):** las dos copias de `contrast` **no son idénticas**.
  - Cada una trae su función privada `luminance`, y el corte de la curva sRGB es distinto: `0.04045` (`group-look.spec.ts:72`) contra `0.03928` (`colored-text.spec.ts:430`).
  - Sin decirlo, el tester no sabría cuál conservar. §5.3 y la fila de §7 dicen ahora: se mueve `luminance` sin exportarla y queda `0.04045`.
  - Con canales enteros de 0 a 255 los dos cortes dan lo mismo: ningún `n / 255` cae entre ellos (10/255 ≈ 0,0392; 11/255 ≈ 0,0431). Ninguna prueba cambia de resultado.

## Autorrevisión
**Rondas:** 2 · **Ronda 1:** 1 ❌ (punto 15: el tester tendría que preguntar qué versión de `contrast` conservar) → corregido en §5.3 y en §7 · **Ronda 2:** 0 ❌

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | Pasos = esbozo aprobado | ✅ | P-1 a P-9 sin cambios. Los cambios están solo en §4, §5.3 y §7 |
| 2 | Campos de cada paso | ✅ | No cambió ningún paso. Siguen con feature y `TC`, capa, archivos, prueba que va primero y "Terminado cuando" (prueba en seco, punto 2) |
| 3 | Rojo con qué falla y por qué | ✅ | Sin cambios. Mover `contrast` y `KEYBOARD_LIMIT` no es un rojo: es un cambio de las pruebas con el mismo resultado, que el tester comprueba con la suite en verde antes de escribir las pruebas nuevas |
| 4 | Todos los `TC` en la trazabilidad | ✅ | La tabla de §6 sigue con TC-085 a TC-099. Las ayudas se vinculan con TC-086 (P-4) y TC-098 (P-6) |
| 5 | Archivos existen o no chocan | ✅ | Existen (Glob y Read): `tests/e2e/color-helpers.ts`, `field-helpers.ts`, `group-look.spec.ts` (`contrast` en `:77`, `luminance` en `:67`), `colored-text.spec.ts` (`:435` y `:425`) y `didactic-screen.spec.ts` (`KEYBOARD_LIMIT` en `:396`). No se crea ningún archivo nuevo |
| 6 | Nada fuera de la slice | ✅ | Las 4 filas nuevas de §7 dicen su paso (P-4, P-6). Las aprobó el usuario el 2026-12-01 (L-042) |
| 7 | Lotes ≤ ~200, con estimación y referencia | ✅ | Plan §4, líneas `Estimación:` de los lotes 1 (~30), 2 (~45) y 3 (~10), cada una con su commit y medida. Está la nota de que todavía no hay desvío registrado. Las ayudas son pruebas: no cuentan en las ~200 |
| 8 | Librerías verificadas | ✅ | Sin dependencias nuevas. `page.clock` en `/microsoft/playwright/v1.64.1`, 2026-11-30 (sin cambios) |
| 9 | Stack sin decidir | ✅ | Ninguna pieza nueva |
| 10 | Interfaces completas | ✅ | §5.3 da la firma de `contrast` (`(first: string, second: string): number`, colores `"rgb(r, g, b)"` opacos) y el valor de `KEYBOARD_LIMIT` (417, viewport 390 × 427) |
| 11 | Texto exacto = diseño | ✅ | Sin cambios: §5.1 = F-006 §5.4, letra por letra |
| 12 | Lecciones y reglas de carpeta | ✅ | §5.3 cita L-042 y L-058 (`npx knip`). Mover la constante y la función no choca con `playwright.config.ts` ni con `vitest.config.ts`: los archivos de ayudas no son `*.spec.ts` ni `*.test.ts` |
| 13 | L-031, L-042, L-057, L-081 | ✅ | **L-042**: `contrast` y `KEYBOARD_LIMIT` viven en un solo lugar (§5.3) y las 3 copias viejas los importan. L-031, L-057 y L-081 sin cambios (prueba en seco, punto 13) |
| 14 | Variables, generados, aprobación | ✅ | No hay variables ni generados. La línea `**Aprobación del plan:**` no se tocó (`plan.md:2`) |
| 15 | Prueba del tester | ✅ | Ronda 1 ❌: con dos copias distintas, el tester tendría que preguntar cuál conservar. Ronda 2 ✅: §5.3 dice cuál (`0.04045`), que `luminance` va con ella sin exportarse y que ninguna prueba cambia de resultado. Los demás `TC`, igual que en la prueba en seco |
| 16 | Prueba del coder | ✅ | Ningún paso del coder cambió. Las ayudas son trabajo A del tester (§5.3 lo dice por lote y paso) |

**Observaciones (no son rojos; no las corregí porque tocan pasos o viñetas fuera de lo autorizado):**
- P-4, TC-086, dice "calculado en la prueba como en TC-052". Ahora se lee como "con la misma `contrast`", lo que coincide con §5.3.
- P-6 ("Terminado cuando") y la viñeta "Deben seguir en verde sin cambios" de §7 nombran `didactic-screen.spec.ts:297-460` "sin cambios". Desde ahora ese archivo cambia una línea: `:396` pasa a importar `KEYBOARD_LIMIT`. La fila nueva de §7 aclara que **sus pruebas** no cambian.
- Cuando el tester mueva `KEYBOARD_LIMIT`, conviene que lleve con ella su comentario (`didactic-screen.spec.ts:392-395`).

STATUS: DONE
