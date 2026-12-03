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

---

# Lote 2 - trabajo A
**Fecha:** 2026-12-03 · **Slice:** VS-005 · **Pasos:** P-2, P-3, P-4 (riesgo Alto (2)) · **Base:** ac4cba4

## Resumen
Escribí las ayudas `tapClearButton` y `expectEmptied`, 22 pruebas nuevas en `clear-button.spec.ts` y 8 capturas (estados 4b y 6). Contra la app de hoy: **21 en rojo y 1 control en verde**; las 8 capturas en rojo. Con una referencia inyectada escrita solo desde el plan: 34 de 34 en `clear-button.spec.ts` y 34 de 34 capturas `f007`. Corregí una prueba mía del lote 1 (presionado), que habría impedido al coder dejar P-2 en verde. No hice commits, no leí `src/`, no hay archivos `*-later` ni temporales.

## Archivos tocados
- `tests/e2e/field-helpers.ts`: `tapClearButton` y `expectEmptied` (plan §5.3; no comprueba el foco). Las dos se exportan y se importan desde otro archivo.
- `tests/e2e/clear-button.spec.ts`: 22 pruebas nuevas y el cambio de la prueba de presionado (abajo).
- `tests/e2e/captures.spec.ts`: estados 4b y 6, a 390 × 844 y 320 × 568, claro y oscuro; los del lote 1 siguen.
- Este reporte.

## Cobertura
| Caso | Prueba (`clear-button.spec.ts`) | Paso | Restricción | Resultado hoy y razón exacta del rojo |
|---|---|---|---|---|
| TC-101 | con "casa" pintada, tocar Borrar | P-2 | C-012, C-017, C-018 | Rojo: `everything emptied after tapping Borrar`: sigue `casa`, `CVCV`, `2/2/0/0` |
| TC-102 (5) | "a" · mezcla con emojis, tab y salto · solo espacios · 100 "a" · 8 líneas desplazado | P-2 | C-008, C-012, C-017, A-001 | Rojo (5): `everything emptied`: el texto se queda (`a` `1/0/0/0`; mezcla `4/4/4/5`; los espacios; 100 `a`; 8 líneas `12/14/3/5`) |
| TC-103 | "a1" + emoji con tono, "٣" no entra, tocar | P-2 | C-012, C-015, C-018 | Rojo: `everything emptied after tapping Borrar after a silent rejection`: sigue `a1👍🏽`, `1/0/1/1` (el rechazo previo ya pasó) |
| TC-106 | dos toques seguidos | P-2 | C-012 | Rojo: `everything emptied after tapping Borrar twice`: sigue `casa` |
| TC-107 control | app recién abierta: tocar no cambia nada; el botón igual vacío y con "casa" | P-2 | C-012 | **Verde (control)**: con el campo vacío un botón sin acción cumple. Muerde: ver daños |
| TC-107 | con "casa", tocar deja la pantalla como recién abierta | P-2 | C-012 | Rojo: `everything emptied after tapping Borrar with "casa"` |
| TC-113 | red y guardado, "casa" → Borrar → "sol" | P-2 | C-009, C-010 | Rojo: `no word is proposed after touching Borrar`: `""` esperado, `casa` recibido |
| TC-105 (a) | campo activo: no pierde el foco, cursor 0, "sol" entra | P-3 | C-012 | Rojo: `the field after touching Borrar with the field active`: `focused: false`, selección `[4,4]` |
| TC-105 (b) | campo sin foco | P-3 | C-012 | Rojo: `... with the field not active`: `focused: false`, `[4,4]` |
| TC-104 escribir | "sol" sin tocar el campo | P-3 | C-017 | Rojo: `field text`: `sol` esperado, `casa` recibido |
| TC-104 pegar | 100 "a" → Borrar → pegar 101 "b" | P-3 | A-001, D-007 | Rojo: `field text`: 100 `b` esperadas, siguen 100 `a` |
| TC-104 "ç" | letra de otro idioma después de borrar | P-3 | C-011, C-018 | Rojo: `everything emptied after tapping Borrar`: sigue `casa` |
| TC-104 borde (nuevo) | "٣" después de borrar no entra y lo borrado no vuelve | P-3 | C-015 | Rojo: `everything emptied after tapping Borrar`: sigue `casa` |
| TC-107 foco | página recién abierta, sin foco | P-3 | — | Rojo: `focused: false` (selección `[0,0]`) |
| TC-105 estado 6 (2) | claro y oscuro: el botón sin foco y en su color | P-3 | — | Rojo (2): `everything emptied after tapping Borrar`. Sus dos aserciones propias son control: ver daños |
| TC-109 | aviso a la vista, tocar a los 2 s; 4 999 / 5 000 ms | P-4 | C-018, A-002 | Rojo hoy solo porque falta P-2: sigue `sol`. **Control de P-4** |
| TC-109 control | sin aviso, tocar y 6 s | P-4 | C-018 | Igual: sigue `casa`. **Control de P-4** |
| Estado 4b (4 capturas) | `captures.spec.ts` | P-4 | — | Rojo (4): `toHaveValue("")`, recibido `sol` |
| Estado 6 (4 capturas) | `captures.spec.ts` | P-3 | — | Rojo (4): `toHaveValue("")`, recibido `casa` |

