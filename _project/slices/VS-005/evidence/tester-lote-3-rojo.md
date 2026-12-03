# VS-005 · Lote 3 · tester, trabajo A — rojo y prueba de las pruebas

**Fecha:** 2026-12-03 · **Base:** 7ffc607 (lotes 1 y 2) · **Proyecto:** `iphone` (WebKit)

## 1. Contra la app de hoy, sin referencia
`npx playwright test tests/e2e/clear-button.spec.ts tests/e2e/didactic-screen.spec.ts --project=iphone --reporter=dot --workers=2`
→ **97 pruebas: 4 en rojo, 93 en verde.**

| Prueba en rojo | Salida exacta (primera aserción) |
|---|---|
| TC-110 (a) con el teclado | `everything emptied after redo (step 2)`: recibido `value "casacasa"`, `layerText "casacasa"`, `painted "CVCVCVCV"`, `counts "4/4/0/0"` |
| TC-110 (a) con la orden de edición | La misma |
| TC-112 letra más ancha | `right side of the button`: `<= 320.5`, recibido `340.265625`; además `the text ends inside the button` (`355.125`), `pixels the page can be moved to the side` (`35`), `the button goes below the title` (`>= 52.796875`, recibido `8`), `right edge: button 340.265625, row 304` |
| TC-112 estilos fijos | recibido `rowWrap "nowrap"`, `shrink "1"`, `whiteSpace "normal"`; esperado `wrap`, `0`, `nowrap` |

`npx playwright test --project=captures --grep "f007"` → **34 de 34 en verde**.

## 2. Con la referencia buena (P-6 y P-7 escritos solo desde el plan)
- P-6: después del `click` en `clear-button`, el historial queda viejo por el camino de la propia app (un `input` con un dígito árabe, que se rechaza en silencio y reescribe el campo).
- P-7: `.title-row{flex-wrap:wrap}.clear-button{flex:none;white-space:nowrap}`.
- `clear-button.spec.ts` + `didactic-screen.spec.ts`: **97 de 97 en verde**.

La referencia se inyectó con un `beforeEach` temporal (`addInitScript`) en los dos archivos, elegido con `--timeout=300NN`. Ya está quitado (búsqueda de `TEMP` en `tests/`: 0).

## 3. Daños (uno por corrida)
| Daño inyectado | Prueba | Resultado y salida exacta |
|---|---|---|
| P-5: al tocar, vacía el campo sin que la app se entere (texto aceptado viejo) | TC-108 (3) | 3 de 3 en rojo: `everything emptied after tapping Borrar while composing`: `value ""`, pero `layerText "casaç"`, `painted "CVCV_"`, `counts "2/2/0/0"` (con "ping": `pingü`, `CVCC_`, `1/3/0/0`) |
| P-5: al terminar la composición mete `event.data` en el campo | TC-108 (3) | 2 en rojo. "ç": `live regions of the page: no notice`, `text ""` esperado, recibido el aviso. "ü": `everything emptied after compositionend with "ü" after Borrar`: `value "ü"`, `1/0/0/0`. La de cancelar pasa (`data ""`: el daño no mete nada) |
| P-6: deshacer trae "sol" | TC-110 (b) (2) | Rojo: `everything emptied after undo (step 1)`: `value "sol"`, `CVC`, `1/2/0/0` |
| P-6: deshacer reescribe el mismo aviso | TC-110 (b) (2) | Rojo: `changes of the notice by undo or redo`: esperado `0`, recibido `8` |
| P-6: deshacer quita el aviso | TC-110 (b) (2) | Rojo: `live regions of the page: the notice after undo (step 1)`: texto esperado, recibido `""` |
| TC-111: guarda lo escrito y lo repone al volver | TC-111 (2) | Rojo: `everything emptied after recargar` / `... ir a otra página y volver atrás`: `value "sol"`, `1/2/0/0` |
| TC-111: guarda "casa" en `localStorage` al tocar | TC-111 (2) | Rojo: `stored in the page`: `local "{\"last\":\"casa\"}"` |
| TC-111: esconde el botón al recargar o volver | TC-111 (2) | Rojo: `visible text: no notice`: falta `Borrar` |
| TC-112: `.clear-button{min-width:400px}` | anchos (6) | 6 de 6 en rojo: `right side of the button` (a 320: `544.265625`), `pixels the page can be moved to the side` (`224`; a 390: `154`) |
| TC-112: texto del botón en dos o más líneas (`span{width:30px;word-break:break-all}`) | anchos (6) | 6 de 6 en rojo: `height of the text: one line` (a 320: `<= 24.4`, recibido `46.78125`; a 360 y 390: `<= 27`, recibido `78`) |
| TC-112: `text-field{margin-top:-25px}` | separación | Rojo: `from the button to the field, in px`: `>= 12`, recibido `6.390625` |
| TC-112: el aviso tapa toda la pantalla | con el aviso (2) | Rojo: `what is at the center of the button`: recibido `<p class="notice" data-testid="notice" …>` |
| TC-112: solo `flex-wrap` (sin `flex: none` ni `nowrap`) | estilos fijos · letra más ancha | Estilos en rojo: `shrink "1"`, `whiteSpace "normal"`. **La de letra más ancha pasa** (por eso existe la de estilos) |
| TC-112: solo `flex: none` y `nowrap` (sin `flex-wrap`) | letra más ancha · estilos fijos | Las dos en rojo: `right side of the button` `393.984375`, `sideScroll 74`, botón sin bajar (`top 8`); `rowWrap "nowrap"` |
| TC-112 teclado: `.clear-button{position:relative;top:400px}` | TC-061 / TC-112 (aproximación) (4) | 4 de 4 en rojo: `bottom of clear-button, from the start of the page`: `<= 417`, recibido `464` |

## 4. `published.spec.ts`
No se corrió contra ninguna dirección. `npm run check` en verde; `--project=iphone --list` → `No tests found` (0 pruebas); `--project=published --grep "TC-101" --list` → 2 pruebas (claro y oscuro).
