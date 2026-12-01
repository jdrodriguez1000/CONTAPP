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
