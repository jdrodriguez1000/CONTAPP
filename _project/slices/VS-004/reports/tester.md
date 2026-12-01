# Lote 1 - trabajo A
**Slice:** VS-004 · **Pasos:** P-1, P-2, P-3 · **Fecha:** 2026-12-01

## Resumen
Escribí las pruebas de aceptación del lote 1 y reescribí las viejas de plan §7 marcadas "lote 1". El rojo es de **171 unitarias** y **77 E2E**, y todos fallan porque el borrado (o `hasForeignLetter`) todavía no existe. Lo que queda en verde son controles o comportamiento que no cambia. No leí `src/`, no hice commits y no hay archivos `*-later`.

**Archivos**
- Nuevos: `tests/unit/notice.test.ts` y `tests/e2e/notice.spec.ts`.
- `tests/e2e/field-helpers.ts`: `expectCleared` (sin aviso todavía) y `expectEntered`. También quedan aquí, compartidos (L-042), `HISTORY_WAYS`, `History`, `CASA_WRITTEN`, `written` y `expectColorsOfTheText`, que antes estaban copiados o sueltos en `round1.spec.ts` y `colored-text.spec.ts`.
- Reescritos: `foreign-letters.spec.ts`, `round1.spec.ts`, `colored-text.spec.ts`, `group-look.spec.ts` (TC-054), `max-length.spec.ts` (TC-022) y `tests/unit/round1.test.ts`.
- `captures.spec.ts`: quité los estados 7 y 7b de VS-003. Las 52 capturas pasan.
- `round1.spec.ts` (plan §7): las pruebas de TC-044 con letra ajena pasaron a TC-095 en `notice.spec.ts`. Allí queda solo el control de deshacer sin la app.
- `max-length.spec.ts`: la prueba vieja se partió en dos. TC-097 cubre "la letra ajena borra aunque no quepa". TC-022 conserva "lo rechazado **en silencio** no ocupa lugar", con ٣ e invisibles, para no perder esa cobertura de A-001.

**Para el lote 2:** después de un borrado, ninguna prueba llama `expectState`, `expectNoNotice` ni `expectRejected` mientras el aviso seguiría a la vista; usan `expectEntered`. TC-096 sí llama `expectNoNotice` **durante** la composición (CA-45).

## Cobertura
| Caso | Prueba (archivo) | Tipo | Restricción | Resultado y razón del rojo |
|---|---|---|---|---|
| TC-085 (`hasForeignLetter`) | `notice.test.ts` | Unitaria | C-011, C-014, C-015, D-018 | 142 rojos: `TypeError: hasForeignLetter is not a function`, uno por fila |
| TC-085 (`applyInput`, incluye DT-011 a) | `notice.test.ts` | Unitaria | C-011, C-012, A-001 | 10 rojos: `toStrictEqual` recibe el texto viejo o no trae `notice`. 4 controles de silencio en verde |
| TC-086 sin mensaje | `notice.spec.ts` | E2E | C-011, C-012, C-017 | Rojo: queda `casa`, `CVCV`, 2/2/0/0 |
| TC-087 | `notice.spec.ts` (3 posiciones × 13 letras) | E2E | C-011, C-012 | 3 rojos: queda `casa`. El control del campo vacío está en verde |
| TC-088 | `notice.spec.ts` | E2E | C-011, C-017 | 9 rojos. 8 son `everything cleared`: queda `casa` o lo que hoy deja entrar. 1 es `texts the app wrote`: hoy escribe `cafaadesa` |
| TC-089 | `notice.spec.ts` (14) | E2E | C-015, D-007, D-018, A-001 | **Controles, 14 en verde** |
| TC-090 | `notice.spec.ts` | E2E | C-011, C-014 | 3 rojos. Los controles "á" y "ñ" en dos piezas están en verde |
| TC-095 (escribir y pegar) | `notice.spec.ts` (2 formas × 2 entradas × 3 secuencias) | E2E | C-011, C-017 | 12 rojos: todos se detienen en `expectCleared`, antes de deshacer. La parte de deshacer se probó con la referencia (ver abajo) |
| TC-096 | `notice.spec.ts` | E2E | C-011, C-014 | 1 rojo: al terminar la composición queda `casa`. El control de "ü" está en verde |
| TC-097 | `notice.spec.ts` (4) y `max-length.spec.ts` (1) | E2E | A-001, C-011, D-007 | 5 rojos: quedan 100 "a", o 99 "a" más "b" |
| TC-016 a TC-018, TC-029, TC-041 | `foreign-letters.spec.ts` | E2E | C-011, C-014 | 11 rojos `everything cleared`. TC-016 (campo vacío) es control y está en verde |
| TC-045 a TC-047 | `round1.spec.ts` | E2E | C-011, C-015 | 16 rojos `everything cleared`. En verde los silencios: ٣ + tecla (2), U+0600 y "ban" + ٣ |
| TC-045 a TC-049 | `tests/unit/round1.test.ts` | Unitaria | C-011, C-014, C-015 | 19 rojos de `toStrictEqual` |
| TC-072, TC-076, TC-083 (ç) | `colored-text.spec.ts` | E2E | C-011, C-017 | 15 rojos: 14 `everything cleared` y 1 `when it ends` |
| TC-054 | `group-look.spec.ts` | E2E | C-011, C-012 | 1 rojo `everything cleared` |

