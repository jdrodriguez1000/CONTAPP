# Reporte del planner — VS-005
**Fecha:** 2026-12-02

## Resumen
- Plan en `_project/slices/VS-005/plan.md`: los **9 pasos del esbozo aprobado** (mismo número, nombre y orden; ninguno agregado, partido ni juntado), en **3 lotes**:
  - **Lote 1 (P-1):** el botón `Borrar` con su borrador en la fila del título, todavía sin acción. ~60 líneas. Riesgo Normal.
  - **Lote 2 (P-2 a P-4):** borrar todo, cursor de vuelta al campo, convivencia con el aviso. ~20 líneas. Riesgo Alto (2).
  - **Lote 3 (P-5 a P-9):** letra a medio componer, deshacer, 320 px, prueba publicada e iPhone. ~5 líneas. Riesgo Alto (2), por una línea de `src/main.ts` en P-6.
- Total ~85 líneas de app, sin dependencias nuevas y sin archivos nuevos en `src/`.
- **Técnica de P-5 (teclado abierto)**, según la documentación de MDN: en `mousedown` del botón, `preventDefault()` (el campo no pierde el foco), y en `click`, borrar y luego `textField.focus()`. Que el iPhone abra o mantenga el teclado lo confirma la comprobación temprana del lote 2.

## Librerías verificadas
| Librería | Versión | Fuente (ID de Context7) | Para qué |
|---|---|---|---|
| (ninguna nueva) | — | — | — |
| MDN (documentación, no librería) | vigente al 2026-12-02 | `/mdn/content` (`htmlelement/focus`, `how_to_build_custom_form_controls`, `_colon_active`) | `mousedown` + `preventDefault` y `focus()` en `click`, para no perder el foco; qué es `:active` |
| Playwright (ya instalada) | 1.64.1 | `/microsoft/playwright/v1.64.1` (`class-locator.md`, `class-touchscreen.md`) | `locator.tap()` (necesita `hasTouch`, que ya trae `iPhone 13`), `click()`, `page.mouse.down()` para el estado presionado |

## Piezas del stack por decidir
- Ninguna. No hace falta ninguna dependencia: el botón y el ícono son HTML, CSS y TypeScript propios, y el ícono va escrito en la página.

## Lo que debe hacer el usuario
- Antes de empezar: aprobar el plan y responder las preguntas de abajo.
- **Al cerrar el lote 2** (comprobación temprana, ~5 min, `plan.md` §2.5), en su iPhone:
  - ¿el teclado sigue abierto después de tocar `Borrar`?
  - ¿se abre si estaba cerrado?
  - ¿el botón se oscurece mientras el dedo está encima?
- **P-9:** la lista de 8 puntos con fotos, en claro y en oscuro (~20 min).
- Al final: aceptar la preview y el mensaje de fusión.

## Preguntas para el usuario
1. **Deshacer después de borrar.** Para que lo borrado no vuelva (su respuesta P-1), la app marca el historial del navegador como viejo, igual que hoy después de un aviso o de un filtrado (DT-003). Consecuencia: después del primer `Borrar`, el deshacer del iPhone (sacudir o el atajo) queda apagado hasta recargar la página. Como el botón se usará seguido, en la práctica el deshacer casi siempre estará apagado. **Mi recomendación: aceptarlo.** Es lo que ya decidió con P-1 y con DT-003 fuera de la slice, y DT-003 sigue como deuda con su disparador ("que se eche de menos el deshacer"). Contra: si en clase usan el deshacer, lo perderían antes que hoy.
2. **Lotes.** El lote 1 tiene un solo paso (P-1). Lo dejé así porque ese lote pone en rojo casi toda la E2E (cambia "el campo es el único control" y el texto de la pantalla) y conviene cerrarlo solo. El lote 3 junta P-5 a P-9: tres de esos pasos no tienen código y uno es solo pruebas publicadas. **Mi recomendación: así.** Alternativa: partir el lote 3 en dos (P-5 a P-7 y P-8 y P-9), con una sesión más.

## Decisiones o lecciones propuestas
- **Decisión (al aprobar):** "Plan de VS-005 aprobado (9 pasos, 3 lotes):
  - `TitleRow` + `ClearButton` en `index.html`, con el ícono en SVG en línea y 4 tokens;
  - `clearAll()` en `src/main.ts` vacía el campo, el texto aceptado y la selección, y marca el historial como viejo;
  - el foco se mantiene con `mousedown` + `preventDefault` y `focus()` en `click` (MDN);
  - el aviso no se toca;
  - sin dependencias; `main.ts` sigue fuera de la mutación;
  - si la técnica tapa el estado presionado, manda P-5."
