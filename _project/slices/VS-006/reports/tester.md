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

# Lote 2 - trabajo A — VS-006
**Fecha:** 2026-12-04

## Resumen
Escritas las pruebas del lote 2 (P-4 a P-6) completas: `app-server.ts`, `waitForOfflineCopy`, `expectNothingStored` con la regla de D-055, TC-025, 39 unitarias, 9 E2E (TC-122 a TC-126) y 12 capturas de F-009. Antes del código todo lo nuevo está en rojo, salvo TC-126 (control). Dos exigencias del plan no se pueden cumplir al pie de la letra (preguntas 1 y 2). No se escribió nada de TC-127, TC-128, tiempo ni borrado de copias.

## Cobertura
| Caso | Prueba (archivo) | Tipo | Restricción | Resultado (y razón del rojo) |
|---|---|---|---|---|
| TC-125 | `appFilesIn` (18) y `saveCopy` sin borrar (9) — `tests/unit/offline-copy.test.ts` | Unitaria | C-010 | Rojo: `Cannot find module '../../src/offlineCopy'`. Con sustitutos `undefined` (L-062): 27/27 `is not a function` o valor `undefined` |
| TC-122 | `pickOpening` reglas 1 y 2, sin tiempo (8) — unitaria | Unitaria | — | Rojo: igual que arriba, 8/8 |
| TC-123 | `pickOpening` regla 3, sin copia (4) — unitaria | Unitaria | — | Rojo: igual, 4/4 |
| TC-125 | "con internet": una sola copia `contapp-<16 hex>`, entradas = `/` + archivos que nombra la página, sin "casa" — `offline.spec.ts` | E2E | C-009, C-010 | Rojo: `waitForOfflineCopy` recibe `no active service worker` |
| TC-125 | `/sw.js` responde 200 y no tiene `import` (criterio de P-4) | E2E | C-010 | Rojo: misma razón |
| TC-125 | "casa" · sin conexión "sol" · al volver "luna": copia idéntica byte por byte, nada más guardado, ninguna petición con lo escrito | E2E | C-009, C-010 | Rojo: misma razón |
| TC-122 | Recargar sin conexión · página nueva sin conexión · segunda recarga (3 pruebas) | E2E | C-010, C-012, D-017 | 3 en rojo: misma razón |
| TC-123 | Nunca abierta y sin conexión; una apertura y ya abre | E2E | C-012 | Rojo: misma razón, en la segunda parte. La primera (no aparece la app) pasa antes del código: es lo que hace hoy el navegador |
| TC-124 | Todo el recorrido sin conexión, aviso a 4999 y 5000 ms | E2E | C-001, C-006, C-011, C-012, C-015, C-017, C-018, A-001, A-002, D-007 | Rojo: misma razón |
| TC-126 | La conexión se va y vuelve mientras se escribe | E2E | C-010, C-017 | **Control**: pasa en el rojo (plan P-6). Muerde con los daños de abajo |
| TC-025 | Prueba vieja: espera la copia antes de contar peticiones — `typing.spec.ts` | E2E | C-010 | Rojo: misma razón |

### Ayudas
- `field-helpers.ts`: `expectNothingStored` nueva (las 17 llamadas sin tocar), `readCopies`, `waitForOfflineCopy`.
- `app-server.ts`: completo según §5.3 (`down`, `silent`, `publishVersion`, `upstream`, `requests`). `silent`, `publishVersion` y `upstream` aún no los usa ninguna prueba (son del lote 3 y de P-9); se comprobaron con una sonda temporal ya retirada.

### Capturas (`captures.spec.ts`, 12 nuevas)
`f009-estado-1-sin-conexion-vacio`, `f009-estado-5-sin-conexion-pinguino` y `f009-estado-5-sin-conexion-aviso`, a 390 × 797 y 320 × 548, en claro y oscuro. Hoy 12/12 en rojo (`no active service worker`). Sus pasos posteriores se comprobaron dejando la red encendida y saltando la espera de la copia: 12/12 corren. **No** se corrieron con un ayudante y la red cortada a la vez; ese camino lo prueban las E2E. Las capturas de los lotes anteriores no cambian.

### Prueba de las pruebas (referencias temporales, ya retiradas)
- **Unitarias:** implementación limpia 39/39; 17 daños, todos en rojo: expresión demasiado suelta, repetidos y `/`, orden cambiado, huella sin UTF-8, nombre fijo, `has` en vez de mirar `/`, cabecera sin `charset`, `/` antes que los archivos, error tragado, copia nueva sin borrar, borrar todas, copia primero, aceptar respuesta no `ok`, solo 200, espera de 2500 ms por defecto, `Response.error` sin copia, `fromNetwork` falso sin copia.
- **E2E:** ayudante de referencia servido por `app-server.ts`: `offline.spec.ts` 9/9, TC-024 y TC-025 2/2.