## Resultados de la ejecución
- **Unitarias (`npm run test:unit`):** 171 rojos y 446 verdes (617). Los rojos están solo en mis dos archivos (152 + 19). Las del coder y las demás mías están en verde.
- **E2E `iphone`, primera corrida (2 procesos):** **77 rojos, 292 verdes y 27 saltados** (`fixme` de DT-023) en 4,7 min. Leí la razón de los 77 y ninguno es por tiempo.
- **E2E `iphone`, ronda 2:** 86 rojos, 283 verdes y 27 saltados en 13,1 min. Son los mismos 77 más 9 `Test timeout of 20000ms exceeded` del barrido `BRK-U-1`, que no toqué. Fijé 20 s, menos que los 30 normales, y corrí las unitarias y `check` al mismo tiempo. Con `--workers=1` y el tiempo normal: **12 pasan y 2 son `fixme`** (L-076).
- **Capturas:** 52 de 52 pasan. No generé evidencia: es trabajo A y está en rojo.
- **`npm run check`:** en disco hay **un solo error**, el esperado (`notice.test.ts(4,22): TS2305 … no exported member 'hasForeignLetter'`). Con la constante temporal de L-062, tipos y lint están en verde. La corrí en las dos rondas y la retiré.
- Regresión: la CI (la verifica el Manager).

### Prueba de las pruebas (L-045)
Inyecté en `openApp` un script **temporal**, escrito desde el plan §5.2. Ya está retirado: una búsqueda de `TEMP-|PROOF` no encuentra nada.