### Rojo por etapas (con la referencia)
- **Solo P-2** (vaciar con el `click`, sin `focus` ni `mousedown`): todo lo de P-2, los dos TC-109 y estado 6 en verde. En rojo exactamente lo de P-3: TC-105 (a) y (b), TC-104 ×4 y TC-107 foco, todos por `focused: false` o porque `page.keyboard` no escribe en el campo. Es lo que dice el plan en "Rojo de verdad".
- En esa corrida también fallaban las 2 de presionado (mi prueba vieja, ya corregida).
- **P-2 + P-3** (`preventDefault` + `focus`): **34 de 34 en verde**.
- `tap()` sí llega como `click` en WebKit de Playwright: `tapClearButton` queda con `tap()` (R-7 resuelto).

## Prueba de presionado de P-1 con el `mousedown` + `preventDefault` (plan P-3, "Terminado cuando")
- **Verificado hoy con la referencia:** con `preventDefault`, las 2 pruebas de presionado pasan (corrida 34/34); sin esa línea, también (`--grep "presionado"`, 4/4, que incluye estado 6). **El `preventDefault` no apaga `:active` en WebKit de Playwright: no hace falta `test.fail`.**
- **Cómo se verifica con el código del coder:** `npx playwright test tests/e2e/clear-button.spec.ts --project=iphone --grep "presionado"` después de P-3. Si saliera en rojo, repito la referencia quitando solo el `preventDefault` para saber si es por la técnica; en ese caso manda P-5 (L-080).
- El iPhone real sigue sin confirmar: P-9 punto 4.

### Prueba vieja reescrita (error mío del lote 1)
| | Antes | Después |
|---|---|---|
| TC-100 presionado | `mouse.down` → colores; `mouse.up` → reposo y `expectState(app, "casa", "2/2/0/0")` | `mouse.down` → colores y `expectState(app, "casa", "2/2/0/0")` **con el dedo encima**; `mouse.up` → reposo y `expectNoNotice(app)` |

Soltar sobre el botón es un `click`: desde P-2 vacía el campo, así que la aserción final contradecía TC-101. Borde que vigilaba ("el campo no cambia, sin aviso, 2 controles"): se vigila ahora mientras el dedo está encima (atrapa además a quien borre al bajar el dedo, F-007 §5.7) y, después de soltar, `expectNoNotice` conserva aviso, controles y texto. Lo que pasa al soltar lo cubre TC-101.

## P-4: daños con la referencia (`--grep "TC-109"`)
Referencia buena: los dos en verde. Un daño por corrida:

| Daño inyectado | TC-109 | TC-109 control |
|---|---|---|
| **Muestra** el aviso al tocar (mete una "ç" por el camino de la app) | **Rojo**: `changes of the notice by the touch` Expected 0, Received 1 | **Rojo**: `live regions of the page: no notice`, `text` `""` esperado, recibido `¡Uy! Esa letra es de otro idioma. Escribe tu palabra otra vez 😊` |
| **Reinicia** solo el temporizador (5 000 ms desde el toque, sin tocar el texto) | **Rojo en T + 5 000 ms**: `live regions of the page: no notice`, el aviso sigue (`clear-button.spec.ts`, el `expectEmptied` de "5000 ms after") | Verde (no hay aviso que reiniciar) |
| **Quita** el aviso en el toque | **Rojo**: `... the notice after tapping Borrar with the notice on screen`, texto esperado, recibido `""` | Verde |
| **Quita** el aviso 1 s después del toque (L-094) | **Rojo en T + 4 999 ms**: `... the notice after 4999 ms after the notice appeared`, texto esperado, recibido `""` | Verde |
| **Reescribe** el mismo texto (prueba el observador, L-093) | **Rojo**: `changes of the notice by the touch` Expected 0, Received 1 | Verde |

