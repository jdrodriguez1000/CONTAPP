# VS-003 — Ronda 1, trabajo A — rojo antes del coder (2026-11-30, commit c2a596b)

> **Ajuste (2026-11-30):** BRK-C-1 pasó a deuda técnica. Sus pruebas se retiraron y TC-083 volvió a su esperado anterior. **Cifras vigentes: 153 en verde, 19 en rojo** (14 BRK-U-1 y 5 BRK-U-2), con los mismos mensajes de BRK-U de abajo. La sección BRK-C-1 y las cifras 152/25 quedan solo como registro.

Local, WebKit de Playwright en Windows, proyecto `iphone`. Solo `tests/e2e/colored-text.spec.ts`:

`npx playwright test tests/e2e/colored-text.spec.ts --project=iphone --reporter=./_project/slices/VS-003/evidence/ronda-1-tester/compact-reporter.cjs --output=_project/slices/VS-003/evidence/ronda-1-tester/test-results`

Total: **152 en verde, 25 en rojo** (14 BRK-U-1, 5 BRK-U-2, 5 BRK-C-1 y el TC-083 corregido).

## BRK-U-1 (frases escritas letra por letra)
Aserción de líneas: `visual lines: the layer breaks them where the field does` (esperado = campo; recibido = capa).

| Ancho | Texto | Campo | Capa | Píxeles (`the colors are off their letters; …`) |
|---|---|---|---|---|
| 390 | El teléfono de mamá es 300-555-1234. | `… es 300-` / `555-1234.` | `… es` / `300-555-1234.` | right of the ink: field 322, layer 267 |
| 390 | Llama a mi papá al 311-222-3344 | `… al 311-222-` / `3344` | `… al` / `311-222-3344` | right: 314 / 215 |
| 390 | El celular de mi abuela es 310-456-7890 | `… es 310-` / `456-7890` | `… es` / `310-456-7890` | right: 338 / 286 |
| 390 | La resta: 100-25-30=45 y 9-3=6 | `… y 9-` / `3=6` | `… y` / `9-3=6` | right: 309 / 281 |
| 390 | Vamos a restar: 10-2=8 y 15-5=10 | `… y 15-` / `5=10` | `… y` / `15-5=10` | right: 320 / 282 |
| 390 | Cuenta hacia atrás: 5-4-3-2-1-0 | `… 5-4-3-2-1-` / `0` | `Cuenta hacia atrás:` / `5-4-3-2-1-0` | right: 335 / 217 |
| 390 | mi numero 1-2-…-9 (cadena larga) | 2 líneas (alto 78) | 3 líneas (alto 110) | share of ink pixels that differ: 0,49 |
| 390 | 2 líneas del teléfono y 3 más | como la 1.ª fila, dos veces | como la 1.ª fila, dos veces | colors, scrolled to 0: right 322 / 267 |
| 320 | Llama a mi papá al 311-222-3344 | `… al 311-` / `222-3344` | `… al` / `311-222-3344` | right: 264 / 215 |
| 320 | Cuenta hacia atrás: 5-4-3-2-1-0 | `… 5-4-` / `3-2-1-0` | `…:` / `5-4-3-2-1-0` | right: 270 / 217 |
| 320 | mi numero 1-2-…-9 | `mi numero 1-2-3-4-5-` / `6-7-8-9-1-2-3-4-5-6-7-` / `8-9` | `mi numero` / `1-2-…-3` / `-4-5-6-7-8-9` | right: 261 / 270 |
| 320 | Mi número es 300-555-1234 | `… es 300-555-` / `1234` | `… es` / `300-555-1234` | right: 268 / 162 |

Barrido a 390 (15 largos por pareja): rojo solo con `-5` y `-0`, p. ej. campo `la oooooooooo-` / `555555555555`, capa `la` / `oooooooooo-555555555555`.

## BRK-U-2 (pegado)
| Ancho | Texto | Líneas (campo → capa) | Otras aserciones |
|---|---|---|---|
| 390 | completo | `…s©—/` / `lTm…` → `…s©` / `—/lTm…`, y una línea de más | alto: Expected 141, Received 172; tinta distinta 0,42 |
| 390 | reducido | `…s©—/` / `Tm$/W` → `…s©` / `—/Tm$/W` | tinta distinta 0,23 |
| 390 y 320 | teclas 1️⃣ | `…$7-` / `1️⃣n-©)e` → `…1️⃣-` / `%)e$7-1️⃣n-©)e` | right of the ink: 250 / 188 |
| 320 | completo | `…s©—/` / `lTm…` → `…s©` / `—/lTm…` | tinta distinta 0,28 |

## BRK-C-1
| Variante | Falla en | Esperado | Obtenido |
|---|---|---|---|
| «asa», en espera de una vez | composing, step 1 ("c¨") | 0/1/0/0, `C_` | 2/2/0/0 |
| «asa», borrando primero | composing, step 2 ("c¨") (el paso 1 da 0/1/0/0) | 0/1/0/0 | 2/2/0/0 |
| «as» en el medio | composing, step 1 ("c¨a") | 1/1/0/0 | 2/2/0/0 |
| toda la palabra | composing, step 1 ("¨") | 0/0/0/0 | 2/2/0/0 |
| «asa» y cancelar | composing, step 1 ("c¨") | 0/1/0/0 | 2/2/0/0 |
| TC-083 corregido («s») | composing over the s | 2/1/0/0 | (hoy muestra los conteos de antes de componer) |

Ensayo temporal (ya retirado): un script de la prueba reescribía las fichas contando las letras pintadas. Con él, las 5 de BRK-C-1 quedaron **en verde**.

`npm run check`: sin errores.

`compact-reporter.cjs` es solo el reporte corto de estas corridas; `test-results/` quedó sin trazas.
