# Lote 1 - trabajo A — VS-006
**Fecha:** 2026-12-04

## Resumen
Escritas las pruebas del lote 1 (P-1 a P-3): `home-screen.spec.ts` (24 pruebas, TC-115 a TC-120) y 32 capturas de F-008; `field-helpers.ts` solo gana `APP_NAME`, que `screenText` usa.
Rojo del lote: **12 en rojo y 12 de control en verde**. Con una referencia inyectada, las 24 pasan; cada daño probado las pone en rojo.
Resto de la suite iPhone: en verde (con la salvedad de L-076, ver "Resultados").
**Antes del commit, el Manager debe borrar `_project/slices/VS-006/evidence/capturas-tester-ensayo/`** (mi ensayo de las capturas; no puedo borrar archivos).

## Archivos
| Archivo | Cambio |
|---|---|
| `tests/e2e/field-helpers.ts` | `export const APP_NAME = "Contapp"`; `screenText` lo usa (L-042). `expectNothingStored` sin cambios |
| `tests/e2e/home-screen.spec.ts` | Nuevo |
| `tests/e2e/captures.spec.ts` | Capturas `f008-…`; la constante `F007_KEYBOARD` se movió más arriba (mismo contenido) para que F-008 la use |

No se escribió nada de los lotes 2 a 4. No toqué `src/`, `index.html`, `public/` ni configuraciones. No hay commits.

## Cobertura
Todas en `tests/e2e/home-screen.spec.ts`, proyecto `iphone`.

| Caso | Prueba | Tipo | Restricción | Resultado en el rojo y razón |
|---|---|---|---|---|
| TC-115 | su nombre, exactamente `Contapp` | E2E | C-010, C-013 | Rojo: `link rel="manifest"` esperado 1, hay 0 |
| TC-115 | el ícono: PNG 180 × 180, opaco, dibujo «a b 1» | E2E | C-010 | Rojo: `link rel="apple-touch-icon"` esperado 1, hay 0 |
| TC-116 | pantalla completa y página de inicio | E2E | C-012 | Rojo: `link rel="manifest"`, hay 0. Solo con P-1 inyectado: `display of the manifest` esperado `standalone`, recibido `undefined` (el rojo del plan) |
| TC-117 | cabecera | E2E | — | Rojo: `theme-color tags` esperado 2, hay 0 |
| TC-117 | disposición × 4 (390 y 320; claro y oscuro) | E2E | — | **Control: pasa** |
| TC-117 | teclado × 8 (390 y 320; claro y oscuro; vacío y 2 líneas) | E2E | D-021 | **Control: pasa** |
| TC-118 | todo igual a pantalla completa | E2E | C-001, C-011, C-012, C-015, C-017, C-018, A-001, A-002, D-007 | Rojo: `link rel="manifest"`, hay 0. Con P-1: `start_url of the manifest` esperado `string`, `undefined` |
| TC-119 | cerrar y abrir · atrás · atrás y adelante · `pageshow` `persisted` true · false (5) | E2E | C-010, C-012, D-017 | Rojo: igual que TC-118 (leen la `start_url`) |
| TC-119 | control de P-6: ocultar y volver a ver | E2E | — | Rojo en el lote por la `start_url` (verificado también con P-1). **Es control de comportamiento:** con la `start_url` inyectada pasa sin código nuevo |
| TC-120 | sin permisos, sin enviar, sin guardar, sin palabra propuesta | E2E | C-009, C-010 | Rojo: igual que TC-118 |

TC-121 es manual (P-10 y §2.6).