El observador además se prueba donde sí hay algo que contar: al irse el aviso exige más de 0 registros (pasa con la referencia buena).

## Daños de los demás controles
| Daño | Prueba | Aserción que falla |
|---|---|---|
| Tocar mueve las fichas 2 px (+10 px medidos) | TC-107 control | `after touching with the field empty: y of count-grid: 179.39, expected 189.39` |
| El botón se queda con el color de presionado | TC-105 estado 6 | `the button after touching it`: fondo `rgb(17, 34, 17)` |
| El botón se queda con el foco | TC-105 estado 6 | `the button after touching it`: `hasFocus: true` |
| Sin `preventDefault` (con `focus`) | TC-105 (a) | `times the field lost the focus`: 0 esperado, 1 recibido |
| Vacía lo que se ve sin que la app se entere (texto aceptado viejo) | TC-104 borde; TC-102 (100 y 8 líneas) | `field text after pasting an arabic digit`: `""` esperado, **vuelve `casa`**; alto del campo 145 y 176 px, máximo 85 |

## Resultados de la ejecución
- **E2E `iphone` completa** (`npm run test:e2e -- --reporter=dot --workers=3`, 476 pruebas, 19,8 min): **415 en verde / 34 en rojo / 27 saltadas**.
  - 21 rojos = los nuevos de este lote.
  - 13 rojos por `Test timeout of 30000ms exceeded`: 10 de `BRK-U-1` (`colored-text.spec.ts`) y 3 de `TC-087` (`notice.spec.ts`). Confirmados con `--workers=1` (L-076): `BRK-U-1` 19 en verde y 22 saltadas; `TC-087` 4 de 4 en verde.
  - **Cifra confirmada: 428 en verde / 21 en rojo / 27 saltadas.**
- `clear-button.spec.ts`: 34 = 12 del lote 1 + 1 control nuevo en verde, 21 en rojo.
- Capturas `--grep f007`: **26 en verde / 8 en rojo** (las nuevas). Con la referencia: 34 de 34; miré `4b` a 320 claro y `6` a 390 claro.
- `npm run check`: en verde. Unitarias: no las toqué ni las corrí.
- Regresión: la CI (la verifica el Manager).
- Evidencia: las salidas del rojo y de los daños quedan transcritas aquí. No guardé capturas en `evidence/` (las corre el coder, L-050).

## Fallos
Ninguno de la app: P-2 y P-3 aún no existen. Un error de mi prueba, corregido (presionado, arriba).

## Preguntas para el usuario o el Manager
1. **`npx knip` no lo pude correr:** mi guarda lo bloquea (L-070). Comprobé a mano que `tapClearButton` (spec y capturas) y `expectEmptied` (spec) se importan. **Recomiendo** que lo corra el Manager antes del commit en rojo (L-058).
2. **TC-107 y el "Rojo de verdad" del plan:** la secuencia literal de "nada más cambia" (tocar con el campo vacío y comparar el botón con "casa") **pasa sin P-2**. La dejé como control, con su daño, y agregué una prueba en rojo apoyada en CA-55 y §5.1: con "casa", tocar deja la pantalla igual que recién abierta. **Recomiendo** dejar las dos.
3. **La prueba de presionado de P-1 no estaba en el plan §7** como prueba que cambia en el lote 2. **Recomiendo** que el commit en rojo lo mencione.
4. **Dos comprobaciones más estrictas que la letra de P-3**, ambas apoyadas en §5.1: TC-105 (a) cuenta que el campo no pierda el foco ni una vez (el `preventDefault` del `mousedown`; sin esto ninguna prueba lo vigilaba), y el foco se lee una sola vez, sin reintentos ("en el mismo `click`"). El coder las cumple siguiendo §2.3 y §5.2.

