# Lote 1 - trabajo A
**Fecha:** 2026-12-02 · **Slice:** VS-005 · **Paso:** P-1 (riesgo Normal)

## Resumen
Escribí las pruebas del lote 1: las ayudas `CLEAR_BUTTON_TEXT` y `screenText` y el cambio de `expectScreenNotice` (ahora con `Borrar` y los controles `[clear-button, text-field]`), las 4 pruebas viejas reescritas, `clear-button.spec.ts` (12 pruebas) y 26 capturas de F-007. Contra la app de hoy: **273 en rojo, 154 en verde (controles viejos) y 27 saltadas** en la E2E `iphone`; **26 de 26 capturas en rojo**. Una referencia temporal escrita solo desde el plan las pone en verde y cada daño las pone en rojo (evidencia: `evidence/tester-lote-1-rojo.md`). No hice commits, no leí `src/` y no hay archivos `*-later`.

**Pedido al Manager antes del commit:** borrar `tests/e2e/zz-reference.ts` (quedó vacío, no puedo borrar archivos) y `tests/e2e/zz-summary-reporter.ts` (reporter compacto temporal). `git rm` de los dos; `npx knip` los marcaría.

## Cobertura
| Caso | Prueba (archivo) | Tipo | Restricción | Resultado (y razón del rojo en el trabajo A) |
|---|---|---|---|---|
| TC-100 | `clear-button.spec.ts`: "con casa, en modo claro / oscuro: un solo botón Borrar…" (2) | E2E | C-013 | Rojo: `toHaveCount(1)` de `getByRole("button", { name: "Borrar", exact: true })` = 0 |
| TC-100 | `clear-button.spec.ts`: "árbol accesible de la fila del título" (2) | E2E | C-013 | Rojo: `toMatchAriaSnapshot`, no existe `title-row` |
| TC-100 | `clear-button.spec.ts`: "a 390 / 360 / 359 / 320 px la letra del botón…" (4) | E2E | — | Rojo: `the button of the page` `toHaveCount(1)` = 0 |
| TC-100 (estado 5) | `clear-button.spec.ts`: "presionado, en modo claro / oscuro" (2) | E2E | — | Rojo: `toBeVisible` de `clear-button` |
| TC-100 (estado 7) | `clear-button.spec.ts`: "con foco, en modo claro / oscuro" (2) | E2E | — | Rojo: `after the first Tab`, el foco cae en `text-field` y no en `clear-button` |
| TC-001 | `screen.spec.ts` (reescrita) | E2E | C-010, C-012 | Rojo: texto visible exacto sin `Borrar` |
| TC-060 | `didactic-screen.spec.ts` (reescrita) | E2E | C-009, C-013 | Rojo: texto visible exacto sin `Borrar` |
| TC-061 (espacios) | `didactic-screen.spec.ts` ×2 (390 y 320, reescrita) | E2E | — | Rojo: `the title row` `toHaveCount(1)` = 0 |
| TC-093 (c) | `notice.spec.ts` (se quita `:766`) | E2E | — | Sigue en rojo por `expectCleared` (controles de `expectScreenNotice`); el borde de "un solo control" ahora vive en la ayuda compartida |
| Todas las que pasan por `expectScreenNotice` | 257 en 10 archivos | E2E | — | Rojo: `visible text: <qué>`, falta `Borrar` en el texto (es el rojo buscado, R-9) |
| Estados 1, 2, 3, 4 (antes de tocar), 5, 7 y 8 | `captures.spec.ts`: 26 capturas `f007-estado-<n>-<slug>-<ancho>x<alto>-<modo>.png` | Capturas | — | 26 en rojo: 20 `toBeVisible` de `clear-button`, 4 texto visible del aviso sin `Borrar` (estado 4), 2 foco (estado 7) |

**Controles que pasan a propósito:** ninguno entre las pruebas nuevas o reescritas (las 12 + 4 + 26 fallan). Los 154 verdes son pruebas viejas que no pasan por `expectScreenNotice` ni miran el título (medidas de fichas, colores, capa de letras pintadas, red y guardado, `TC-061 aproximación`); el plan §7 las da por intactas.