### Lo que las pruebas fijan además de la descripción del paso (todo del contrato)
| Aserción | Origen |
|---|---|
| `lang` = `es-CO`, sin `icons`; manifiesto completo exacto (sin `background_color` ni `theme_color`) | Plan §2.4 y §5.1 |
| `href` exactos, en el `<head>`, una sola vez; `apple-touch-icon` sin `sizes`; sin `apple-mobile-web-app-capable` ni imagen de arranque; `content` exactos de los `meta` | Plan §5.1, tabla del `<head>` (L-113) |
| 7 puntos de muestra además de los 5 (círculos de «a» y «b», su interior y la rayita del «1») | F-008 §5.1, regla 6, y el SVG del plan §2.4 |
| Ningún píxel del dibujo a menos de 12 px de un borde | F-008 §5.1, regla 3 («TC-115 mide las que se pueden medir») |
| Volver atrás **y adelante**; `pageshow` sin memoria; rechazo silencioso justo después de abrir vacía | Plan P-3, `notice.spec.ts` (D-017), L-110 |
| El campo sin `placeholder` con texto | CA-68, "no muestra ninguna palabra propuesta" |
| El control de P-6 lanza además `blur` y `focus` y comprueba que no hubo recarga | CA-67 y plan P-3 |

## Prueba de las pruebas (referencia inyectada y daños, L-086, L-094)
Referencia temporal dentro de la prueba: `<link>` y `<meta>` metidos en el HTML con `context.route`, un manifiesto y un PNG de 180 pintado en WebKit con el SVG del plan, y `context.request.get` envuelto (no pasa por `route`). Cada daño se eligió con `--timeout=<número>`, sin editar entre corridas. **El bloque ya no está en el archivo** (búsqueda de `TEMP|HARNESS|context.route` en `tests/`: nada).

- **Referencia completa (P-2):** 24 de 24 en verde.
- **Solo P-1:** las 2 de TC-115 en verde; TC-116 rojo por `display`; cabecera por `theme-color`; TC-118, el control de P-6 y TC-120 rojos por `start_url`.

| Daño | Prueba | Rojo observado |
|---|---|---|
| PNG de 179 px | TC-115 ícono | `size of the icon` 179 × 179 |
| Un píxel transparente | TC-115 ícono | `pixels with any transparency` 1 |
| Dibujo A | TC-115 ícono | 12 puntos con otro color |
| Solo tres barras en los puntos del plan | TC-115 ícono | 4 puntos de los círculos en color de pizarra (los 5 puntos del plan solos no lo atrapan) |
| Un punto del dibujo pegado al borde | TC-115 ícono | 60 px en el margen |
| `name` = `Contapp 2` | TC-115 nombre | `name of the manifest` |
| `<link>` repetidas | TC-115 nombre | `link rel="manifest"` 2 |
| `display: browser` | TC-116 | `display of the manifest` |
| `background_color` | TC-116 | `the whole manifest` |
| `start_url` = `/?desde=icono` | TC-116 | `start page` |
| `theme-color` oscuro `#000000` | cabecera | `content` esperado `#142017` |
| `apple-mobile-web-app-status-bar-style` | cabecera | esperado 0, hay 1 |
| `viewport-fit=cover` | cabecera | `viewport` contiene `viewport-fit` |
| **Del plan:** `.app { margin-top: -10px }` | disposición 390 claro y 320 oscuro | `title row: 45px … expected 55px` · `18px … expected 28px` |
| **Del plan:** `.counts { margin-top: 60px }` | teclado 390 (claro vacío y oscuro 2 líneas) | fichas de abajo terminan a 457,4 > 439 |
| Mío: `.app { margin-top: 130px }` | teclado 320 | el campo termina a 307,4 > 278 |
| El aviso dura 5400 ms | TC-118 | a los 5000 ms el aviso sigue |
| Entra el carácter 101 | TC-118 | `field text after the character 101` |
| El invisible pegado queda | TC-118 | `field text` `a` + U+200B |
| Guarda y repone el texto | TC-119 cerrar y abrir · atrás · adelante | conteos `2/2/0/0` al abrir |
| La app no se entera de `pageshow` | TC-119 `persisted` true y false | sigue `casa` |
| Vacía al volver a verse | control de P-6 | `field text` vacío |
| Recarga al volver a verse | control de P-6 | `the page was not loaded again` |
| Pide notificaciones · posición al escribir | TC-120 | `permissions asked` 4 |
| Pide almacenamiento persistente al abrir | TC-120 | `permissions asked the first time it opens` |
| Guarda en `localStorage` | TC-120 | `stored in the page` |
| Envía el texto con `fetch` | TC-120 | `requests that carry the typed text` |
| `placeholder` = `casa` | TC-120 | `no word shown in the field` |