## Fallo sin explicar
Ninguno. Los 13 tiempos agotados son el caso conocido de L-076 y pasaron con un proceso.

## Lecciones propuestas
- **Una prueba de un paso "todavía no hace nada" no debe terminar afirmando lo que el paso siguiente cambia** — la de presionado soltaba sobre el botón y exigía el texto intacto; habría frenado al coder en P-2. Se revisa al escribirla mirando qué hace el control en el lote siguiente. → VEGU
- **Referencia inyectada para comportamiento con estado interno:** cambiar el valor y despachar `input` hace que la app actualice su propio estado; para "reinicia el temporizador sin tocar la pantalla" basta envolver `setTimeout` y reprogramar. (Amplía L-086.) → VEGU
- **Un control de "lo que se ve quedó vacío" necesita un caso que dependa del estado interno** — el daño que vacía la pantalla sin avisar a la app pasaba TC-101; lo atrapa un rechazo silencioso justo después (L-098). → VEGU

## Autorrevisión
**Trabajo A — Rondas:** 2 · **Ronda 1:** 2 ❌ → (a) punto 14: la prueba de presionado del lote 1 contradecía P-2: reescrita; (b) punto 13: un `import` sin uso: quitado · **Ronda 2:** 0 ❌ (releído desde disco, `npm run check`, E2E completa y capturas `f007` sin la referencia)

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | Cada `TC` del lote con su prueba; cada restricción dura citada | ✅ | Búsqueda `TC-1\d\d`: TC-101, 102, 103, 104, 105, 106, 107, 109, 113 en los títulos. C-008 (102), C-009 y C-010 (113), C-011 (104), C-012 (101 a 107), C-015 (103, 104 borde), C-017 (101, 102, 104), C-018 (101, 103, 104, 109), A-001 (102, 104), A-002 (109), D-007 (104) |
| 2 | Solo pruebas del lote | ✅ | Sin TC-108, 110, 111 ni 112; sin `*-later`. `git status`: solo los 3 archivos de `tests/e2e` (+ este reporte) |
| 3 | Cada aserción se apoya en el contrato | ✅ | Vaciado, campo, aviso: §5.1 "Comportamientos al tocar" y CA-50 a CA-55, CA-57; casos y textos: plan P-2 a P-4; alto 80–85 y `scrollTop` 0: P-2 y §5.1; `fieldBlurs` 0 y lectura única del foco: §5.1 "Foco"; "٣" después de borrar: §5.1 "Después"; estado 6: F-007 §5.7 y §5.8; capturas: plan §4 |
| 4 | Textos exactos; especiales como escapes | ✅ | `\u{00E7}`, `\u{0663}`, `\u{00A1}`, `\u{1F600}`, familia con `\u{200D}`. Búsqueda de `\p{Cf}`, emojis, dígitos árabes, `ç` y `¡` literales en `clear-button.spec.ts`: 0. El texto del aviso sale de `NOTICE_TEXT` |
| 5 | Rechazos con texto exacto y conteo sin cambio | ✅ | TC-103 y TC-104 borde usan `expectRejected` (texto, cursor, conteos, aspecto, sin aviso y texto visible); TC-104 pegar: 100 exactas y sin aviso; TC-104 "ç": `expectCleared` con el aviso exacto |
| 6 | Bordes con valores límite; reescrituras vigilan su borde | ✅ | 1 y 100 caracteres, 101 al pegar, solo espacios, 8 líneas desplazado, vacío, dos toques, 4 999 / 5 000 ms. Presionado: tabla antes/después |
| 7 | Rojo por la razón correcta | ✅ | Leídas las 21 aserciones por grupos con `--grep` (tabla de cobertura) y las 8 de capturas; por etapas con la referencia de solo P-2. Ninguna por importación o tipos |
| 8 | Ninguna pasa antes del código | ✅ | Pasa 1 de 22: TC-107 control, justificada y con su daño en rojo. 0 de 8 capturas |
| 9 | Prueba de las pruebas | ✅ | Referencia buena 34/34 y capturas 34/34; 10 daños, cada uno en rojo por su razón (dos tablas) |
| 10 | Medidas y transiciones | ✅ | Cajas comparadas entre lecturas de la misma prueba (±0,5); 80–85 y ±0,5 son del plan; sin puntos de corte nuevos. Transiciones: tocar → vacío (101–103), 8 líneas → 2 (102), foco (105, 107), presionado → soltar (100), aviso que se va (109) |
| 11 | Cada variante con su corrida | ✅ | 5 textos de TC-102; foco activo e inactivo; escribir, pegar, "ç" y "٣" (L-091); estado 6 en claro y oscuro; con y sin aviso |
| 12 | Capturas de todos los estados | ✅ | Estados 1, 2, 3, 4, 5, 7, 8 (lote 1) + 4b y 6 (390 × 844 y 320 × 568, claro y oscuro; 4b con reloj pausado): 34 |
| 13 | `npm run check` en verde | ✅ | `tsc --noEmit` y `eslint .` sin errores, ya sin la referencia (`knip`: pregunta 1) |
| 14 | Prueba del coder | ✅ | La referencia, escrita solo desde §2.3 y §5.2, pone todo en verde. P-2 solo ya deja en verde lo que su "Terminado cuando" pide |
| 15 | Prueba del saboteador | ✅ | 101: borra el valor sin repintar → `painted`/`counts`. 102: no vuelve a 2 líneas → alto; se salta el borrado si el conteo es 0 → espacios. 103: borra mostrando el aviso → región. 104: deja el texto aceptado viejo → "٣" trae `casa` (visto en rojo). 105: `focus` sin `preventDefault` → `fieldBlurs`; foco solo si ya lo tenía → (b); foco diferido → lectura única. 106: el segundo toque restaura → vacío. 107: oculta o apaga el botón con el campo vacío → estilo y cajas; no da el foco desde cero → foco. 109: muestra, reinicia, quita o reescribe el aviso (vistos en rojo). 113: propone una palabra → `""`; guarda o envía el texto → red y almacenamiento |