| Corrida | Resultado |
|---|---|
| Referencia que borra, **sin** invalidar el historial (`notice`, `foreign-letters`, `round1`, `max-length`) | 132 verdes y 7 rojos. 6 de TC-095 con `"casacasa"` o `"faadefaade" is a text somebody wrote`: **detecta** la app que borra sin marcar el historial como viejo. El 7.º (TC-035) fue un error de mi referencia con ª y º |
| Referencia corregida y con el historial bloqueado | **139 de 139** en esos 4 archivos. `colored-text` y `group-look`: **169 verdes y 27 saltados** |
| Daño: borra también en los silencios | 12 de 14 de TC-089 en rojo (`field text`) |
| Daño: borra componiendo, en el carácter 101 y con ´ ¨ \` ^ | Rojos TC-096 ç (`cursor while composing`), TC-083 ç (`composing the ç`) y los 2 TC-089 que faltaban |
| Daño: juzga las dos piezas por separado | Rojos los controles "á" y "ñ" de TC-090 y el de "ü" de TC-096 |

La referencia actúa antes que la app. Por eso **no** comprueba el arreglo de `applyChange` de P-3; para ese arreglo el rojo son las pruebas de "seleccionar TODO".

## Fallos
Ninguno clasificable: es trabajo A.

## Preguntas para el usuario o el Manager
Ninguna bloquea.

1. **Plan §5.2, redacción:** la definición en prosa dice "tiene una letra (`\p{L}`) y no es exactamente una letra del español". Leída al pie de la letra, **ª y º** pedirían aviso, porque son `\p{L}`. La tabla del mismo §5.2 dice que **no** (C-015). Mis pruebas siguen la tabla. Mi referencia literal falló en TC-035. **Recomiendo** decirle al coder que mande la tabla y que reutilice la condición de hoy (plan §2.3, punto 1), y aclarar la frase.
2. **Plan §7, fila `tests/unit/colored-text-pending.test.ts:38`:** esa línea es una prueba de `findPending` y no pasa por el filtro. **No la cambié** y sigue en verde. El caso "a" + ç + tecla + "b" que describe la fila está en `tests/unit/round1.test.ts`, y ese sí lo reescribí.
3. **Atajo de deshacer:** el plan P-2 dice `Meta+z`. Usé `ControlOrMeta+z`, como TC-044, porque `Meta+z` no deshace en Windows ni en Linux (CI) y la prueba no probaría nada.
4. **TC-095, qué queda tras deshacer:** CA-44 no exige que el campo siga vacío; R-7 lo da como efecto esperado. Tras escribir "ç" acepto `""` o cualquier prefijo de "casa", con sus colores y conteos. Tras pegar "façade" acepto solo `""`. En L-072, que deshacer sí cambia el texto en este navegador lo prueban los controles de TC-044 y TC-076, y la primera corrida de la referencia.
5. **Selección después de un rechazo silencioso con todo seleccionado:** el plan no la define y no la comprobé. Sí comprobé que "casa" se queda (CA-37).
6. **Control que agregué:** "seleccionar TODO y pegar ٣ o un invisible deja casa" (CA-37). Protege que el arreglo de `applyChange` no convierta ese silencio en borrado.
7. **Antes del commit en rojo (Manager):**
   - Correr `npx knip` (L-058); mi guarda no lo permite. Revisé a mano y quité el `export` de un tipo que nadie importaba.
   - Revisar el puerto 4173 (L-067); tampoco pude. Los rojos coinciden con el comportamiento de hoy.
   - `npm run check` quedará en rojo, por ese único error, hasta que exista `hasForeignLetter`.

## Fallo sin explicar
Ninguno. Los 9 tiempos agotados de la ronda 2 se confirmaron como carga del equipo: con `--workers=1` pasan.

## Lecciones propuestas
- **Un script inyectado antes de la app sirve de implementación de referencia para pasos de comportamiento, no solo de estilos.** Un `input` en fase de captura permite ver en verde las pruebas sin leer `src/`. De paso encontró la contradicción de ª y º en el plan y demostró que TC-095 detecta un historial sin invalidar.
- **La herramienta de edición convierte `\uXXXX` en el carácter real; la forma `\u{…}` se conserva.** Pasó en el script temporal. Conviene usar siempre `\u{…}` y buscar caracteres invisibles después de editar.

## Autorrevisión
**Trabajo A — Rondas:** 2 · **Ronda 1:** 1 ❌ (puntos 3 y 14: TC-088 "la app solo escribe `""`" exigía **exactamente una** escritura y el plan no lo dice; ahora exige que todo lo escrito sea `""` y que haya al menos una escritura) · **Ronda 2:** 0 ❌

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | TC con su prueba y restricciones duras | ✅ | Búsqueda de `TC-085` a `TC-090` y `TC-095` a `TC-097` en `tests/`; todos tienen prueba con su ID. C-011, C-012, C-014, C-015, C-017, A-001, D-007 y D-018: ver Cobertura. C-016 se reemplaza (TC-088) |
| 2 | Solo pruebas del lote | ✅ | Buscar `TC-091` a `TC-094`, `TC-098`, `clock.`, `openAppPaused` y la región `notice` no encuentra pruebas nuevas; `KEYBOARD_LIMIT` solo está en `didactic-screen`, sin tocar. No hay `*-later` |
| 3 | Aserciones apoyadas en el contrato | ✅ | Plan §5.2 (tablas), §5.3 (`expectCleared`) y §3 P-1 a P-3; CA-35 a CA-37 y CA-44 a CA-46. Agregados con su origen: devanagari y ancho completo (TC-085, "otros dígitos"); mitad de un par sustituto (§5.2, "no lanza errores" y la regla de letra); selección total en silencio (CA-37) |
| 4 | Textos y escapes | ✅ | No hay textos nuevos de pantalla en este lote. En los archivos y constantes nuevos, los especiales van como `\u{…}` o `String.fromCharCode`. En las pruebas reescritas conservé las letras de una pieza que ya estaban escritas tal cual (ç, à, "façade"). La búsqueda de invisibles y combinables literales solo encuentra títulos (٣, 1️⃣) y líneas que ya existían |
| 5 | Rechazos: texto en pantalla y conteo | ✅ | Los silencios usan `expectRejected` o `expectState`: sin aviso, y texto y conteos iguales. El texto del aviso llega en el lote 2 |
| 6 | Valores límite | ✅ | 99, 100, 101, 150 con la letra en el 130, campo vacío, cursor en 0, 2 y 4, selección parcial y total. Lo no definido está en las preguntas 4 y 5 |
| 7 | Rojo por la razón correcta | ✅ | Unitarias: L-062 y lectura por grupos con `-t`. E2E: leí las 77 líneas `Error:` de la salida completa |
| 8 | Nada pasa antes del código sin justificación | ✅ | Los verdes nuevos o reescritos son controles de lo que no cambia: 4 de `applyInput`; en `notice.spec`, 18 (1 de TC-087, 14 de TC-089, 2 de TC-090 y 1 de TC-096); TC-016; 4 silencios de `round1.spec`; TC-022 en silencio; los silencios de `round1.test`. TC-089, TC-090 y TC-096 detectan el daño. TC-016 y TC-087 (vacío) solo fallan si la letra entra |
| 9 | Prueba de las pruebas | ✅ | No es obligatoria aquí (el lote no fija estilos, medidas ni textos), pero la hice porque P-3 la pide para sus controles: tabla de arriba |
| 10 | Medidas y transiciones | ✅ | No aplica: no hay medidas. La transición de la composición se lee en cada evento (`recordChanges`) |
| 11 | Cada variante con su corrida | ✅ | Posiciones, selecciones, invisibles, formas de deshacer y secuencias tienen prueba propia. Las letras van en un ciclo con nombre en cada intento y las unitarias, una fila por carácter |
| 12 | Capturas de los estados del diseño | ✅ | Plan §4, lote 1: solo los estados vigentes de VS-003, sin el 7; 52 de 52. Los estados 1 a 6 de F-006 son del lote 2 |
| 13 | `npm run check` | ✅ | Verde con la constante de L-062. En disco queda solo el `TS2305` esperado del rojo (pregunta 7) |
| 14 | Prueba del coder | ✅ | **Sí** en todas, siguiendo el plan. La referencia puso en verde las E2E tocadas. TC-095 necesita que el borrado pase por la reescritura que marca el historial como viejo (§2.3, punto 2). ª y º: pregunta 1. "seleccionar TODO" necesita el cambio de P-3 |
| 15 | Prueba del saboteador | ✅ | Una línea por caso, abajo |

**Saboteador**
- **TC-085:** una regla "todo `\p{L}` no ASCII" cae en las filas de á y ñ. La bandera `i` cae en ſ e İ. Juzgar punto por punto cae en "e + tilde grave" y "a + tecla". Avisar por todo rechazo cae en las filas de silencio.
- **TC-086:** borrar el campo sin repintar cae en `layerText`, `painted` y `counts`. Quitar el foco cae en `focused`.
- **TC-087:** una lista parcial de letras cae en el ciclo de 13. Borrar solo antes del cursor cae en las posiciones 0 y 2.
- **TC-088:** quitar solo lo pegado cae en `everything cleared`. No corregir `applyChange` cae en "seleccionar TODO". Escribir un resto cae en `texts the app wrote`.
- **TC-089:** borrar ante cualquier rechazo cae en `expectRejected` (demostrado).
- **TC-090:** juzgar sin normalizar a NFC cae en los controles "á" y "ñ" (demostrado).
- **TC-095:** borrar sin invalidar el historial cae en `"casacasa" is a text somebody wrote` (demostrado).
- **TC-096:** borrar mientras se compone cae en la lectura de la composición (demostrado). No borrar al terminar cae en la segunda lectura.
- **TC-097:** revisar la letra después de recortar a 100 cae en los 4 casos de largo.

STATUS: DONE

# Lote 2 - trabajo A
**Slice:** VS-004 · **Pasos:** P-4, P-5 · **Fecha:** 2026-12-01

## Resumen
Escribí las pruebas del mensaje y de sus 5 segundos: **21 pruebas nuevas** en `notice.spec.ts` y **22 capturas** de los estados 1 a 6 de F-006. Contra la app de hoy, la E2E da **235 fallan, 155 pasan y 27 saltadas** (417). Los 235 fallan porque **no existe la región del aviso**. Con una referencia temporal escrita desde el plan se ven en verde, y fallan cuando se daña. No leí `src/`, no hice commits y no hay archivos `*-later`. No escribí nada de P-6 en adelante.

**Esperado (plan P-4):** antes del código, `expectNoNotice` falla en **todas** las pruebas que la usan por "no hay región" (`live regions of the page: no notice`, recibe `[]`). Por eso hay rojos en pruebas de otras slices.

**Archivos** (todos en `tests/e2e/`)
- `field-helpers.ts`:
  - `expectNoNotice` exige una sola región de anuncio, `notice`, con texto `""`. La región se revisa **primero**, para que el rojo diga la razón.
  - `expectCleared` suma `expectNoticeShown`.
  - Nuevas: `expectNoticeShown`, `readNotice`, `openAppPaused` y la constante `NOTICE_TEXT` (con `\u{00A1}` y `\u{1F60A}`).
- `screen.spec.ts` (TC-001) y `typing.spec.ts` (TC-027): usan `expectNoNotice`. TC-001 conserva su lectura de textos con los `0` exactos. TC-027 conserva `listbox` y `datalist` en 0, y ya no copia el texto visible.
- `color-helpers.ts` exporta `contrast` (con `luminance` privada y corte `0.04045`). `group-look.spec.ts` y `colored-text.spec.ts` borran su copia y la importan. `KEYBOARD_LIMIT` no se movió.
- `notice.spec.ts`: TC-086 completo, TC-093 (a-e), TC-091 y TC-092.
- `captures.spec.ts`: estados 1 y 3 a 6 a 390 × 844 y 320 × 568, y estado 2 a 390 × 427 con foco, en claro y en oscuro, con el reloj pausado. Los archivos empiezan por `f006-`, para no chocar con los de VS-003.

## Cobertura
| Caso | Prueba (`notice.spec.ts`) | Tipo | Restricción | Resultado y razón del rojo |
|---|---|---|---|---|
| TC-086 estilos y contraste | 6: claro y oscuro a 390 y 320, y los límites 359 y 360 | E2E | C-011, C-012, C-013, C-017 | 6 rojos: `the notice after typing…`, recibe `[]` |
| TC-086 texto letra por letra | 1 | E2E | C-013 | Rojo, igual |
| TC-086 mismo evento | 1: `input` y composición | E2E | CA-45 | Rojo: `after typing`, recibe `input: (no region)` |
| TC-093 (a), (b), (c) | 3 | E2E | CA-41, CA-42 | 3 rojos: `the notice after…`, `[]` |
| TC-093 (d) | 1: al abrir | E2E | CA-42 | Rojo: `no notice`, `[]` |
| TC-093 (e) | 2: escribir y pegar | E2E | CA-40, CA-42 | 2 rojos: `the notice after the first letter`, `[]` |
| TC-091 | 3: 4,5 y 5,5 s · 4999 y 5000 ms · reaparece | E2E, reloj | A-002 | 3 rojos: `[]`, ya en la primera letra |
| TC-092 | 4: otra letra a los 3 s · `sol` · borrar y ٣ · deshacer y rehacer | E2E, reloj | C-011, C-015, C-017, A-002 | 4 rojos, igual. El tiempo se vio en la referencia dañada |
| Capturas | 22 | Capturas | — | 22 rojos: 4 del estado 1 por `no notice` y 18 por `the notice after…` |

En el plan, TC-093 (c) y (d) son de **control**. Con la ayuda nueva fallan en este rojo porque falta la región, y pasan cuando existe vacía.

## Resultados de la ejecución
- **E2E `iphone` sin referencia (ronda 2):** 235 fallan, 155 pasan, 27 saltadas (`fixme` de DT-023), en 5,3 min y **sin tiempos agotados**.
  - Razones: 139 `no notice` + 95 `the notice after…` + 1 `input: (no region)` = 235.
  - Por archivo: `colored-text` 70, `notice` 71 de 72, `round1` 34, `foreign-letters` 32, `max-length` 21, `group-look` 4, `didactic-screen` 1, `screen` 1, `typing` 1.
  - La única de `notice.spec.ts` que pasa es TC-088 "la app solo escribe `""`". Es del lote 1, su código ya existe y no mira el aviso.
  - TC-052 y TC-079, que usan el `contrast` movido, están en verde.
- **Capturas sin referencia:** 22 rojas (las nuevas) y 52 verdes. No guardé evidencia: es trabajo A y está en rojo.
- **Unitarias:** 628 de 628. **`npm run check`:** verde.
- Pruebas del coder: no cambian en este trabajo. Regresión: la CI (la verifica el Manager).

### Prueba de las pruebas (L-045, L-066)
Inyecté en `openApp`, de forma temporal, la región, el CSS del plan §5.1 (sin `min-height`) y un script que muestra y quita el mensaje. **Ya está retirado**: buscar `TEMP`, `injectReference`, `DAMAGE` y `restartOnHistory` en `tests/` no encuentra nada.

| Corrida | Resultado |
|---|---|
| Referencia, `notice` + `screen` + `typing` | **88 de 88** |
| Referencia, E2E completa (416, antes de la prueba de deshacer) | 384 pasan, 27 saltadas, **5 por tiempo agotado** con 4 procesos: TC-063 oscuro, 2 de TC-017 y 2 de TC-087. Con `--workers=1`: TC-017 y TC-087, **7 de 7**; TC-063, **2 de 2** (L-076) |
| Referencia, capturas | **74 de 74**. Abrí 2 imágenes y muestran su estado. No son de la app y no las guardé |
| Prueba de deshacer, con una referencia mínima dentro de la prueba | Verde; roja al reiniciar el tiempo con el atajo de deshacer |

| Daño | Prueba que cae y por qué |
|---|---|
| Texto con punto final | TC-086 letra por letra: texto de la región |
| Región con `display: none` estando vacía | TC-093 (d): `hidden: true` |
| Recuadro dibujado estando vacía | TC-093 (d): alto 16 y relleno 8/12 px |
| Borde rojo y `transition` de 1 s | TC-086 estilos: `borderColor`, `transitionDuration` |
| Letra de 18 px también a 360 | TC-086 a 360 px: `fontSize`, `lineHeight` (359 sigue en verde) |
| El mensaje nunca se va | Las 6 pruebas de TC-091 y TC-092 que había entonces |
| No cancela el temporizador anterior | TC-092: vacío a los 4,5 s de la segunda letra |
| Dura 5400 ms | TC-091 borde: sigue a los 5000 |
| Solo se va la primera vez | TC-091 reaparece |
| Escribir reinicia el tiempo | TC-092 `sol` y TC-092 borrar |
| Deshacer reinicia el tiempo | TC-092 deshacer |
| Parpadea (vacía y llena después) | TC-093 (e): momento con `""` |
| Reutiliza el nodo de texto | TC-093 (e): 0 cambios de hijos |
| Crea una segunda región | TC-093 (e): 2 regiones |
| El mensaje aparece en otro turno | TC-086 mismo evento: `input: ""` |
| `blur()` y `focus()` al mostrar | TC-093 (a): llamadas registradas |
| `focus()` al quitar | TC-091: llamadas registradas |

## Fallos
Ninguno clasificable: es trabajo A.

## Preguntas para el usuario o el Manager
Ninguna bloquea.

1. **La posición del mensaje no se mide en este lote.** TC-086 exige `position: absolute` y `z-index: 1`. Las medidas (12 px bajo el campo, ancho de la cuadrícula, misma caja de las fichas **con** el mensaje a la vista) están en el plan P-6, "Tamaño y lugar", y quedan para el lote 3. Hasta entonces, un `top` equivocado solo lo ve la revisión visual con las capturas. TC-091 sí comprueba que, **después** de irse, campo, cuadrícula y fichas quedan en su lugar. **Recomiendo** dejarlo así.
2. **`openAppPaused`:** el plan §5.3 dice `pauseAt(time + 1 s)`. La pausa queda 1 s después de la hora **que tiene la página ya abierta**. Si la carga tardara más de 1 s, la hora fija quedaría en el pasado. Es una precaución: no vi ese fallo. No cambia lo que se mide.
3. **Agregados que no están en la lista del plan**, todos con origen en el contrato:
   - 359 y 360 px (§5.1, "18 px a menos de 360 px").
   - 4999 y 5000 ms (§5.2, "5 000 ms"; A-002, nunca más de 5). Se suma a la medida de 4,5 y 5,5 s.
   - Mensaje en el mismo evento (§5.1, "Comportamientos con tiempo").
   - Sin llamadas a `focus()` ni `blur()` (§5.1, "Foco").
   - Reaparece después de irse.
   - Borrar, ٣ y deshacer no cambian el tiempo (§5.1). El de deshacer solo mide el tiempo; el texto que deja es de TC-095 (P-7).
4. **Sin prueba automática:** "si el teclado estaba cerrado, sigue cerrado" y "tocar el mensaje no hace nada" (F-006 §5.6). Playwright no tiene el teclado del iPhone y el plan no define cómo medir el toque. **Recomiendo** revisarlos a mano en el iPhone.
5. **`expectReadOnce` (plan §7, "a vigilar"):** no la cambié. Con la región vacía, sus pruebas pasan en la corrida con referencia.
6. **TC-087 es larga:** repite 13 letras y con `--workers=1` tarda entre 9 y 17 s, con un tope de 30. En la corrida con referencia y 4 procesos se pasó. Cada borrado ahora revisa también el mensaje. No la cambié. Si la CI la marca por tiempo, la parto en un trabajo B sin quitar aserciones.
7. **Antes del commit en rojo (Manager):** correr `npx knip` (L-058) y revisar el puerto 4173 (L-067); mi guarda no permite ninguno de los dos. Revisé a mano que `NOTICE_TEXT`, `readNotice`, `openAppPaused`, `expectNoticeShown` y `contrast` se usan fuera de su archivo.

## Fallo sin explicar
Ninguno. Los 5 tiempos agotados de la corrida con referencia pasaron con `--workers=1`.

## Lecciones propuestas
- **Una frase del contrato con varios verbos necesita un caso por verbo.** "Escribir, borrar o deshacer no cambian ese tiempo": tenía escribir y borrar, y faltaba deshacer. Ningún `TC` del plan lo pedía; lo encontró el punto 11 de la autorrevisión.
- **El reloj de Playwright permite probar el límite exacto de un temporizador** (4999 y 1 ms más) sin esperas. Una medida de ±0,5 s deja pasar un aviso de 5,4 s, que rompe "nunca más de 5".

## Autorrevisión
**Trabajo A — Rondas:** 2 · **Ronda 1:** 1 ❌ (punto 11: faltaba "deshacer no cambia el tiempo"; agregué esa prueba y la vi en verde y en rojo) · **Ronda 2:** 0 ❌

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | TC con su prueba y restricciones duras | ✅ | TC-086, TC-091, TC-092 y TC-093 con su ID. C-011, C-012, C-013, C-015, C-017 y A-002: ver Cobertura |
| 2 | Solo pruebas del lote | ✅ | Buscar `TC-094`, `TC-098`, `PageTransitionEvent` y `size-card-min-height` en `tests/e2e/` no encuentra pruebas nuevas. Los TC-097 son del lote 1. `KEYBOARD_LIMIT` sigue en `didactic-screen`. Sin `*-later` |
| 3 | Aserciones apoyadas en el contrato | ✅ | Plan §5.1 (tabla y tiempos), §5.2, §5.3 y §3 P-4 y P-5; F-006 §5.6 y §5.7. Los agregados y su origen: pregunta 3 |
| 4 | Textos y escapes | ✅ | `NOTICE_TEXT` copiado del §5.1, con escapes. En los 3 archivos con código nuevo, la búsqueda de especiales y `\uXXXX` solo encuentra un título. La prueba letra por letra revisa 63 caracteres, `.length` 64, 12 espacios U+0020 y los extremos |
| 5 | Rechazos: texto en pantalla y conteo | ✅ | `expectCleared` exige el texto exacto y `0/0/0/0`. Los silencios (`expectState`, `expectRejected`) exigen la región vacía y el mismo conteo. Con el mensaje a la vista, ٣ se revisa con `expectEntered` y `expectNoticeShown` |
| 6 | Valores límite | ✅ | 359 y 360 px; 4999 y 5000 ms; 4,5 y 5,5 s; segunda letra a los 3 s. Sin resultado definido: pregunta 4 |
| 7 | Rojo por la razón correcta | ✅ | Salida completa: 235 líneas `Error:`, todas por falta de región; 0 tiempos agotados y 0 errores de importación |
| 8 | Nada pasa antes del código sin justificación | ✅ | Las 21 nuevas y las 22 capturas nuevas están en rojo. En `notice.spec` solo pasa TC-088 "solo escribe `""`" (lote 1). Los demás verdes no usan las ayudas del aviso |
| 9 | Prueba de las pruebas | ✅ | Las dos tablas de arriba: en verde con la referencia y en rojo con 17 daños |
| 10 | Medidas y transiciones | ✅ | La única medida geométrica (TC-091) compara cajas de la misma página y con la misma letra, ±0,5 px del plan. No fija cuántas líneas ocupa el mensaje. "Sin transición ni animación": TC-086 estilos |
| 11 | Cada variante con su corrida | ✅ | Modos y anchos, otra letra escrita y pegada, y `sol`, borrar con ٣ y deshacer tienen prueba propia. La composición va dentro de la prueba del mismo evento, con su lectura |
| 12 | Capturas de los estados del diseño | ✅ | F-006 §5.7: estados 1 a 6, 22 capturas; cada una comprueba su estado antes de la foto |
| 13 | `npm run check` | ✅ | Verde después de retirar la referencia |
| 14 | Prueba del coder | ✅ | **Sí** en todas, siguiendo el plan §5.1 y §5.2: una referencia salida solo de ahí las puso en verde. La referencia actúa por fuera de `main.ts`, así que no prueba en qué orden llama el código real |
| 15 | Prueba del saboteador | ✅ | Una línea por caso, abajo |

**Saboteador**
- **TC-086:** otro texto o un punto de más cae en la comparación exacta; un color suelto o una animación, en los estilos; mostrarlo después (`setTimeout`, `requestAnimationFrame`), en "mismo evento" (demostrado).
- **TC-091:** no quitarlo, durar 5400 ms o quitarlo solo la primera vez cae en sus tres pruebas (demostrado). Un mensaje que empuja las fichas y las deja corridas cae en las cajas.
- **TC-092:** no cancelar el temporizador anterior o reiniciarlo al escribir, borrar o deshacer (demostrado).
- **TC-093:** (a) llamar `focus()` o `blur()` (demostrado); (b) una segunda región o el texto repetido en otro elemento cae en el árbol; (c) un `tabindex` o un botón cae en las propiedades o en el conteo de controles; (d) esconder o dibujar la región vacía (demostrado); (e) parpadear, reutilizar el nodo o duplicar la región (demostrado).

STATUS: DONE