Después de reordenar el comienzo de TC-120 solo repetí el daño de almacenamiento persistente y la referencia completa (24 en verde); los demás daños de TC-120 fallan en líneas que ese cambio no tocó.

**Medidas con el teclado (referencia, WebKit en Windows, L-010):** a 390 la rejilla termina a 409,4 px (límite 439); a 320 el campo termina a 177,4 px (límite 278).

## Resultados de la ejecución
- Pruebas del lote (última corrida, desde disco): **12 en verde (control) / 12 en rojo** de 24.
- Suite iPhone completa (520), con 8 procesos: 428 en verde, 27 omitidas (`test.fixme` de deuda que ya estaban en `colored-text.spec.ts`), 65 en rojo, casi todas por tiempo agotado, en 24,6 min.
- Las 65 repetidas con `--last-failed --workers=1` (L-076): **53 en verde y 12 en rojo, que son exactamente las mías**. El cambio de `field-helpers.ts` no rompe nada.
- Capturas F-008: 32 de 32 corren (pasan antes del código porque la pantalla no cambia; solo toman fotos). Las 6 de `f007-estado-3` siguen corriendo tras mover la constante.
- `npm run check`: en verde.
- Regresión: la CI (la verifica el Manager).
- Evidencia: no guardo capturas de este trabajo; el coder las corre a `_project/slices/VS-006/evidence/capturas/lote-1`.

## Capturas (plan §4, fila del lote 1)
| Estado | Nombre | Medidas (claro y oscuro) | Cantidad |
|---|---|---|---|
| 4 recién abierta | `f008-estado-4-recien-abierta-…` | 390 × 797, 320 × 548 | 4 |
| 5 con "casa" | `f008-estado-5-con-texto-…` | 390 × 797, 320 × 548 | 4 |
| 6 teclado (vacío, "casa", frase de 50) | `f008-estado-6-teclado-<slug>-…` | 390 × 449, 320 × 288 | 12 |
| 7 aviso ("casa", "ç", "sol") | `f008-estado-7-aviso-…` y `…-aviso-teclado-…` | 390 × 797, 320 × 548, 390 × 449, 320 × 288 | 8 |
| 9 angostos | `f008-estado-9-angosto-…` | 320 × 548, 360 × 733 | 4 |

Los estados 1, 2, 3 y 10 solo existen en el iPhone; el 8 se ve igual al 5 y el plan no lo pide.

## Fallos
Ningún defecto de la app: los 12 rojos son el rojo esperado.

## Preguntas para el usuario o el Manager
- El paquete cita el control de P-6 (TC-119) entre las que "pasan en el rojo", pero el plan P-3 dice que **todas** TC-118 a TC-120 abren la `start_url` y por eso fallan en este rojo. Seguí el plan. Recomiendo aceptarlo así: es control respecto al comportamiento (pasa sin código en cuanto existe la `start_url`) y muerde con dos daños.
- El WebKit de Playwright (iPhone) **no tiene** `Notification`, `navigator.mediaDevices` ni `PushManager`. TC-120 los crea como contadores, así que atrapa una app que los pida, pero que el iPhone real no muestre ningún permiso lo confirma TC-121. Recomiendo no agregar nada.
- Borrar `_project/slices/VS-006/evidence/capturas-tester-ensayo/` antes del commit (32 PNG de mi ensayo).

## Fallo sin explicar
Ninguno. Los 53 rojos de pruebas viejas con 8 procesos pasaron todos con 1 proceso (L-076).

## Lecciones propuestas
- La guarda del tester no deja escribir en el scratchpad: para cambiar de daño sin editar (L-114) sirve `--timeout=<número>` leído de `testInfo.timeout` — no pide variables de entorno ni archivos.
- Una referencia inyectada con `route` no la ve `context.request.get`; hay que envolverlo — el plan P-1 la describe solo con `page.route`.
- Un contexto creado dentro de una prueba hereda `isMobile` del iPhone: para pintar una imagen de tamaño exacto se pone `isMobile: false` — el primer PNG de referencia salió casi vacío.
- Los puntos de muestra de un dibujo van también en sus partes curvas: con los 5 del plan, tres barras sueltas pasaban.

