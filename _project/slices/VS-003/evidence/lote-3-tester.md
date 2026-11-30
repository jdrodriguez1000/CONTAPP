# Evidencia — tester, lote 3, trabajo A (VS-003)
**Fecha:** 2026-11-30 · Base: commit `51a6bb8` · WebKit de Playwright 1.64.1 en Windows

## Límite: compilación y puerto 4173
**No corrí `npm run build` por separado ni comprobé que el puerto 4173 estuviera libre:** mi guarda de terminal no permite ninguna de las dos cosas y no la rodeé. Según `playwright.config.ts`, cada corrida compila (`npm run build && npm run preview`) solo si el puerto está libre; en local, si ya hay un servidor, lo reutiliza.
Lo que sí consta: la app servida pasa las 180 E2E de antes y las 52 del lote 2, así que incluye P-3. Eso **no demuestra** que la compilación fuera nueva. Según los mensajes de `git log`, después de `de855b0` (feat P-3) solo hay commits `docs`.

## Estado entregado (sin P-4 ni P-5)
| Comando | Resultado |
|---|---|
| `npm run check` | Rojo: 5 errores de tipos, solo en `colored-text-pending.test.ts` (faltan `findPending`, `TextRange` y el parámetro `pending`). El lint no llega a correr |
| `npm run test:unit` | 417 en verde (416 + 1 control) / 37 en rojo |
| `npm run test:e2e` (295) | 271 en verde / 24 en rojo |
| Los 8 archivos E2E que no toqué en sus casos (sin `colored-text`, `captures` ni `published`) | 180 en verde |
| `colored-text.spec.ts` (115 = 52 del lote 2 + 63 nuevas) | 91 en verde / 24 en rojo |
| `npm run test:e2e -- --project=captures captures.spec` (sin `--output`) | 44 en verde / 12 en rojo |

## Razones del rojo leídas
**Unitarias (37):** `TypeError: findPending is not a function`; en `paintPieces` con `pending`, la letra sale pintada (`"CVCCV"` en vez de `"CVCC_"`, `"VEN"` en vez de `"V_N"`). La salida llega recortada: no leí los 37 uno por uno.

**TC-083 (12 rojas):** durante la composición la app pinta y cuenta la letra.
| Caso | Esperado | Recibido |
|---|---|---|
| "u" tras "ping" (claro, oscuro, cancelar, fin con `input`) | `CVCC_` 1/3/0/0 | `CVCCV` 2/3/0/0 |
| "¨" en espera | `CVCC_` 1/3/0/0 | `CVCCO` 1/3/0/1 |
| En medio de "pingino" | `CVCC_VCV` 3/4/0/0 | `CVCCVVCV` 4/4/0/0 |
| Sobre la "s" de "casa" | `CV_V` 2/2/0/0 | `CVOV` 2/1/0/1 |
| Campo vacío | `_` 0/0/0/0 | `V` 1/0/0/0 |
| "á" en dos piezas tras "p" | `C_` 0/1/0/0 | `CV` 1/1/0/0 |
| Segunda letra compuesta | `CVCCV_` 2/3/0/0 | `CVCCVV` 3/3/0/0 |
| "ç" | `CVCV_` 2/2/0/0 | `CVCVO` 2/2/0/1 |
| Carácter 101 | 100 `V` + `_`, 100/0/0/0 | 101/0/0/0 |

**TC-084 (12 rojas):** la capa no sigue al campo (`layer minus field`, en px): medio −47, abajo −94, tras "intro" −116, subir con el cursor −7 (390 y 320); 100 "m" −62 (390) y −125 (320); borrar el final −31. El texto corto con "intro" final: se esperaba 1 `<br>` y hay 0.

**Capturas (12 rojas):** 4 del estado 4b (conteos `1/3/0/1` en vez de `1/3/0/0`) y 8 del estado 5, medio y abajo (la capa no se desplaza). La salida llega recortada; leí una parte y la lista completa de nombres.

## Controles en verde antes del código (PI-5)
E2E nuevas en verde: 39 (TC-072: 8 · TC-075: 4 · TC-076: 12 · TC-070: 5 · TC-073: 2 · TC-077: 3 · TC-084: 5, que son los 55 caracteres a 2 anchos, arriba del todo a 2 anchos y el control de la herramienta).
Capturas nuevas en verde: 16 (4a, 4c, 5 arriba y 7b). Unitaria: 1.

## Calibración (L-045). Todo lo temporal está retirado
Una búsqueda de `TEMPORARY`, `addInitScript`, `beforeEach` y `.only(` en `tests/` no encuentra nada.

| Corrida | Resultado |
|---|---|
| Referencia E2E hecha solo con el plan (composición, `scroll`, `<br>`) | 114 de 115; el rojo era un error de mi prueba (abajo) |
| La misma, con la prueba corregida | **115 de 115** |
| Referencia unitaria de `findPending` y `pending` | **454 de 454** |
| `npm run check` con la referencia unitaria | 2 errores de lint: un import mío sin usar (retirado) y la complejidad (14, máximo 10) de la propia referencia |
| Daño A: la capa no se repinta al deshacer o rehacer (TC-076, 12) | Fallan solo las 2 de "sin ningún rechazo". Las 8 copiadas de TC-044 siguen en verde; los 2 controles de la herramienta pasan |
| Daño B: espacios con `span`, emojis en morado, colores atrasados una letra, letra que queda (TC-070, 072, 073, 075, 077; 22) | 22 en rojo |
| Daño C: solo queda una letra al volver a mostrar la página (TC-077, 3) | 3 en rojo |

No corrí las capturas con la referencia: las 12 rojas no están probadas en verde.

**Error de mi prueba, corregido:** el borde de la "á" partía de "pa" y le sumaba la tilde suelta, y exigía terminar en "pá". La app deja "pa", como TC-041 ya fija para una tilde suelta tras "casa". Ahora la "á" en dos piezas se compone entera tras "p".

## Cambio en la medida de alineación
`compareInk` leía el color de fondo en el centro del relleno de arriba. Con el campo desplazado ahí puede haber una línea cortada. Ahora lo lee en el relleno izquierdo, a media altura. Tolerancias sin cambios (±1 px y 3 %). El control con la capa atrasada 2 px en el desplazamiento falla, como debe, y las del lote 2 siguen en verde.