## Resultados de la ejecución
- Pruebas del coder: no aplica (el coder aún no entrega). Unitarias: no las toqué.
- Pruebas del tester: **0 en verde / 12 en rojo** en `clear-button.spec.ts`; **0 / 4** en las reescritas (TC-001, TC-060, TC-061 ×2); **0 / 26** en las capturas. E2E `iphone` completa: 154 en verde / 273 en rojo / 27 saltadas (454 = 415 + 12 + 27).
- Con la referencia temporal: `clear-button.spec.ts` 12/12, `screen` + `didactic-screen` 53/53, `notice --grep TC-093` 6/6, capturas `f007` 26/26.
- Regresión: la CI (la verifica el Manager).
- Evidencia: `_project/slices/VS-005/evidence/tester-lote-1-rojo.md`.

### Prueba de las pruebas (L-045 / L-086)
Referencia: un script inyectado antes de la página, escrito solo desde el plan §2.3 (la fila, el botón, el SVG y el CSS del punto 2). Ya está retirado (`TEMP-REF` solo queda en el aviso de `zz-reference.ts`). Daños, uno por corrida, cada uno en rojo por su razón:

| Daño | Prueba que lo atrapa | Aserción que falla |
|---|---|---|
| Alto de 44 px | TC-100 (casa) | `height of the button: 44px`, `height of the row`, `bottom of the button: 52px`, `minHeight` |
| Fondo `#2F7B43` | TC-100 (casa) | `style of the button` → `backgroundColor` |
| Sin `:active` | TC-100 presionado | `while the finger is on it` → fondo `rgb(255, 221, 85)` |
| Sin anillo de foco | TC-100 foco | `after the first Tab` → `outlineStyle: auto`, `outlineOffset: 0px` |
| Letra siempre de 20 px | TC-100 a 359 px | `font size of the button` 18 px esperado, 20 recibido |
| Título con margen de abajo | TC-100 (casa) y TC-061 espacios | `centers: button 36, title 32`, `margins of the title`, `title off the middle of the row: -4px` |
| `<svg>` sin `aria-hidden` | TC-100 (casa) | `aria-hidden of the icon` `Received: null` |
| Texto `Borrar todo` | TC-100 (casa) y TC-060 | `getByRole(... name "Borrar", exact)` = 0; texto visible |
| `aria-label` en el botón | TC-100 (casa) | falta el botón con nombre exacto `Borrar` |
| Un `<button>` oculto de más | TC-060 (por `expectScreenNotice`) | `controls of the page: no notice` |

## Fallos
Ninguno de la app (no hay código nuevo todavía). Un error mío corregido en la ronda 1: TC-061 (espacios) agotaba los 30 s en vez de fallar claro; ahora falla rápido en `the title row`.

## Preguntas para el usuario o el Manager
1. **`-webkit-tap-highlight-color: rgba(0, 0, 0, 0)` calculado no se puede leer en WebKit de Playwright** (queda vacío aunque esté puesto; lo comprobé con la referencia). El plan §5.1 lo pide como estilo calculado. En vez de inventar otro valor, TC-100 lee el **CSS servido** (`document.styleSheets`, con un `fetch` a la misma dirección) y busca en la regla `.clear-button` `-webkit-tap-highlight-color` con `transparent`, `rgba(0, 0, 0, 0)`, `#0000` o `#00000000` (el minificador puede reescribirlo). **Recomiendo** dejarlo así; si el coder lo escribe de otra forma válida y falla, se ajusta el patrón, no el plan. Que el gris del iPhone no salga lo confirma la foto (P-9, punto 4).
2. **TC-001 (reescrita):** el plan §3 dice que deja de copiar el texto visible. Yo conservé `readVisibleText` contra `screenText("0/0/0/0")`, con los `0` exactos, porque `expectNoNotice` los cambia por `#` y esa pareja de ceros era lo que vigilaba. Es más estricto que el plan y el coder lo cumple siguiendo el plan. Dime si prefieres quitarlo.
3. **Pruebas antiguas de capturas** (estados de F-004 y F-006) que usan `expectNoNotice` o `expectCleared` quedan en rojo hasta que el coder entregue el botón, por la misma razón que el resto de la E2E. Es esperado, no un hueco.