| Daño | Atrapado por | Aserción |
|---|---|---|
| Escribe "Sin conexión" al recibir `offline` (plan, daño 1) | TC-126 | texto visible, tras perder la conexión |
| Manda el texto con `fetch` (plan, daño 2) | TC-126, TC-025 | peticiones con el texto / ninguna petición al escribir |
| Mensaje tardío (600 ms) al volver la conexión | TC-126 | texto visible un segundo después |
| Manda el texto en el cuerpo de un `POST` | TC-126 | peticiones |
| Recarga la página al volver la conexión | TC-126 | texto y conteos |
| Mensaje al abrir sin conexión | TC-122 | texto visible |
| Ayudante sin `fetch` | TC-122 (3), TC-123, TC-124 | `reload`/`goto`: `Failure when receiving data from the peer` |
| Copia solo con la página; copia sin la hoja de estilo | TC-122 | imágenes de las fichas |
| Copia sin el ícono | TC-125 con internet | lista de entradas |
| Guarda lo escrito como entrada nueva | TC-125 (2) | entrada 404 con internet; copia distinta sin conexión |
| Sobrescribe el manifiesto con lo escrito | TC-125 (2) | misma razón |
| Otra caché; entrada de otro sitio; `localStorage` | TC-125 con internet | las tres reglas de `expectNothingStored` |

## Resultados de la ejecución
- Pruebas anteriores: unitarias 628 en verde. `typing.spec.ts` + `home-screen.spec.ts`: 30 en verde y TC-025 en rojo. Las demás que llaman `expectNothingStored` (TC-055, TC-080, TC-098, TC-111, TC-113) en verde.
- Pruebas nuevas: unitarias 39 en rojo · `offline.spec.ts` 8 en rojo y 1 control en verde · capturas 12 en rojo.
- `npm run check`: un solo error, `TS2307: Cannot find module '../../src/offlineCopy'`. Como `typecheck` frena el `lint`, se sustituyó el import por declaraciones temporales: `tsc` y `eslint` sin errores; import restaurado.
- Regresión: la CI (la verifica el Manager).
- Evidencia: ninguna nueva en `evidence/`.

## Fallos
| # | Caso | Clasificación | Cómo reproducirlo | Evidencia |
|---|---|---|---|---|
| — | — | Ninguno (trabajo A) | — | — |

## Preguntas para el usuario o el Manager
1. **P-5 pide `typed: ["casa","sol"]` sin conexión: sería rojo para siempre.** La hoja de estilo construida contiene "sol" (`solid`). Quedó `typed: ["casa"]` más igualdad byte por byte con la copia tomada **antes de escribir nada**, que es más estricta: nada escrito pudo entrar. Recomendación: aceptar y corregir el plan.
2. **P-6 pide `server.requests` sin "ca" ni "sa": imposible.** Toda petición lleva `Safari` en `User-Agent`, así que "sa" siempre aparece. Quedó: ninguna petición con "casa" ni "sol", y además cada petición que llega al servidor es un `GET` sin cuerpo de `/`, `/sw.js` o un archivo que la página nombra (atrapa cualquier envío de "ca" o "sa"). Recomendación: aceptar y corregir el plan.
3. `expectNothingStored` busca `typed` también en la **dirección** de cada entrada, no solo en el cuerpo (§5.3). Es un poco más estricta. Recomendación: dejarla y anotarlo en §5.3.
4. Cortar el servidor no dispara nada en la página: las pruebas simulan `navigator.onLine` y los eventos `online`/`offline`. El modo avión real queda para TC-129 (iPhone).
5. Prueba añadida sobre el criterio "Terminado cuando" de P-4: `/sw.js` servido y sin `import`.
6. §5.2 no dice si un atributo como `data-src="/x"` cuenta en `appFilesIn`: no se probó. La página construida no depende de eso; recomendación: no definirlo.
7. Contra un ayudante de referencia solo se corrieron las llamadas viejas de TC-024 y TC-025. Las demás llamadas de `expectNothingStored` se verán con el código real (P-4, "Terminado cuando").
8. El ayudante en WebKit sobre Linux solo se comprueba en la CI: conviene mirarla en el primer envío del lote 2.

## Fallo sin explicar
Ninguno.

## Lecciones propuestas
- Antes de exigir que un texto **no** aparezca en archivos o peticiones, comprobar que la propia app no lo contiene; si es corto, usar igualdad byte por byte o una lista cerrada de peticiones — "sol" está en `solid` y "sa" en `Safari`.
- Un ayudante (service worker) de referencia se prueba sirviéndolo desde el servidor de prueba, no con `page.route` — así las pruebas y sus daños corren contra el mismo camino de red.
- En Vitest, la variante dañada se escoge con `--testTimeout=<número>` leído de la tarea, sin variables de entorno ni archivos nuevos (extiende la propuesta del lote 1 para Playwright).
- Una captura nueva que reutiliza comprobaciones de tamaño se corre antes de entregarla (saltando solo lo que aún no existe): a 320 px las imágenes miden 32, no 44, y el rojo de "sin copia" lo tapaba.