## Autorrevisión
**Trabajo A — Rondas:** 2 · **Ronda 1:** 3 ❌ → (punto 9) mi daño del teclado a 320 era corto, 90 px no llegaba al límite: se midió y se subió a 130; (punto 7) en TC-120 un permiso pedido al abrir fallaba con la razón equivocada ("una llamada por cada una" daba 2): ahora se comprueba cero antes de probar los contadores; (punto 7) los rojos de conteo al abrir no tenían mensaje: se agregó · **Ronda 2:** 0 ❌

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | TC con su prueba | ✅ | Búsqueda de `TC-1`: 115 (2), 116, 117 (cabecera, disposición, teclado), 118, 119 (6), 120. Restricciones citadas: tabla "Cobertura" |
| 2 | Solo el lote | ✅ | `git status`: `captures.spec.ts`, `field-helpers.ts`, `home-screen.spec.ts` (y la carpeta de ensayo). Nada de F-009; no hace falta `*-later` |
| 3 | Aserciones sobre el contrato | ✅ | Plan P-1 a P-3 y §5.1; lo adicional, con su origen en la segunda tabla |
| 4 | Textos exactos y escapes | ✅ | `\u{00E7}`, `\u{200B}` en la prueba; `NOTICE_TEXT` sin cambios; búsqueda de invisibles literales: 0 (la "ç" literal solo en títulos y comentarios) |
| 5 | Rechazos | ✅ | "ç": `expectCleared` (texto exacto y `0/0/0/0`). 101: `expectRejected` (texto, cursor, conteos, sin aviso). Invisible: valor `a`, `1/0/0/0`, sin aviso |
| 6 | Bordes | ✅ | 100 y 101; 4999 y 5000 ms; vacío y 2 líneas; 390 y 320; invisible pegado y solo; atrás, adelante, cerrar, `pageshow` true y false. No reescribí pruebas viejas. Ningún borde sin resultado definido |
| 7 | Rojo por la razón correcta | ✅ | Corrida por grupos con `--grep`; tabla "Cobertura"; ningún error de importación |
| 8 | Nada pasa antes del código sin justificación | ✅ | 12 rojas; 12 en verde son los controles de disposición y teclado (protegen lo que ya existe y muerden con daño). Capturas: solo toman fotos |
| 9 | Prueba de las pruebas | ✅ | Referencia 24/24 en verde; tabla de daños |
| 10 | Medidas y transiciones | ✅ | Arriba: 8 px ± 0,5, no depende de la letra. Teclado: "≤ límite" con 10 px de reserva y las frases del plan. Aviso: reloj de Playwright. "Mientras abre" solo se comprueba con la grabación del iPhone (F-008 §5.10) |
| 11 | Cada variante con su corrida | ✅ | Disposición 4, teclado 8, TC-119 6 pruebas separadas |
| 12 | Capturas de los estados | ✅ | 32 de 32 corren; tabla "Capturas" |
| 13 | `npm run check` | ✅ | `tsc --noEmit` y `eslint .` sin errores, última corrida |
| 14 | Prueba del coder | ✅ | Sí en las 24: la referencia se armó solo con el plan §2.4 y las puso en verde. El margen de 12 px y los puntos extra los cumple el SVG del plan |
| 15 | Saboteador | ✅ | TC-115: letra gris, dibujo A o barras → puntos de muestra; 179 px o transparencia → tamaño y alfa. TC-116: `browser` o `start_url` a otra página → `display`, `start page`. TC-117: hora blanca fija → falta de `status-bar-style`; página bajo la hora → 55/28 px; algo que baje las fichas → ≤ 439. TC-118: aviso de 5,4 s → 5000 ms; 101 que entra → `expectRejected`. TC-119: texto guardado → conteos al abrir; vaciar al volver de otra app → control. TC-120: pedir un permiso, guardar o enviar → contadores, `expectNothingStored`, `expectOnlyTheApp` |

STATUS: DONE