STATUS: DONE

---

# Lote 3 - trabajo A
**Fecha:** 2026-12-03 · **Slice:** VS-005 · **Pasos:** P-5, P-6, P-7, P-8 (riesgo Alto (2)) · **Base:** 7ffc607

## Resumen
Escribí TC-108, TC-110, TC-111 y TC-112 (20 pruebas nuevas en `clear-button.spec.ts`), sumé el botón a la aproximación del teclado y amplié `published.spec.ts`. Contra la app de hoy, en los dos archivos de la pantalla: **4 en rojo y 93 en verde** (TC-110 (a) ×2 y TC-112 letra más ancha y estilos fijos). **TC-110 (b) ya pasa sin la marca: es un control.** Con una referencia escrita solo desde el plan: 97 de 97; cada control se puso en rojo con su daño. No leí `src/`, no hice commits, no hay `*-later` ni temporales.

## Archivos tocados
- `tests/e2e/clear-button.spec.ts`: TC-108, TC-110, TC-111 y TC-112.
- `tests/e2e/didactic-screen.spec.ts`: la aproximación del teclado suma `clear-button` a lo que termina ≤ `KEYBOARD_LIMIT`; título `TC-061 / TC-112 (aproximación)`. Sin copiar la prueba (L-042).
- `tests/e2e/published.spec.ts`: `EVIDENCE` a `_project/slices/VS-005/evidence/published`; TC-001 publicada con `screenText("0/0/0/0")` y el comentario nuevo; TC-101 / TC-104 publicada (claro y oscuro, capturas `tc-101-antes-<modo>.png` y `tc-101-despues-<modo>.png`).
- `_project/slices/VS-005/evidence/tester-lote-3-rojo.md` (nuevo) y este reporte.
- **Capturas: `captures.spec.ts` no cambia.** El lote no agrega estados de pantalla (plan §4: "Los del lote 2 otra vez"); P-7 solo actúa cuando título y botón no caben, y en los anchos capturados caben. Las 34 `f007` pasan hoy. El coder las corre a `evidence/capturas/lote-3` y la comparación por hash con el lote 2 (L-095) dirá si algo se movió.