- **Glosario (Manager):** se usan los nombres propuestos por el architect y el designer: `clearButton` / `ClearButton`, `clearAll`, `TitleRow` (`title-row` en el código y como `data-testid`).
- **Lección candidata:** "Antes de reescribir pruebas por un control nuevo, buscar también las que miden **espacios y posiciones** del elemento que cambia de lugar, no solo las que cuentan controles."
  - **Por qué:** `VS-005.md` §7 no traía `didactic-screen.spec.ts:298-325` (TC-061, "8 sobre el título, 8 hasta la etiqueta"), que se rompe porque el título pasa a estar centrado en una fila de 56 px. Lo encontré al buscar `app-title` en `tests/`.
- **Hallazgos para el Manager sobre `VS-005.md` §7** (ya están resueltos en el plan, §7):
  - `notice.spec.ts:766` se **quita**, no pasa a 2, porque la ayuda compartida ya lo comprueba (L-042);
  - `screen.spec.ts:117-124` (TC-026) y `notice.spec.ts:1235-1255` **no** cambian.

## Autorrevisión
**Rondas:** 2 · **Ronda 1:** 6 ❌ → corregí:
- TC-107 se armaba borrando con `Backspace`; ahora se mide desde la página recién abierta (punto 15);
- TC-102 importaba `EIGHT_LINES` de otro archivo `spec`; ahora el texto va escrito en el archivo nuevo (punto 16);
- en TC-112 "letra más ancha", 12 px de `letter-spacing` dejaban poco margen según la letra; ahora son 20 px (punto 15);
- TC-110 (b) decía "`runFor` hasta T + 5 000" sin decir cuánto; ahora dice `runFor(5000)` y por qué (punto 10);
- a P-8 le faltaba "Reglas de carpeta" y a P-9 "Prueba que va primero" y "Reglas de carpeta" (punto 2);
- el lote 2 decía "8 casos" y son 9 (punto 7).