## Autorrevisión
**Trabajo A — Rondas:** 2 · **Ronda 1:** 2 ❌ → (punto 12) las capturas a 320 pedían imágenes de 44 px: 6 de 12 habrían quedado en rojo con el código correcto; ahora comprueban imagen y color sin tamaño; (punto 13) el `lint` no llegaba a correr y quedaba un tipo exportado sin uso: se verificó con declaraciones temporales y se quitó el `export` · **Ronda 2:** 0 ❌

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | TC con su prueba | ✅ | TC-122 a TC-126 en el nombre (tabla "Cobertura"); C-009 y C-010 en TC-125 |
| 2 | Solo el lote | ✅ | Búsqueda de `TC-127/128/129`: solo un comentario sobre las marcas del servidor. Sin pruebas de tiempo ni de borrado; no hace falta `*-later` |
| 3 | Aserciones sobre el contrato | ✅ | Plan P-4 a P-6, §5.2, §5.3; CA-70 a CA-73. Lo adicional o distinto: preguntas 1, 2, 3 y 5 |
| 4 | Textos exactos y escapes | ✅ | `\u{00FC}`, `\u{00E7}`, `\u{0663}`, `\u{200B}` en `offline.spec.ts`; aviso con `NOTICE_TEXT` sin cambios |
| 5 | Rechazos | ✅ | "ç": `expectCleared` (texto exacto y conteos en 0). 101 y "٣": `expectRejected` (texto y conteos iguales, sin aviso). Invisible: "a", `1/0/0/0` |
| 6 | Bordes | ✅ | Estados 200, 204, 299, 300, 404, 500; 59 999 y 60 000 ms; copia sin `/` y con `/`; fallo con y sin copia vieja; 100 y 101; 4999 y 5000 ms. TC-025: solo se agregó la espera; sigue exigiendo cero peticiones al escribir y ninguna con "casa". `expectNothingStored`: lo de antes sigue vacío, y la única excepción es una copia idéntica a lo servido |
| 7 | Rojo por la razón correcta | ✅ | E2E y capturas: `no active service worker`. Unitarias: módulo inexistente y, con sustitutos, 39/39 por separado (los 2 rechazos sin manejar de esa corrida son de los sustitutos) |
| 8 | Nada pasa antes del código sin justificación | ✅ | Única en verde: TC-126 (control, con daños). Las viejas en verde protegen lo que ya existe |
| 9 | Prueba de las pruebas | ✅ | Referencia en verde y tablas de daños |
| 10 | Medidas y transiciones | ✅ | No hay medidas nuevas. Aviso con reloj simulado; TC-126 mira cada momento y un segundo después |
| 11 | Cada variante con su corrida | ✅ | TC-122: 3 pruebas; TC-125: 3; capturas: 12 |
| 12 | Capturas de los estados | ✅ | Estados 1 y 5 (plan §4 fila 2), 12 archivos; salvedad en "Capturas" |
| 13 | `npm run check` | ✅ | Solo el `TS2307` del módulo que escribe el coder; con él sustituido, `tsc` y `eslint` limpios |
| 14 | Prueba del coder | ✅ | Sí: la referencia se armó con §2.4 y §5.2 y puso 9/9 y 39/39 en verde. Excepciones del plan resueltas en las preguntas 1 y 2 |
| 15 | Saboteador | ✅ | TC-122: copia incompleta o aviso de "sin conexión" → imágenes y texto visible. TC-123: ayudante que no abre la copia tras una sola apertura → recarga sin conexión. TC-124: app que sin conexión abre sin su código, o aviso con otro tiempo → conteos y 4999/5000. TC-125: guardar lo escrito, en la copia o fuera → byte por byte y reglas de guardado. TC-126: mensaje, recarga o envío al volver → texto visible, mismo documento, peticiones. TC-025: envío al escribir → cero peticiones |

STATUS: DONE

# Lote 3 - trabajo A — VS-006
**Fecha:** 2026-12-04

## Resumen
Escritas las pruebas del lote 3 (P-7 y P-8): 17 unitarias (TC-127, TC-128) y 6 E2E. Antes del código: **12 unitarias y 5 E2E en rojo**; 5 unitarias y 1 E2E (TC-128 (a)) son controles en verde. Con una referencia temporal las 56 unitarias y las 15 E2E de `offline.spec.ts` pasan, y cada daño probado se detecta. Agregado el `blur` de D-059 en las capturas. Sin commits; no toqué `src/`.

## Archivos tocados
| Archivo | Cambio |
|---|---|
| `tests/unit/offline-copy.test.ts` | + `NETWORK_WAIT_MS` en el import; 5 pruebas de borrado (P-8) y 12 de tiempo (P-7). Las 39 del lote 2 sin cambios |
| `tests/e2e/offline.spec.ts` | + TC-127 (2) y TC-128 (4). Las 9 anteriores sin cambios |
| `tests/e2e/captures.spec.ts` | D-059: `app.field.blur()` y `not.toBeFocused()` en el `reach` del estado 1 de `OFFLINE_STATES` |
| `_project/slices/VS-006/reports/tester.md` | Esta sección |

