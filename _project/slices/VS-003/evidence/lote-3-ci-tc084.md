# Evidencia — fallo de la CI en TC-084 (VS-003, lote 3, trabajo B)

**Fecha:** 2026-11-30 · **Commit:** 70971e0 · Local: Windows, WebKit de Playwright (proyecto `iphone`).

## Fallo en la CI (dato del paquete del Manager; no vi la salida)
CI 46445625419 (Linux): 293/295 E2E. "escribir al final intro y luego a", a 390 y a 320 px, `pixels below what is seen, after Enter`: Expected <= 10, Received 11. Igual al repetirla.

## Medida local con la prueba anterior (390 y 320, tras "Enter" y tras "a": las 4 iguales)
Sobrante 9 px · `font-size` 24px · `line-height` 31.199999px · relleno 8px arriba y abajo · `scrollHeight` 297 · `clientHeight` 172 · `scrollTop` 116.
Pila de letras: `-apple-system, BlinkMacSystemFont, SF Pro Display, system-ui, Segoe UI, Roboto, sans-serif`.

## Control: un `<textarea>` sin el código de la app (390 px, temporal, ya retirado)
Copia del campo (`cloneNode(false)`, misma clase y mismo alto, sin `data-testid` ni `maxlength`; no copia los escuchadores puestos sobre el campo), con las mismas 8 líneas y las mismas teclas.

| | Sobrante | scrollHeight | clientHeight |
|---|---|---|---|
| Campo de la app, tras Enter y tras "a" | 9 | 297 | 172 |
| Copia sin código, tras Enter y tras "a" | 9 | 297 | 172 |

Esa corrida terminó en rojo después de las medidas ("layer minus field: -116"): al devolver el foco desde la copia, el campo cambió su desplazamiento. Lo causó el control.

## La medida nueva muerde (daños inyectados desde la página, temporales, ya retirados)
La misma prueba, a 390 y a 320 px: 12 corridas, **8 en rojo y 4 en verde**, como se esperaba.

| Daño | Resultado (en los 2 anchos) |
|---|---|
| La capa no sigue al campo (se anula su `scrollTop`) | Rojo: `after Enter: layer minus field, in px`: Expected 0, Received -116 |
| El campo se deja donde estaba antes de las teclas (arriba) | Rojo: `pixels below what is seen`: Expected <= 12.5999995, Received 125 (visto a 390; la salida se truncó antes del detalle de 320, que quedó en la lista de fallos) |
| Sobrante de 14 px | Rojo (detalle visto a 320: Received 14) |
| Sobrante de 13 px | Rojo: Received 13 |
| Sobrante de 12 px | Verde |
| Sobrante de 11 px (el de Linux) | Verde |

## Después de retirar el diagnóstico y los daños
- `npx playwright test tests/e2e/colored-text.spec.ts --project=iphone` → **115 passed**.
- `npx playwright test --project=captures -g "estado-5-ocho-lineas-abajo"` → **4 passed** (sin `--output`).
- `npm run check` → sin errores.
- Búsqueda de `DIAG`, `DAMAGE` y `plain-control` en `tests/`: sin resultados.
- No corrí las unitarias, el resto de E2E ni nada en Linux.