## Fallo sin explicar
Ninguno.

## Lecciones propuestas
- **WebKit de Playwright no da `-webkit-tap-highlight-color` como estilo calculado** (vacío aunque esté puesto): lo que el diseño fija de esa propiedad se prueba leyendo el CSS servido y se confirma en el iPhone. — Evita una prueba imposible en el contrato (L-049, L-069).
- **Un reporter propio y compacto** (`--reporter=<archivo>`: cuenta, lista las verdes y agrupa la primera línea de cada razón del rojo) sirve cuando casi toda la suite se pone en rojo (273 de 427) y la salida normal se trunca. — En el lote 1 evitó contar a ojo. Hay que pedirle al Manager que borre el archivo, porque el tester no puede.
- **La guarda de Bash del tester bloquea `|` también dentro de `--grep "a|b"`:** una corrida por grupo. — Ahorra un intento fallido.

## Autorrevisión
**Trabajo A — Rondas:** 2 · **Ronda 1:** 3 ❌ → (a) TC-061 espacios agotaba el tiempo en vez de fallar claro: agregué `toHaveCount(1)` de `title-row` antes de medir; (b) `npm run check` fallaba por complejidad de `readButton`: lo partí en funciones chicas; (c) `-webkit-tap-highlight-color` no se podía leer calculado: lectura del CSS servido (pregunta 1) · **Ronda 2:** 0 ❌

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | Cada `TC` del lote tiene prueba con su ID; cada restricción dura citada, la suya | ✅ | TC-100 (12 pruebas + 26 capturas), TC-001, TC-060, TC-061 ×2 (+ TC-093 c por la ayuda). Búsqueda de `TC-100\|TC-001\|TC-060\|TC-061\|TC-093` en los archivos tocados. C-013: texto exacto `Borrar` de TC-100 y TC-060; C-010 y C-012: TC-001; C-009: TC-060 |
| 2 | Solo hay pruebas del lote; lo posterior en `*-later` | ✅ | Archivos: `field-helpers.ts`, `screen.spec.ts`, `didactic-screen.spec.ts`, `notice.spec.ts`, `captures.spec.ts`, `clear-button.spec.ts` (nuevo). Sin `tapClearButton`, `expectEmptied`, estados 4b y 6 ni TC-101 en adelante. No hay `*-later` porque no hay nada que guardar |
| 3 | Cada aserción se apoya en el contrato | ✅ | Tabla de origen: colores, medidas, `outline`, `margin`, fila y ancho de letra = plan §5.1 y F-007 §5.6; ícono = §5.1 "Ícono" y F-007 §5.5; árbol accesible y controles = §5.1 "Nombre accesible" y "Controles"; estado 5 = §5.1 "Colores presionado"; estado 7 = §5.1 "Con foco"; espacios = plan §7 y F-007 §5.2; capturas = plan §4 y F-007 §5.8. Lo único fuera de lo literal: leer el CSS servido por la etiqueta del gris (pregunta 1) |
| 4 | Textos exactos letra por letra; especiales como escapes | ✅ | `Borrar` solo en `CLEAR_BUTTON_TEXT`; `screenText` con `N\u{00FA}meros`; `NOTICE_TEXT` sin tocar. Búsqueda de `u\{00FA\}` en `field-helpers.ts`: línea 34. Búsqueda de invisibles, `¡`, `ú`, `ñ` y emojis en `clear-button.spec.ts` y `field-helpers.ts`: 0 |
| 5 | Pruebas de rechazo con texto exacto y conteo sin cambio | ✅ | No aplica en el lote: ninguna es de rechazo (el botón aún no borra). `expectRejected` no cambia |
| 6 | Bordes con valores límite; reescrituras siguen vigilando su borde | ✅ | Límite de la letra: 359 / 360 px (18 y 20 px, L-047) + 390 y 320. Ancho de pantalla 320 con el botón dentro. TC-001: ceros exactos del texto visible, ruta `/`, `password` = 0 y controles exactos (más fuerte que "1"). TC-060: `a[href]` y `contenteditable` = 0; `[role='button']` = 0 pasó a `getByRole("button")` = 1 con nombre `Borrar`. TC-061: "8 sobre el título" pasó a "8 sobre la fila"; "título → etiqueta 8" pasó a fila → etiqueta 0, fila de 56 y título centrado; etiqueta → campo 8 y lo demás siguen. TC-093 (c): la línea se quitó y `expectCleared` → `expectScreenNotice` comprueba los controles (el mordisco de esa comprobación se vio con un botón oculto de más en TC-060: `controls of the page`; TC-093 (c) pasa por la misma función y con la referencia buena dio 6 de 6) |
| 7 | Rojo por la razón correcta, leyendo la aserción | ✅ | Tabla prueba → razón de arriba y de `evidence/tester-lote-1-rojo.md`; ninguna por importación ni por tipos; `npm run check` en verde antes de correr |
| 8 | Ninguna pasa antes del código | ✅ | 0 de 12 + 0 de 4 + 0 de 26. Los 154 verdes de la E2E completa son viejas que no tocan la pantalla de texto (justificado arriba) |
| 9 | Prueba de las pruebas (pantalla con valores exactos) | ✅ | Referencia buena: 12/12, 53/53, 6/6, 26/26 en verde. 10 daños, cada uno en rojo por su razón (tabla de arriba) |
| 10 | Medidas: letra fija, tolerancia calculada, frases reales; toda transición se comprueba | ✅ | El ancho del botón no se fija (≥ 56); altos y bordes con ±0,5 y valores del plan; el título centrado se mide con las cajas de la misma lectura. Transiciones: reposo → presionado → reposo (`expect.poll` con `mouse.down/up`), página recién abierta → Tab → botón → Tab → campo. Frases reales en cortes: no aplica en el lote (llegan en TC-112) |
| 11 | Cada variante tiene su corrida | ✅ | Claro y oscuro: TC-100 (casa), árbol accesible, presionado y foco (8 corridas); 4 anchos (390, 360, 359, 320); capturas en los dos modos |
| 12 | Archivo de capturas con todos los estados del diseño del lote | ✅ | `captures.spec.ts`, `--grep f007`: estados 1, 2 y 4 (antes de tocar) a 390 × 844 y 320 × 568; 3 a 390 × 427 (vacío, casa, frase de 50); 5 y 7 a 390 × 844; 8 a 320 × 568 y 360 × 780; todos en claro y oscuro = 26. Los estados 4b y 6 son del lote 2 (plan §4). Las 26 pasan con la referencia y se miró `f007-estado-1-con-texto-390x844-claro.png` |
| 13 | `npm run check` en verde | ✅ | Última corrida: `tsc --noEmit` y `eslint .` sin errores, con los dos archivos `zz-*` en disco |
| 14 | Prueba del coder: lo pone en verde solo con el plan | ✅ | La referencia, escrita solo desde el plan §2.3, puso en verde las 12 + las 4 reescritas + 26 capturas. Un solo punto que el plan dice distinto de lo que se puede leer: el gris del iPhone (pregunta 1); el coder lo cumple igual siguiendo el plan |
| 15 | Prueba del saboteador por `TC` | ✅ | TC-100: botón de 44 px, color distinto, texto `Borrar todo`, `aria-label`, ícono sin `aria-hidden`, sin `:active`, sin anillo, letra fija de 20 px (todos en rojo, tabla de arriba). TC-001/TC-060: app sin botón o con un segundo botón: texto visible y `controls of the page`. TC-061: título con margen o fila de otra altura: `title off the middle of the row`, `height of the title row`. TC-093 (c): un control de más lo atrapa `expectCleared` |

STATUS: DONE