`tests/e2e/app-server.ts` tuvo la referencia temporal y quedó igual que antes (`git status` no lo muestra).

## Cobertura
| Caso | Prueba (archivo) | Tipo | Restricción | Resultado (y razón del rojo) |
|---|---|---|---|---|
| TC-127 | `NETWORK_WAIT_MS` es 2500 | Unitaria | A-003 | Rojo: recibe `undefined` |
| TC-127 | Con copia: nada a 2499 ms, la copia a 2500 · `ok` a 2501 ya es tarde · la red falla después de elegir la copia · límite de 100 ms (99 / 100) | Unitaria (4) | A-003 | Rojo: a la hora del límite la apertura sigue sin resolverse (no hay tiempo límite) |
| TC-127 | Sin copia: sigue esperando y entrega lo que dé la red (`ok`, 500 o error) | Unitaria (3) | A-003 | Rojo: `the copy looked for when the limit passed` (nunca se busca la copia) |
| TC-127 | Controles: `ok` a 2499 · falla a 100 · 500 a 100 · sin copia, falla a 100 | Unitaria (4) | — | **Pasan** (reglas 1 a 3, ya existen) |
| TC-127 | Red callada, recargar | E2E | A-003, C-012 | Rojo: `page.reload: Timeout 10000ms`, la pantalla nunca llega |
| TC-127 | Red callada, página nueva | E2E | A-003, C-012 | Rojo: `page.goto: Timeout 10000ms` |
| TC-128 | Se borra la vieja solo después del `/` nuevo · todas las demás · las que no empiezan por `contapp-` quedan · A, B, C y otra vez A | Unitaria (4) | C-017 | Rojo: la copia vieja sigue en la lista de cachés |
| TC-128 | Control: si falla un archivo de la nueva, queda solo la vieja, entera | Unitaria | C-017 | **Pasa** |
| TC-128 | Control (a): publicar con la app abierta no cambia nada; sin haberla abierto, sin conexión abre la 1 | E2E | C-010, C-017 | **Pasa** |
| TC-128 | (b) y (c): versión 2 completa con internet, copia única de la 2, y sin conexión | E2E | C-010, C-017 | Rojo: (b) pasa las marcas y se agota `waitForOfflineCopy`: `the / of the copy does not name /assets/v2-index-….js` |
| TC-128 | Publicar la 2 y volver a la 1 | E2E | C-017 | Rojo: misma razón |
| TC-128 | Después de abrir la 2, red callada → 2 completa | E2E | C-017, A-003 | Rojo: misma razón |

Los rojos son los del "Rojo de verdad" del plan. (c) "abre la versión 1" no se alcanza porque la prueba se detiene antes, en (b).

### Lo que las pruebas fijan además del texto del paso (todo del contrato)
| Aserción | Origen |
|---|---|
| TC-127: la pantalla no aparece antes de **2400 ms** (comprueba que el ayudante pasa 2500, no un número menor) | Plan §2.4 punto 4 y §5.2, regla 4 |
| TC-127: segunda variante con página nueva | CA-74, "el usuario abre la app" |
| Sin copia, la copia se busca al pasar el límite | §5.2, regla 2 |
| TC-128 (a): sin haber abierto la 2, sin conexión abre la 1 | CA-75, "la última versión que abrió con internet" |
| Volver de la 2 a la 1 | CA-75 y P-10, punto 13 |
| Copia única con nombre por huella, entradas exactas | §5.2 |
| Después de abrir la 2, red callada | CA-74 con CA-75 |

## Prueba de las pruebas (referencia temporal, ya retirada)
Referencia: `pickOpening` y `saveCopy` locales en la unitaria; para las E2E, un `/sw.js` servido por `app-server.ts`. El daño se escogía con `--testTimeout` / `--timeout`. Búsqueda de `TEMP|REF_` en `tests/`: nada.