## Cobertura
| Caso | Prueba (archivo) | Paso | Restricción | Resultado hoy y razón exacta del rojo |
|---|---|---|---|---|
| TC-108 terminar "ç" · control "ü" | `clear-button`: "control: con casa y una ç / con ping y una ü a medio componer" (2) | P-5 | C-012, C-017, C-018 | **Verde (control)**. Muerde: daños de P-5 |
| TC-108 cancelar | `clear-button`: "control: … cancelar después" | P-5 | C-012, C-017, C-018 | **Verde (control)** |
| TC-110 (a) | `clear-button`: teclado y orden de edición (2) | P-6 | C-017 | **Rojo (2):** `everything emptied after redo (step 2)`: `casacasa`, `CVCVCVCV`, `4/4/0/0`. El primer deshacer pasa; el rehacer duplica |
| TC-110 (b), reloj pausado | `clear-button`: "control: (b)", teclado y orden de edición (2) | P-6 | C-011, C-017, A-002 | **Verde (control)**: el borrado por la "ç" ya dejó el historial viejo (VS-004). Muerde: 3 daños |
| TC-111 recargar · `about:blank` + `goBack` | `clear-button`: "control" (2) | P-6 | C-010, C-012, D-017 | **Verde (control)**. Muerde: 3 daños |
| TC-112 teclado (aproximación) | `didactic-screen`: `TC-061 / TC-112 (aproximación)` (4) | P-7 | D-021 | **Verde (control, ya con P-1)**. Muerde: `bottom of clear-button` 464 > 417 |
| TC-112 separación | `clear-button`: "separación" | P-7 | — | **Verde (control)**. Muerde: 6,39 < 12 |
| TC-112 anchos 320×568, 360×780, 390×844, claro y oscuro | `clear-button` (6) | P-7 | — | **Verde (control)**. Muerde: `min-width: 400px` y texto en varias líneas, 6 de 6 cada uno |
| TC-112 letra más ancha | `clear-button`: "letra más ancha" | P-7 | — | **Rojo:** `right side of the button` 340,3 > 320,5; `sideScroll` 35; el botón no baja (`top` 8, el título termina en 52,8) |
| TC-112 estilos fijos (plan §5.1, "desde P-7") | `clear-button`: "estilos fijos" | P-7 | — | **Rojo:** `rowWrap nowrap`, `shrink 1`, `whiteSpace normal` |
| TC-112 con el aviso, 320×568 y 390×844 | `clear-button` (2) | P-7 | C-018, A-002 | **Verde (control)**. Muerde: el aviso tapando el botón |
| TC-001 publicada (reescrita) | `published` | P-8 | C-010, C-012 | **No corrida** (la corre el Manager) |
| TC-101 / TC-104 publicada, claro y oscuro | `published` (2) | P-8 | C-012, C-017 | **No corrida.** Contra la preview del lote 1 debe fallar en `everything emptied after tapping Borrar` con `casa` todavía en el campo |

## Daños de los controles (salidas exactas en `evidence/tester-lote-3-rojo.md` §3)
| Daño | Prueba | Aserción que falla |
|---|---|---|
| Vacía el campo, no el texto aceptado (plan P-5) | TC-108, 3 de 3 | `layerText "casaç"`, `CVCV_`, `2/2/0/0` con `value ""` |
| Al terminar la composición mete `event.data` (plan P-5) | TC-108 "ç" y "ü" | "ç": aparece el aviso; "ü": `value "ü"`, `1/0/0/0`. Cancelar pasa, porque no trae letra |
| Deshacer trae "sol" | TC-110 (b) | `everything emptied after undo (step 1)` |
| Deshacer reescribe el aviso | TC-110 (b) | `changes of the notice by undo or redo`: 0 esperado, 8 recibido |
| Deshacer quita el aviso | TC-110 (b) | `the notice after undo (step 1)`: texto esperado, `""` |
| Repone lo escrito al volver | TC-111 ×2 | `value "sol"`, `1/2/0/0` |
| Guarda "casa" en el navegador | TC-111 ×2 | `stored in the page` |
| Esconde el botón al recargar o volver | TC-111 ×2 | `visible text`: falta `Borrar` |
| `.clear-button { min-width: 400px }` (plan P-7) | anchos ×6 | `right side of the button`, `sideScroll` |
| Texto del botón en varias líneas | anchos ×6 | `height of the text: one line` |
| Campo subido 25 px | separación | 6,39 < 12 |
| Aviso sobre toda la pantalla | con el aviso ×2 | `what is at the center of the button` |
| Botón corrido 400 px abajo | aproximación ×4 | `bottom of clear-button` |
| Solo `flex-wrap` | estilos fijos (letra más ancha **pasa**) | `shrink 1`, `whiteSpace normal` |
| Solo `flex: none` + `nowrap` | letra más ancha y estilos | se sale a 394 px; `rowWrap nowrap` |