**Ronda 2:** 0 ❌ (un detalle de redacción corregido: en TC-104 faltaba decir que las 100 "a" se pegan).

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | Pasos = esbozo aprobado | ✅ | `VS-005.md` §8 y `plan.md` §3 lado a lado. P-1 "El botón en la pantalla" · P-2 "Tocar el botón borra todo" · P-3 "Listo para la siguiente palabra" · P-4 "Borrar con el aviso a la vista" · P-5 "Borrar mientras se compone una letra" · P-6 "Deshacer, recargar y volver atrás después de borrar" · P-7 "El botón con el teclado abierto y a 320 px" · P-8 "Prueba de punta a punta en la versión publicada" · P-9 "Comprobación en el iPhone del usuario". Misma naturaleza y casos; TC-107 se reparte entre P-2 y P-3 por L-090, sin paso nuevo |
| 2 | Cada paso con todos sus campos | ✅ | P-1 a P-9 tienen Feature/Casos, Capa, Archivos (P-4 y P-5: "ninguno", 0 líneas), Prueba que va primero, Lecciones, Reglas de carpeta y Terminado cuando (P-8 y P-9 completados en la ronda 1) |
| 3 | La prueba que va primero dice qué falla y por qué | ✅ | P-1: no existe `clear-button` ni `title-row`. P-2: tocar no hace nada. P-3: sin `focus()` el campo no recupera el foco y `keyboard.type` no escribe en él. P-4 y P-5: sin rojo de verdad, con controles y el daño que debe morder. P-6: deshacer en historial vivo trae "casa". P-7: sin `flex-wrap` el botón se sale con un título ancho. P-8: la preview del lote 1 no borra. P-9: la comprobación temprana |
| 4 | Todos los TC en la trazabilidad | ✅ | F-007 §7: TC-100 a TC-114 (15). Están todos en `plan.md` §6, cada uno con su paso |
| 5 | Archivos a modificar existen; los nuevos no chocan | ✅ | Glob: existen `index.html`, `src/main.ts`, `src/styles.css`, `tests/e2e/field-helpers.ts`, `screen.spec.ts`, `didactic-screen.spec.ts`, `notice.spec.ts`, `captures.spec.ts` y `published.spec.ts`. Glob `_project/slices/VS-005/**` y `tests/e2e/*`: no existe `clear-button.spec.ts` ni `evidence/` de VS-005 |
| 6 | Nada fuera de la slice | ✅ | `index.html` y `styles.css` → P-1 y P-7 (TC-100, TC-112) · `main.ts` → P-2, P-3 y P-6 (TC-101 a TC-107, TC-110) · `field-helpers.ts` → TC-100 y ayudas de F-007 · `clear-button.spec.ts` → TC-100 a TC-113 · pruebas viejas → `VS-005.md` §7 · `published.spec.ts` → P-8. Estados de diseño 5, 6 y 7 → F-007 §5.8. DT-003 no se toca |
| 7 | Cada lote ≤ ~200 líneas, con su estimación y referencia | ✅ | Lote 1 ~60 (referencia: VS-004 lote 2, ~45 → +55). Lote 2 ~20 (referencia: `pageshow` de VS-001 P-6, +7; VS-004 lote 1, ~30 → +33). Lote 3 ~5 (referencia: VS-004 lote 3, ~10 → +8). Corregidas con el desvío de VS-004 (+13 %) |
| 8 | Versiones verificadas con Context7 | ✅ | Sin librerías nuevas. Lo usado se verificó el 2026-12-02: `/mdn/content` (foco y `:active`) y `/microsoft/playwright/v1.64.1` (`tap`, `click`, `mouse.down`). Lo no verificado está marcado así: `:active` del iPhone sin `touchstart` y `focus()` que abre el teclado |
| 9 | Ninguna pieza del stack elegida en silencio | ✅ | "Piezas del stack por decidir: Ninguna". `touch-action` y `touchstart` quedan como salidas que elige el usuario con la foto (P-9) |
| 10 | Interfaces completas | ✅ | `plan.md` §5.1: `data-testid` `title-row`, `app-title`, `clear-button`, `text-field`, `notice`; papel y nombre `button "Borrar"`; ícono; cajas; estilos; colores en reposo, presionado y con foco; controles = 2; texto visible con y sin aviso; tiempos (aviso a 4 999 / 5 000 ms). §5.2: `clearAll` en orden, con lo que hace y lo que no hace. §5.3: firmas de `CLEAR_BUTTON_TEXT`, `screenText`, `tapClearButton` y `expectEmptied` |
| 11 | Textos exactos = diseño aprobado | ✅ | `Borrar` (F-007 §5.4, `design-system.md` §8): "`B` mayúscula y `orrar`, sin tilde, sin punto". El aviso es el de VS-004 §5.1 con `¡` U+00A1 y `😊` U+1F60A. Texto visible: `Contapp Borrar Escribe una palabra o frase …`, en el orden de la página |
| 12 | Lecciones de tiempo y posición citadas; reglas de carpeta buscadas | ✅ | Tiempo: L-076, L-092, L-093, L-094 (P-4, P-6). Posición: L-010, L-044, L-047, L-068, L-071 (P-1, P-7). Reglas buscadas con Grep: `looks` (`[data-testid^="count-"]`), `NOTICES`, Tab de `notice.spec.ts:761`, proyectos de `playwright.config.ts`, `KEYBOARD_LIMIT` compartido |
| 13 | Lo que ya se escapó antes | ✅ | **L-031:** deshacer decidido (marca de historial, P-6) y selección (`selected` a `{0, 0}`). **L-042:** `CLEAR_BUTTON_TEXT` y `screenText` en una sola función; TC-001, TC-060 y `:766` dejan de copiar. **L-057:** ninguna deuda se atiende en conjunto (DT-003, fuera). **L-081:** ningún archivo nuevo en `src/`; `main.ts` sigue fuera de la mutación (§2.4). **L-090:** el "Terminado cuando" de cada paso es su propio verde; la E2E completa va solo al cierre del lote (§3 y §4) |
| 14 | Variables solo con nombre; generados por etiqueta; línea de aprobación | ✅ | Solo `E2E_BASE_URL` (ya existe), sin valor. Sin archivos generados. La segunda línea de `plan.md` es `**Aprobación del plan:** Pendiente` |
| 15 | Prueba del tester por TC | ✅ | Sí para los 15: TC-100 (estilos y árbol de §5.1) · TC-101, TC-102, TC-103, TC-106 (`expectEmptied` y textos con su código) · TC-104 y TC-105 (`page.keyboard.type`, sin tocar el campo) · TC-107 (cajas antes y después) · TC-108 (`compose` paso a paso) · TC-109 (reloj, `MutationObserver`, 4 999 / 5 000 ms) · TC-110 (`HISTORY_WAYS`, historial vivo) · TC-111 · TC-112 (aproximación, anchos, `letter-spacing: 20px`, `elementFromPoint`) · TC-113 · TC-114 (lista manual de 8 puntos) |
| 16 | Prueba del coder por paso | ✅ | Sí. Cada paso dice el archivo y las líneas exactas (§2.3 y §5.2) y tiene "Qué es, en sencillo" en dos frases. P-4 y P-5 dicen que no llevan código. P-3 dice qué hacer si el estado presionado se rompe |

STATUS: DONE