| Daño | Rojo observado |
|---|---|
| Ignora `waitMs` | 7 unitarias de TC-127 |
| 2500 fijo aunque se pida otro | límite de 100 ms |
| 2500 también sin `waitMs` | TC-122 "sin tiempo límite" |
| Ante falla o 500 espera el límite | controles de 100 ms (3) |
| Límite de 2501 | 4 unitarias (2500 ms) |
| Sin copia, al límite da error propio | 5 unitarias |
| Lee la copia desde el principio | 7 unitarias ("copy read") |
| Deja un rechazo suelto | Vitest: `Unhandled Rejection`, salida 1 |
| Borra antes de `addAll` | orden, y las 2 de "falla: queda la vieja" |
| Borra también lo que no es `contapp-` · usa "contiene" en vez de "empieza por" | prueba de cachés ajenas |
| Borra solo la primera | "todas las demás" |
| Se borra a sí misma | 10 unitarias |
| Borra antes de poner `/` | orden del registro |
| E2E: el ayudante espera 0 | TC-127 ×2: 118 y 133 ms, esperado ≥ 2400 |
| E2E: espera 4000 | TC-127 ×2: 4138 y 4114 ms, esperado ≤ 3500 |
| E2E: archivos primero por la red | TC-127 ×2: la app no termina de cargar |
| E2E: no borra la copia vieja | TC-128 ×3: `copies of the app: 2` |
| E2E: abre primero la copia | TC-128 ×3: marcas en 1, esperado 2 |
| E2E: solo cambia `/` en la copia vieja (mezcla) | TC-128 ×3: nombre de la caché; red callada, la app no carga |
| E2E: la página recarga sola al ver versión nueva (daño del plan) | TC-128 (a): campo `""`, esperado "casa" |
| E2E: guarda la versión nueva sin haberla abierto | TC-128 (a): sin conexión marcas en 2, esperado 1 |

## Capturas
- **Se espera que cambien respecto al lote 2 (4):** `f009-estado-1-sin-conexion-vacio-` `390x797-claro`, `390x797-oscuro`, `320x548-claro`, `320x548-oscuro` (D-059: ahora sin foco).
- **Deben salir iguales por hash (L-095):** las 8 `f009-estado-5-…` y todas las de F-008 y anteriores.
- Corrí las 12 `f009-…` sin `--output` (van a `test-results/`): 12 de 12 en verde. Miré una del estado 1 (390 claro): campo sin foco. **No comparé hashes.**
- El lote 3 no agrega pantallas; los estados 2 y 6 de F-009 §5.1 no tienen dibujo propio.

## Resultados de la ejecución
- `offline-copy.test.ts`: 44 en verde / 12 en rojo (56). `npm run test:unit`: 672 en verde / 12 en rojo (las mías).
- `offline.spec.ts` (iPhone): 10 en verde (9 del lote 2 y TC-128 (a)) / 5 en rojo (15).
- Con la referencia: 56 de 56 y 15 de 15.
- `npm run check`: en rojo solo por lo que escribe el coder (`TS2305` `NETWORK_WAIT_MS` y `TS2554` ×10 por el tercer parámetro). Con declaraciones temporales, `tsc` y `eslint` sin errores; import restaurado.
- La E2E completa no la corrí (el paquete pide solo las del lote). Regresión: la CI (la verifica el Manager).
- Evidencia: ninguna nueva en `evidence/`.

## Fallos
Ningún defecto de la app: los rojos son el rojo esperado.

## Preguntas para el Manager
1. **¿Una versión que cambia solo el manifiesto o el ícono, con la misma página?** Ni F-009 ni TC-128 lo dicen: hablan de "versión nueva", y en la prueba el manifiesto y el ícono son iguales en las dos versiones (§5.3). Por lo que fija el plan (nombre de la copia = huella del HTML; `saveCopy` no hace nada si ya tiene `/`; los demás archivos salen primero de la copia), el celular **seguiría con el manifiesto y el ícono viejos, incluso con internet**, hasta que cambie la página. En la pantalla de la app no se nota, y el ícono ya agregado a inicio conserva su nombre y dibujo (`VS-006.md` §3). Recomendación: no exigirlo en esta slice y anotarlo como borde que espera (o deuda) con disparador "cambiar el ícono o el manifiesto". Falta que lo decida el usuario. No escribí prueba.
2. **¿R-5 (`ok`, `basic`, misma dirección) vale también para la primera copia?** F-009 no lo menciona (CA-72 solo pide archivos de la dirección de la app). El plan pone las tres condiciones solo al guardar después de abrir con la red (§2.4 y P-8); al instalarse dice "pide `/`… Si falla, no se instala", y `saveCopy` recibe solo el texto, así que nada del contrato impide guardar como `/` una página de error o de un portal que no nombre archivos. Recomendación: exigir las mismas condiciones al instalarse y escribirlo en §2.4; revisarlo en breaker-code (para probarlo en E2E haría falta un modo "responde con error" en el servidor de prueba, §5.3). No escribí prueba.
3. **Borde sin definir que encontré: borrado interrumpido.** Si el iPhone detiene el ayudante entre poner el `/` nuevo y borrar la copia vieja, quedan dos; en la siguiente apertura `saveCopy` "no hace nada" porque la nueva ya tiene `/` (§5.2), y sin conexión podría abrir la vieja, contra CA-75. Recomendación: que, cuando la copia ya tiene `/`, no pida archivos pero **sí** borre las demás; se prueba con una unitaria. No la escribí porque cambia el contrato.
4. La cota inferior de 2400 ms de TC-127 no está en el texto del caso. Recomendación: dejarla; sin ella nada comprueba cuánto espera el ayudante.
5. TC-127 mide tiempo real (hay 1 s entre 2500 y 3500): mirarla en la CI (R-6, L-076).