## Resultados de la ejecución
- Pruebas del coder: no aplica (el coder aún no entrega). Unitarias: no las toqué ni las corrí.
- Pruebas del tester, `clear-button.spec.ts` + `didactic-screen.spec.ts` (97): **93 en verde / 4 en rojo**. Con la referencia: 97 / 0.
- Capturas `--grep f007`: **34 en verde / 0 en rojo**.
- `published.spec.ts`: compila (`npm run check`); en `iphone` no corre (`--list`: 0 pruebas); en `published` aparecen las 2 nuevas. **No se corrió contra ninguna preview.**
- **E2E `iphone` completa: no la corrí en este lote.** No cambié ayudas compartidas (`field-helpers.ts`, `color-helpers.ts` intactos). La corre el coder en su cierre.
- Regresión: la CI (la verifica el Manager).
- Evidencia: `_project/slices/VS-005/evidence/tester-lote-3-rojo.md`. La de VS-004 no se tocó (`git status`: solo los 3 archivos de `tests/e2e`, más esta evidencia y el reporte).

## Fallos
Ninguno nuevo de la app fuera de lo que el lote debe construir: TC-110 (a) es el defecto que cierra P-6 y los dos TC-112 en rojo son P-7.

## Preguntas para el usuario o el Manager
1. **El "Rojo de verdad" de P-6 vale solo para TC-110 (a).** (b) pasa sin la marca porque el aviso ya reescribió el campo. **Recomiendo** dejarla como control; la línea de P-6 se agrega igual.
2. **TC-110 (b) es más estricta que la letra de P-6** ("el texto una vez o vacía"): exige que el aviso siga, sin ningún cambio, y se vaya entre 4 999 y 5 000 ms. Sale del plan §5.1 ("no cambian nada … sin aviso nuevo") y del reloj pausado. La referencia la pone en verde. **Recomiendo** dejarla.
3. **La "letra más ancha" sola no vigila `flex: none` ni `nowrap`** (visto: con solo `flex-wrap` pasa). Agregué "estilos fijos" con los valores del plan §5.1. **Recomiendo** dejarla.
4. **Otros añadidos sobre el plan:** "sol" entra después de TC-108 y de TC-110 (a) (§5.1, "Después"); TC-111 comprueba que nada queda guardado (F-007 §7, C-010); "con el aviso" corre a 320 y 390.
5. **Al correr el rojo publicado:** `published.spec.ts` completa escribe todas sus capturas en `VS-005/evidence/published/`; después del rojo contra la preview del lote 1 se borra todo ahí (L-050). Con `--grep "TC-101"` quedan solo las `antes`.
6. **`npx knip`:** mi guarda lo bloquea. No agregué exportaciones.

## Fallo sin explicar
Ninguno.

## Lecciones propuestas
- **Cambiar de referencia o de daño sin editar entre corridas ni dejar archivos:** un `beforeEach` temporal con `addInitScript` que elige por `testInfo.timeout` (`--timeout=30001`, `30002`…). La guarda no deja pasar variables de entorno; al final se quita el bloque y se busca `TEMP`. (Amplía L-086.) → VEGU
- **Un caso de deshacer que ya pasó por una reescritura no tiene historial vivo:** el plan esperaba en rojo TC-110 (b) y no puede estarlo; al planear, anotar en qué camino el historial sigue vivo. (Amplía L-072.) → VEGU
- **Una prueba de disposición no vigila cada regla CSS:** con una sola palabra en el botón, `nowrap` y `flex: none` no se notan; los valores que fija el contrato necesitan su lectura de estilo. → VEGU