## Fallo sin explicar
Ninguno.

## Lecciones propuestas
- Un daño en una referencia de ayudante que depende de peticiones de la página queda mudo en la primera apertura (sin `clients.claim()` el ayudante aún no la controla): cada daño se ve en rojo antes de contarlo — el de "guardar sin abrir" pasó en verde la primera vez.
- Una prueba de "abre en N s o menos" lleva también la cota inferior que fija el plan: la superior sola deja pasar un tiempo límite de cero.

## Autorrevisión
**Trabajo A — Rondas:** 2 · **Ronda 1:** 2 ❌ → (punto 15) mi daño "guarda sin haber abierto" no actuaba y TC-128 (a) pasaba: se corrigió la referencia y se vio el rojo; (punto 13) el `lint` no corría por los errores de tipo: se verificó con declaraciones temporales · **Ronda 2:** 0 ❌

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | TC con su prueba | ✅ | TC-127: 12 unitarias y 2 E2E; TC-128: 5 unitarias y 4 E2E. C-010 y C-017 en TC-128; A-003 en TC-127 |
| 2 | Solo el lote | ✅ | Nada de P-9 ni P-10; no hace falta `*-later`. `git status`: 3 archivos de pruebas y este reporte |
| 3 | Aserciones sobre el contrato | ✅ | CA-74, CA-75, §2.4, §5.2, §5.3; lo adicional, en su tabla |
| 4 | Textos exactos y escapes | ✅ | Las pruebas nuevas no usan textos ni caracteres especiales nuevos; los `\u{…}` anteriores siguen (búsqueda en `offline.spec.ts`) |
| 5 | Rechazos | ✅ | No hay rechazos de entrada en el lote. "No cambia nada" (TC-128 (a)): texto, colores, conteos, marcas y mismo documento |
| 6 | Bordes | ✅ | 99/100, 2499/2500/2501 ms; con y sin copia; `ok`, 500 y error, antes y después del límite; nombres parecidos a `contapp-`; ida y vuelta de versión. Sin resultado definido: preguntas 1 a 3. No reescribí pruebas viejas |
| 7 | Rojo por la razón correcta | ✅ | Tabla "Cobertura"; aserciones leídas en las dos rondas; ningún error de importación |
| 8 | Nada pasa antes del código sin justificación | ✅ | En verde: 5 unitarias y TC-128 (a), controles; cada uno con su daño en rojo |
| 9 | Prueba de las pruebas | ✅ | No hay valores de pantalla; igual se hizo: referencia en verde y tabla de daños |
| 10 | Medidas y transiciones | ✅ | Tiempo: borde exacto con reloj falso; en E2E, cotas 2400 y 3500. Transición de versión: marcas y nombres `v2-` |
| 11 | Cada variante con su corrida | ✅ | TC-127: recargar y página nueva; TC-128: (a), (b)+(c), vuelta atrás, red callada |
| 12 | Capturas | ✅ | El lote no cambia pantallas; D-059 aplicado, 12 `f009` corren |
| 13 | `npm run check` | ✅ | Solo errores por el código que falta; con él declarado, limpio |
| 14 | Prueba del coder | ✅ | Sí: la referencia se armó con §2.4 y §5.2 y dejó 56/56 y 15/15 |
| 15 | Saboteador | ✅ | TC-127: ayudante que no pasa el límite, lo pone en 0 o en 4 s, o pide los archivos por la red → reloj falso, cotas, carga. TC-128: abre la copia primero → marcas; no borra o mezcla → cachés; recarga sola o guarda sin abrir → (a); borra antes de completar → orden y "queda la vieja"; borra cachés ajenas → nombres |

STATUS: DONE

# Lote 4 - trabajo A — VS-006
**Fecha:** 2026-12-04

## Resumen
Amplié `published.spec.ts` (P-9): TC-115 (2 pruebas) y TC-116 publicadas, y TC-122 "sin conexión, publicada" a través de `startAppServer({ upstream })`; `EVIDENCE` pasa a VS-006. **No corrí nada contra Vercel: mi guarda bloquea `E2E_BASE_URL=… npm run test:published`.** El rojo y el verde publicados los corre el Manager (comandos abajo). Ensayé contra la construcción local de HEAD `79f703d`: 23 de 23 en verde, y cada daño probado en rojo.

## Archivos tocados
| Archivo | Cambio |
|---|---|
| `tests/e2e/published.spec.ts` | `EVIDENCE` → `_project/slices/VS-006/evidence/published`; 4 pruebas nuevas al final y sus ayudas; imports. Las 19 anteriores y sus 8 llamadas de `expectNothingStored`, sin cambios |
| `_project/slices/VS-006/reports/tester.md` | Esta sección |