## Autorrevisión
**Trabajo A — Rondas:** 2 · **Ronda 1:** 2 ❌ → (a) puntos 7 y 8: TC-110 (b) esperaba rojo y pasó: marcada como control en el título y en el comentario, con 3 daños; (b) punto 3: el comentario de TC-110 (a) decía que deshacer trae "casa" y lo medido es que rehacer escribe "casacasa": corregido (y un espacio faltante en el título de (b)) · **Ronda 2:** 0 ❌ (sin la referencia: releí las secciones nuevas desde el disco, `npm run check` y la corrida de 97)

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | Cada `TC` del lote con su prueba; cada restricción dura citada | ✅ | Búsqueda `TC-1(08\|10\|11\|12)`: 14 líneas en `clear-button.spec.ts` y 1 en `didactic-screen.spec.ts`; TC-101/TC-104 publicada en `--list`. C-010 (111), C-011 (110 b), C-012 (108, 111), C-017 (108, 110), C-018 (108), A-002 (110 b), D-017 (111) |
| 2 | Solo pruebas del lote | ✅ | Es el último lote con pruebas; no hay `*-later`. `git status`: 3 archivos de `tests/e2e` |
| 3 | Cada aserción se apoya en el contrato | ✅ | TC-108: plan P-5 y CA-56. TC-110: P-6, CA-58, §5.1 "Deshacer". TC-111: P-6, CA-59. TC-112: P-7, §5.1 (56, `flex-wrap`, `nowrap`, `flex-shrink 0`), F-007 §5.9. Publicada: plan P-8. Lo más estricto que la letra: preguntas 2 a 4 |
| 4 | Textos exactos; especiales como escapes | ✅ | `\u{00E7}`, `\u{00FC}`; búsqueda de `\p{Cf}`, `ç`, `ü` y dígitos árabes en `clear-button.spec.ts`: 1, en un comentario. El texto de pantalla publicado sale de `screenText` |
| 5 | Rechazos con texto exacto y conteo sin cambio | ✅ | TC-110: después de cada paso, campo `""`, `0/0/0/0`, nada pintado y la región con el texto exacto o vacía según el caso (`expectEmptied` + `NOTICE_TEXT`) |
| 6 | Bordes; reescrituras vigilan su borde | ✅ | 3 anchos × 2 modos; letra que no cabe, con su premisa medida; 4 999 / 5 000 ms; terminar y cancelar; una y tres veces. TC-001 publicada: el texto exacto con los 4 ceros, ruta `/`, sin `password`, y los controles por `expectNoNotice`. TC-061: las 5 partes de antes siguen, más el botón |
| 7 | Rojo por la razón correcta | ✅ | Leídas las 4 aserciones (evidencia §1); ninguna por importación o tipos |
| 8 | Ninguna pasa antes del código sin justificar | ✅ | Pasan 16 nuevas (TC-108 ×3, 110 b ×2, 111 ×2, separación, anchos ×6, aviso ×2) y las 4 de la aproximación: todas controles, con daño en rojo |
| 9 | Prueba de las pruebas | ✅ | Referencia buena 97/97; 15 daños (evidencia §3). `published.spec.ts` no se puso a prueba con referencia: no se corre aquí |
| 10 | Medidas y transiciones | ✅ | Ningún ancho fijo; premisa de la letra ancha calculada en la misma lectura; ±0,5, 12 y 56 son del plan. Transiciones: componer → vacío → terminar o cancelar; vacío → deshacer/rehacer; salir → volver; una fila → dos filas |
| 11 | Cada variante con su corrida | ✅ | Terminar, cancelar y "ü"; (a) y (b) × 2 formas; recargar y volver; 6 anchos y modos; aviso a 2 anchos; publicada en 2 modos |
| 12 | Capturas de todos los estados | ✅ | Sin estados nuevos; las 34 `f007` de los lotes 1 y 2 en verde |
| 13 | `npm run check` en verde | ✅ | Última corrida, ya sin la referencia: `tsc --noEmit` y `eslint .` sin errores |
| 14 | Prueba del coder | ✅ | La referencia sale solo de §2.3 puntos 2 y 5 (para P-6, por un camino equivalente a la marca) y pone todo en verde |
| 15 | Prueba del saboteador | ✅ | 108: no limpia el texto aceptado o repone la letra (vistos). 110: sin marca (rojo hoy), trae texto, toca o quita el aviso (vistos). 111: repone, guarda o pierde el botón (vistos). 112: botón ancho, texto partido, pegado al campo, tapado, bajo el teclado, sin `flex-wrap` o sin `nowrap`/`flex: none` (vistos). 101/104 publicada: botón sin acción → `expectEmptied`; pierde el foco → `page.keyboard` no escribe "sol" (por diseño, sin corrida) |

STATUS: DONE