`app-server.ts` tuvo un arnés temporal de daños y quedó igual que en HEAD. Búsqueda de `TEMP|DAMAGE|ensayo|localhost:4173` en `tests/`: nada. `git status --porcelain --untracked-files=all`: solo `published.spec.ts` (antes de escribir este reporte); `_project/slices/VS-005/evidence/published/` sin cambios; no se creó `VS-006/evidence/published/`.

## Para el Manager: comandos que faltan (Git Bash, en la carpeta de la rama)
**1. Rojo, preview del último commit del lote 1:**
`E2E_BASE_URL=https://contapp-fsr9zq18y-jdrodriguez1000-8207s-projects.vercel.app npm run test:published -- --global-timeout=600000`

Esperado: **22 en verde y 1 en rojo** (inferido del ensayo local; no corrido contra esa dirección).
- Rojo: TC-122 sin conexión. **La primera aserción que cae es `waitForOfflineCopy`: `Received: "no active service worker"`** (es el orden del plan: abrir → esperar la copia → cortar → recargar). La razón que escribe P-9, "la recarga sin conexión no abre", la comprobé en local sin ayudante y quitando por un momento esa espera: `page.reload: Failure when receiving data from the peer`.
- TC-115 (×2) y TC-116 publicadas **deben pasar ahí: son control** (L-094), porque el lote 1 ya publicaba ícono y manifiesto. Sus daños, abajo.
- **Después, borrar `_project/slices/VS-006/evidence/published/`** (L-050): las pruebas en verde de esa corrida también guardan capturas.

**2. Control con ayudante, preview estable de la rama (`79f703d`):**
`E2E_BASE_URL=https://contapp-git-feature-vs-00-9c11c6-jdrodriguez1000-8207s-projects.vercel.app npm run test:published -- --global-timeout=600000`

Esperado: 23 en verde. El verde que cuenta como evidencia es el de la preview del **commit que se va a aceptar** (la dirección estable se mueve con cada subida: L-026, L-089). Si TC-055 o una de "nada guardado" falla, mirar primero la barra de Vercel (L-048, L-054).

## Cobertura
| Caso | Prueba (`published.spec.ts`) | Tipo | Restricción | Resultado (ensayo local) y rojo |
|---|---|---|---|---|
| TC-115 | Nombre en el manifiesto publicado, pestaña y pantalla | E2E publicada | C-010, C-013 | Verde. Control: rojo con el daño del nombre |
| TC-115 | Ícono descargado: PNG 180 × 180, opaco, dibujo y margen (píxeles leídos, L-049) | E2E publicada | C-010 | Verde. Control: rojo con el daño de tamaño y el del dibujo |
| TC-116 | `standalone`, `start_url` y `scope`; la página de inicio abre recién abierta, con las 4 imágenes pintadas; captura `tc-116-al-abrir.png` | E2E publicada | C-012 | Verde. Control: rojo con los daños de `display` y del nombre |
| TC-122 | Sin conexión: abrir por el servidor, copia, cortar, recargar, 4 imágenes pintadas, "casa" `2/2/0/0`; captura `tc-122-sin-conexion.png` | E2E publicada | C-010, C-012 | Verde. Sin ayudante: rojo (arriba) |

### Lo que las pruebas fijan además del texto de P-9 (todo del contrato)
| Aserción | Origen |
|---|---|
| TC-115/TC-116: las mismas de `home-screen.spec.ts` (manifiesto entero, 12 puntos, margen de 12 px) | P-9 "como en `home-screen.spec.ts`"; §5.1; F-008 §5.1 |
| La página de inicio responde 200 y sin redirección | §5.1 (`start_url` = `/`) |
| TC-122: la pantalla completa también se comprueba antes de cortar | F-009 §5.1, estado 1 |
| TC-122: tras `down`, `context.request.get` (sin ayudante) debe fallar | §5.3, `setNetwork("down")`; prueba que el corte es real |
| TC-122: "casa" pintada `CVCV` y sin aviso | §5.1 y §5.3 (`expectState`) |

## Prueba de las pruebas (arnés temporal, ya retirado)
`baseURL` y `E2E_BASE_URL` apuntaban a `localhost` (construcción local; nunca una dirección publicada); para los daños, a un `startAppServer` intermedio que alteraba la respuesta. Capturas del ensayo en `test-results/`. El daño se escogía con `--timeout`.

| Daño | Rojo observado |
|---|---|
| `/sw.js` da 404 (estado del lote 1) | TC-122: `no active service worker` |
| Lo mismo, sin la espera de la copia | TC-122: `page.reload: Failure when receiving data from the peer` |
| Ayudante que copia solo `/` | TC-122: tras recargar sin conexión, `empty pixels left in the image of vowel` |
| `display: "browser"` | TC-116: `display of the manifest` |
| `name: "Contapp "` | TC-115 `name of the manifest`; TC-116 `the whole manifest` |
| Ícono de 1 × 1 | TC-115: `size of the icon` |
| Ícono de 180 × 180 de un solo color | TC-115: 8 `points of the drawing with another color` |

## Resultados de la ejecución
- Ensayo local (`npx playwright test --project=published --global-timeout=600000`): 23 de 23 en verde, dos veces (la primera a través del intermedio sin daño; la segunda directa).
- Contra Vercel: **no corrido** (guarda).
- `npm run check`: en verde con los archivos finales. `--list`: 23 pruebas.
- E2E local (`iphone`) y unitarias: no las corrí; no cambié sus archivos. Regresión: la CI.
- Evidencia: ninguna nueva en `evidence/`. Miré la captura del ensayo de TC-122: pantalla completa con "casa" y 2/2/0/0.
- Procesos: todas mis corridas fueron en primer plano y terminaron solas; mi guarda no me deja listar procesos, así que **no verifiqué** que no quede ninguno.

## Fallos
Ningún defecto de la app.

## Preguntas para el usuario o el Manager
1. Correr los dos comandos de arriba. El ensayo local no cubre lo propio de Vercel (cabeceras que pasan por el modo `upstream`, barra de herramientas): eso solo lo dice la corrida publicada.
2. El rojo de TC-122 se detiene en la espera de la copia, no en la recarga. Recomendación: aceptarlo (es el orden que fija P-9 y la razón de fondo es la misma: no hay ayudante); no relajar ni reordenar la prueba.
3. `published.spec.ts` repite ahora las ayudas del manifiesto y del ícono de `home-screen.spec.ts` (~90 líneas): P-9 solo pide ampliar ese archivo y un `.spec.ts` no puede importar otro. Recomendación: sumarlo al "lote de mantenimiento de pruebas" (con DT-017, DT-019, DT-020 y DT-022) para llevarlas a un archivo de ayudas.

## Fallo sin explicar
Ninguno.

## Lecciones propuestas
- Un daño al ayudante en una prueba de punta a punta tiene que estar activo **desde la primera carga**: mi primer arnés lo activó después de que el ayudante real se instalara y la prueba pasó en verde.
- El paso que manda un rojo contra una versión publicada debe dar el comando a quien su guarda se lo permite: la del tester no deja anteponer `E2E_BASE_URL`.

## Autorrevisión
**Trabajo A — Rondas:** 2 · **Ronda 1:** 2 ❌ → (puntos 9 y 15) mi daño "sin ayudante, sin espera" no actuaba desde la primera carga y pasó en verde: se corrigió el arnés y se vio el rojo; (punto 7) el rojo contra Vercel no lo puedo correr · **Ronda 2:** 2 ❌ (puntos 7 y 8, dependen del Manager: pregunta 1). En la ronda 2 releí desde el disco y volví a correr las 23, `check` y `--list`; los daños no los repetí, porque la lógica de las pruebas no cambió desde que se vieron en rojo.

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | TC con su prueba | ✅ | `--list`: TC-115 (2), TC-116, TC-122 publicadas; C-010 y C-012 en ellas |
| 2 | Solo el lote | ✅ | Solo P-9; P-10 sin tocar; no hace falta `*-later` |
| 3 | Aserciones sobre el contrato | ✅ | P-9, §5.1, §5.3; lo adicional, en su tabla |
| 4 | Textos exactos y escapes | ✅ | `APP_NAME` y `CLEAR_BUTTON_TEXT` importados; sin caracteres especiales nuevos que se tecleen; `\u{…}` existentes sin tocar |
| 5 | Rechazos | ✅ | No aplica: el lote no tiene rechazos de entrada |
| 6 | Bordes | ✅ | Sin bordes nuevos en P-9; no reescribí pruebas viejas |
| 7 | Rojo por la razón correcta | ❌ (Manager) | Aserciones leídas en el ensayo local; **no corrido contra la preview del lote 1** |
| 8 | Nada pasa antes del código sin justificación | ❌ (Manager) | TC-115 y TC-116 son control justificado, con daño en rojo; falta ver el 22 / 1 en la preview |
| 9 | Prueba de las pruebas | ✅ | Referencia (construcción real) en verde y tabla de 7 daños en rojo |
| 10 | Medidas y transiciones | ✅ | No aplica: sin medidas de posición ni transiciones nuevas |
| 11 | Cada variante con su corrida | ✅ | Nombre, ícono, pantalla completa y sin conexión, cada una en su prueba |
| 12 | Capturas | ✅ | No aplica: ninguna pantalla cambia; las dos publicadas las guarda la corrida verde |
| 13 | `npm run check` | ✅ | `tsc` y `eslint` sin errores con los archivos finales |
| 14 | Prueba del coder | ✅ | No hay código en el lote; las 4 pasan con la app tal como está en HEAD |
| 15 | Saboteador | ✅ | TC-115: nombre con un espacio, ícono pequeño o sin dibujo → nombre, tamaño, puntos. TC-116: se abre en Safari → `display`. TC-122: sin ayudante → copia y recarga; copia incompleta → imágenes; corte falso → `the network is cut` (este último sin daño corrido) |

STATUS: DONE
