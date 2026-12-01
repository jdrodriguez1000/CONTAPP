# Lote 1 - VS-004
**Fecha:** 2026-12-01 · **Rama:** feature/VS-004-aviso-amable

## Pasos construidos
| Paso | Commits (test → feat → refactor) | Casos de prueba cubiertos | Razón del rojo |
|---|---|---|---|
| P-1 | `207bfe8` → `1af98e9` → `ba9634c` | TC-085 (`hasForeignLetter`), DT-011 (a) | Con el esqueleto que devuelve `false`, 4 pruebas fallaron con `expected false to be true`. Las 5 de silencio pasaban: son de control |
| P-2 | `4902287` → `14bef0a` → `7db66e0` | TC-085 (`applyInput`), TC-086 (sin mensaje), TC-087, TC-095 (escribir) | 20 unitarias fallaron en `toStrictEqual`: llegó el texto de antes (`faade`, `casa`, `csa`, el emoji solo o 100 "a") en vez de `{ text: "", cursor: 0, notice: true }` |
| P-3 | `50040f7` (aceptación del tester) → `17e63f4` | TC-088, TC-089, TC-090, TC-095 (pegar), TC-096, TC-097 | Ya con P-2, en `notice.spec.ts` fallaron 3 y pasaron 48. Los 3 son de "seleccionar TODO" (TC-088): `everything cleared`, quedaba `casa`, `CVCV`, 2/2/0/0 |

P-3 no tiene un commit `test(P-3)` propio. Es un paso de pantalla (`main.ts` no tiene unitarias), así que su rojo es el del tester; una E2E mía lo habría repetido. En una corrida completa anterior al cambio también vi fallar TC-047 ("casa" entera ← "caç") por la misma razón. La salida de esa corrida llegó cortada, así que no tengo su total.

## Explicación para el usuario
### P-1 — Qué letra pide aviso
La app ahora sabe responder "¿este texto trae una letra de otro idioma?". Usa **la misma regla** con la que ya decidía no dejarla entrar: es una letra y no es una de las del español. Para que haya una sola versión de la regla, separé en una función "qué parte de cada carácter se revisa como texto" (un emoji o una tecla como 1️⃣ pasan enteros). El filtro y la pregunta nueva usan las dos la misma. Archivo: `src/inputFilter.ts`.

### P-2 — Escribir una letra de otro idioma borra todo
Antes de filtrar lo que se acaba de escribir o pegar, la app pregunta si trae una letra de otro idioma. Si la trae, responde "texto vacío, cursor al inicio y hay aviso". Como lo pregunta antes de recortar a 100 caracteres, también borra cuando esa letra no habría cabido. La pantalla se actualiza con el mismo flujo de antes, así que los conteos quedan en 0 y no queda nada pintado. Todavía no hay mensaje. Archivo: `src/inputFilter.ts`.

### P-3 — Pegar con todo seleccionado también borra
Había un caso especial: con todo el texto seleccionado, la app confundía "hay que borrar todo" con "no entró nada" y devolvía lo de antes. Ahora, si el resultado trae aviso, se respeta tal cual. Si lo que se pega es algo que se rechaza en silencio (como ٣), lo seleccionado se sigue quedando. Archivo: `src/main.ts` (una condición).

## Estado de las pruebas
Todo se corrió después del último commit:
- Revisión estática (`npm run check`): **ok** (tipos y lint).
- Unitarias e integración (`npx vitest run --reporter=dot`): **628/628**.
- E2E completa, que incluye las del lote (`npm run test:e2e -- --reporter=dot --workers=4`): **369 pasan, 27 saltadas, 0 fallan** (396). Las saltadas son los `fixme` de DT-023.
- Capturas (`npx playwright test --project=captures --output=_project/slices/VS-004/evidence/capturas/lote-1 --reporter=dot --workers=4`): **52/52**. Comprobé que las pruebas pasan y que los archivos existen; no abrí las imágenes.

No toqué ninguna prueba de aceptación.

## Variables de entorno nuevas
- Ninguna.

## Desviaciones del plan
- Ninguna de comportamiento.
- **Forma del código en P-1:** el plan pide sacar la condición a una función privada (`isForeignLetter`). Además saqué `splitCharacter` (la parte que se juzga y la que pasa entera) y cambié `filterPlain` por `removeInvisibles`. Sin eso, `hasForeignLetter` habría copiado cómo `filterGrapheme` separa teclas y emojis. Las expresiones regulares no cambiaron y las unitarias del filtro siguieron en verde en P-1.
- **Criterio de terminado de P-1 y P-2:** no se podía tener la E2E completa en verde al cerrar cada paso, porque el tester dejó en rojo todo el lote de una vez. Se comprobó en verde al cierre.
- **Mis pruebas viejas:** además de las líneas que lista el plan §7, cambié las que también esperaban que entrara el resto (TC-041, la tabla de rechazos con letras ajenas, TC-046 y el emoji con U+0D4E delante). En las dos pruebas de cursor con rechazo en silencio y en la de "lo rechazado no ocupa lugar", cambié la letra ajena por "٣" para conservar esa cobertura.

## Notas para el Manager
- Una letra de otro alfabeto pegada **detrás** de un emoji (p. ej. U+FF9E) no se juzga: se descarta en silencio, como hoy. Sigue plan §5.2 ("todo el carácter, o lo que va antes de un emoji"). Lo mismo pasa detrás de una tecla de número.
- No pude correr `npx knip` (L-058): mi guarda no lo permite.
- Los commits van sin la línea `Co-Authored-By` (L-008, L-046).
- Quedan **sin commit** este reporte y `evidence/capturas/lote-1/`.
- Falta lo que no es mío: la CI y pedir las fotos de la comprobación temprana en el iPhone (plan §2.5).

## Fallo sin explicar
Ninguno.

## Lecciones propuestas
- Cuando el tester deja en rojo todo un lote en un solo commit, el plan debería pedir "E2E completa en verde" al cierre del lote y no en cada paso. Así como está, P-1 y P-2 no pueden cumplir su "terminado cuando".

## Autorrevisión
**Rondas:** 2 · **Ronda 1:** 1 ❌ (punto 9: en pruebas nuevas mías había una "ç" escrita tal cual y una cadena enredada) → `ba9634c`, `7db66e0` · **Ronda 2:** 0 ❌ · **Líneas en src/:** +33 / −11 de app (estimación del plan: ~30); con mis pruebas, +106 / −36

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | TDD visible | ✅ | `git log`: `207bfe8` test → `1af98e9` feat; `4902287` test → `14bef0a` feat; P-3: `50040f7` → `17e63f4`. Los dos `refactor` van al final porque salieron de la autorrevisión |
| 2 | Rojo leído | ✅ | Columna "Razón del rojo": aserciones leídas |
| 3 | Verde fresco | ✅ | Las corridas finales son posteriores a `7db66e0`. En E2E, los 3 rojos de P-3 pasaron a verde tras cambiar `main.ts` sin compilar a mano, así que el servidor tomó el código nuevo. No puedo revisar el puerto 4173 |
| 4 | Ninguna prueba ablandada | ✅ | `git log --stat`: `1af98e9`, `14bef0a` y `17e63f4` no tocan archivos de prueba |
| 5 | Sin "solo esta" ni "saltar" | ✅ | Buscar `.only(` y `.skip(` en `src/`: 0 resultados. No toqué `tests/` |
| 6 | Alcance | ✅ | `git diff 50040f7 HEAD --stat`: solo `src/inputFilter.ts`, `src/inputFilter.test.ts` y `src/main.ts`. Nada de P-4 en adelante |
| 7 | Sin tocar configuración | ✅ | El mismo diff no tiene archivos de configuración |
| 8 | Interfaces exactas | ✅ | `hasForeignLetter(text: string): boolean` y `InputResult` con `notice?: true`, como en §5.2. `notice.test.ts` pasa |
| 9 | Escapes y banderas | ✅ | No hay especiales nuevos en el código de la app (el único no ASCII es `SPANISH_LETTER`, que ya estaba). Ninguna expresión regular nueva ni bandera `i`. Mis pruebas nuevas usan `\u{…}`, `C_CEDILLA` o constantes; quedan literales que ya estaban, incluida "façade" |
| 10 | Pantalla, design-system §9 | ✅ | No aplica: el lote no agrega elementos, textos ni estilos |
| 11 | Refactor acotado | ✅ | `ba9634c` y `7db66e0` solo tocan pruebas que escribí en este lote |
| 12 | Sin restos | ✅ | Buscar `console.log` y `TODO` en `src/`: 0 resultados. El esqueleto de P-1 ya no está y `filterPlain` no quedó en ningún lado. Lint ok |
| 13 | Tamaño | ✅ | `git diff --shortstat 207bfe8~1..HEAD -- src/main.ts src/inputFilter.ts`: +33 / −11 (≤ ~200). Con `-- src/`: 3 archivos, +106 / −36 |
| 14 | Saboteador | ✅ | Líneas de abajo, razonadas sobre las aserciones; las de P-2 y P-3 coinciden con el rojo que vi |
| 15 | Prueba del usuario | ✅ | "Explicación para el usuario" |

**Saboteador**
- **P-1:** si `hasForeignLetter` no llama `isForeignLetter` y devuelve `false`, falla "P-1: finds a c with cedilla".
- **P-2:** sin la línea `if (hasForeignLetter(added))` de `applyInput`, falla "TC-029: pasting façade clears everything".
- **P-3:** sin `!result.notice &&` en `applyChange`, falla TC-088 "seleccionar TODO «casa» y pegar «façade»".

STATUS: DONE

# Lote 2 - VS-004
**Fecha:** 2026-12-01 · **Rama:** feature/VS-004-aviso-amable

## Pasos construidos
| Paso | Commits (test → feat → refactor) | Casos de prueba cubiertos | Razón del rojo |
|---|---|---|---|
| P-4 | `7868d92` (aceptación del tester) → `02d5477` | TC-086 (completo), TC-093 | Corrí TC-086 antes del código: 9 de 9 en rojo porque no existía la región del aviso. 8 en `live regions of the page: the notice after typing c with cedilla` (esperaba la región `notice` con el texto, llegó `[]`) y 1 en `after typing` (llegó `input: (no region)`). El rojo de TC-093 no lo volví a correr antes del código: está en el reporte del tester |
| P-5 | `7868d92` (aceptación del tester) → `6fff300` | TC-091, TC-092 | Ya con P-4, las 7 pruebas de TC-091 y TC-092 fallaron en `live regions of the page: no notice`: esperaban `text: ""` y llegó el mensaje, porque nunca se iba |

Son pasos de pantalla: su rojo es el `test(acceptance)` del tester y no escribí E2E propias. `src/notice.ts` no tiene unitarias (usa el DOM y Vitest no lo carga; plan §2.4). No hubo nada que refactorizar.

## Explicación para el usuario
### P-4 — El mensaje para el niño
La página ahora tiene, debajo del campo, un espacio reservado para el mensaje. Siempre está ahí, pero vacío no se ve; así el lector de pantalla ya lo conoce cuando le llega texto. Cuando la app borra todo por una letra de otro idioma, primero actualiza los conteos y luego escribe en ese espacio "¡Uy! Esa letra es de otro idioma. Escribe tu palabra otra vez 😊". El mensaje va puesto **encima** de la primera fila de fichas, como una tarjeta sobre la mesa, así que no empuja nada. Archivos: `index.html`, `src/notice.ts` (nuevo), `src/main.ts` y `src/styles.css`.

### P-5 — El mensaje se va solo
Cada vez que aparece el mensaje, la app arranca un cronómetro de 5 segundos y, cuando termina, lo deja vacío. Si llega otra letra de otro idioma, cancela el cronómetro anterior y empieza uno nuevo; así siempre hay uno solo. Escribir letras del español no toca el cronómetro. Las pruebas no esperan 5 segundos de verdad: adelantan un reloj de mentiras. Archivo: `src/notice.ts`.

## Estado de las pruebas
Todo lo del cierre se corrió después del último commit (`6fff300`):
- Revisión estática (`npm run check`): **ok** (tipos y lint).
- Unitarias e integración (`npx vitest run --reporter=dot`): **628/628**.
- E2E completa, que incluye las del lote y las afectadas (`npm run test:e2e -- --reporter=dot --workers=4`): **386 pasan, 4 fallan, 27 saltadas** (417), en 15,2 min. **Esta corrida no quedó en verde.** Los 4 fallos son `Test timeout of 30000ms exceeded`: TC-087 (3 casos) y TC-063 a 390 en modo claro.
  - Confirmación con `--workers=1` (L-076): `--grep "TC-087"` en `notice.spec.ts`, **4/4**; `--grep "TC-063"` en `didactic-screen.spec.ts`, **4/4**.
- Capturas (`npx playwright test --project=captures --output=_project/slices/VS-004/evidence/capturas/lote-2 --reporter=dot --workers=4`): **74/74**, con las 22 de F-006 (estados 1 a 6). Abrí 3: estado 2 (390 × 427, claro), estado 3 (320, oscuro) y estado 6 (390, claro).
- Mientras corría cada E2E no lancé ninguna otra corrida. No sé qué más estaba corriendo en el equipo.

No toqué ninguna prueba de aceptación.

## Variables de entorno nuevas
- Ninguna.

## Desviaciones del plan
- Ninguna.
- **Criterio de terminado de P-4:** pide la E2E completa en verde, pero TC-091 y TC-092 son de P-5. Al cerrar P-4 la corrida dio **380 pasan, 10 fallan, 27 saltadas**: 7 eran TC-091 y TC-092 (el rojo de P-5) y 3 eran tiempos agotados (TC-063 en oscuro, un TC-017 y un TC-087). Con `--workers=1` pasaron TC-017 y TC-087 (**7/7**) y TC-063 (**4/4**).

## Notas para el Manager
- **El mensaje todavía no tapa del todo la primera fila** (se ve en las capturas): con la letra de Windows, a 390 ocupa 2 líneas y por debajo asoman "Vocales" y "Consonantes"; a 320 asoma el borde de abajo de esas fichas. El alto mínimo de 104 px es de **P-6** (lote 3). Conviene decírselo al designer en la revisión visual y al usuario antes de su comprobación en el iPhone.
- **`knip`:** `hideNotice` queda exportada, como piden el plan P-4 y §5.2, pero fuera de `notice.ts` nadie la importa hasta P-7 (`pageshow`). `knip` puede marcarla. No lo pude correr.
- Volver atrás con el mensaje a la vista todavía no lo quita de forma explícita: es P-7.
- `git diff 7868d92..HEAD -- src/main.ts` agrega la importación, la región y la llamada a `showNotice`; además, la línea que ya llamaba a `applyChange` ahora toma también `notice`.
- Los commits van sin la línea `Co-Authored-By` (L-008, L-046).
- Quedan **sin commit** este reporte y `evidence/capturas/lote-2/`.
- Falta lo que no es mío: `knip`, subir la rama, la CI y pedir la comprobación temprana del lote 2 en el iPhone (plan §2.5, incluido VoiceOver).

## Fallo sin explicar
**Tiempos agotados repetidos en la E2E completa con 4 procesos.** Los atribuyo a la carga del equipo, pero no lo demostré más allá de la corrida con un proceso.
- Comando: `npm run test:e2e -- --reporter=dot --workers=4`. Al cerrar P-4 fallaron por tiempo **3 de 417**; en el cierre del lote, **4 de 417**. Los casos cambian entre corridas, dentro de TC-087, TC-017 y TC-063. Con `--workers=1` pasaron todos.
- La duración subió: 10,7 min y 15,2 min. El tester anotó 5,3 min en su corrida en rojo, y en una con su referencia vio tiempos agotados en estas mismas pruebas.
- Margen: con `--workers=1`, la corrida de los 4 casos de TC-087 (3 largos y 1 control corto) tardó 1,4 min, con un tope de 30 s por prueba. No medí cada caso por separado, pero parecen estar cerca del tope; el tester midió de 9 a 17 s. No comparé la duración contra el código anterior. TC-063 no hace aparecer el mensaje.
- Evidencia: no pude copiarla (mi guarda no deja copiar archivos) y `test-results/` se reescribe en cada corrida. Las salidas completas quedaron en la carpeta temporal de la sesión: `tasks\bddmyntpr.output` (P-4) y `tasks\biy0r26ek.output` (cierre), dentro de `C:\Users\USUARIO\AppData\Local\Temp\claude\0f9b80245a4327d8\40d80181-bd50-41e5-90ec-ae300cc4235e\`.

## Lecciones propuestas
- TC-087 repite 13 letras en una sola prueba y quedó cerca del tope de 30 s en este equipo. Conviene que el tester la parta (él mismo lo propuso en su pregunta 6) si la CI o el equipo la vuelven a marcar.
- Es la misma de la lección del lote 1: cuando el tester deja en rojo todo el lote en un commit, la "E2E completa en verde" solo se puede pedir al cierre del lote.

## Autorrevisión
**Rondas:** 2 · **Ronda 1:** 0 ❌ (no hubo commits de refactor) · **Ronda 2:** 0 ❌, sobre los mismos commits y seguida de la suite de cierre · **Líneas en `src/` e `index.html`:** +55 / −1 (estimación del plan: ~45). De ellas, `src/` es +54 / −1. La diferencia está sobre todo en el CSS (30 líneas con comentarios y líneas en blanco, contra ~18).

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | TDD visible | ✅ | `git log`: `7868d92` test(acceptance) → `02d5477` feat(P-4) → `6fff300` feat(P-5) |
| 2 | Rojo leído | ✅ | Columna "Razón del rojo", con la aserción y lo recibido. TC-093: solo lo leí en el reporte del tester |
| 3 | Verde fresco | ✅ | El cierre es posterior a `6fff300`. Las pruebas pasaron de rojo a verde después de cada cambio sin compilar a mano, así que el servidor tomó el código nuevo. No puedo revisar el puerto 4173 |
| 4 | Ninguna prueba ablandada | ✅ | `git log --stat 7868d92..HEAD`: solo `index.html`, `src/main.ts`, `src/notice.ts` y `src/styles.css` |
| 5 | Sin "solo esta" ni "saltar" | ✅ | Buscar `.only(` y `.skip(` en `src/`: 0 resultados. No toqué pruebas |
| 6 | Alcance | ✅ | Los 4 archivos de P-4 y, en P-5, solo `src/notice.ts`. Buscar `size-card-min-height` en `src/`: 0 resultados; `pageshow` sigue sin cambios en el diff |
| 7 | Sin tocar configuración | ✅ | El mismo `--stat` no tiene archivos de configuración |
| 8 | Interfaces exactas | ✅ | `<p class="notice" data-testid="notice" role="status" aria-atomic="true">` después de `colored-text`; `showNotice` y `hideNotice` con `region: HTMLElement`; texto y duración sin exportar; `replaceChildren`, sin `innerHTML`, `focus()` ni `blur()` |
| 9 | Escapes y banderas | ✅ | El texto lleva `\u{00A1}` y `\u{1F60A}`. En `notice.ts` el único carácter no ASCII es el "§" de un comentario. No hay expresiones regulares nuevas |
| 10 | Pantalla, design-system §9, filas 1 a 7 | ✅ | 1 estructura: región dentro de `.field-box`, fuera del `<dl>`. 2 texto: TC-086 letra por letra. 3 estados 1 a 6: 22 capturas. 4 formato de valores: no aplica. 5 tokens: colores, letra, espacios, borde y radio salen de tokens; `1.3`, `z-index: 1` y los ceros vienen del plan §5.1. 6 contraste: TC-086; no es un control. 7 anchos: TC-086 comprueba estilos a 320, 359, 360 y 390, y en la captura de 320 que abrí el mensaje se ve completo (la comprobación automática de "nada se corta" es de P-6). Que tape la fila completa es de P-6 (ver Notas) |
| 11 | Refactor acotado | ✅ | No aplica: no hubo commits `refactor` |
| 12 | Sin restos | ✅ | Buscar `console.log` y `TODO` en `src/`: 0 resultados; lint ok. Sobre `hideNotice` exportada, ver Notas |
| 13 | Tamaño | ✅ | `git diff --shortstat 7868d92..HEAD -- src index.html`: +55 / −1 (≤ ~200) |
| 14 | Saboteador | ✅ | Líneas de abajo |
| 15 | Prueba del usuario | ✅ | "Explicación para el usuario" |

**Saboteador** (razonado sobre las aserciones; no borré las líneas para correrlo)
- **P-4:** sin `if (notice) showNotice(noticeRegion);` en `main.ts`, falla TC-086 'con "casa" pintada, escribir "ç" borra todo' (la región queda con `""`).
- **P-5:** sin la línea del `setTimeout`, falla TC-091 "el aviso sigue a los 4,5 s, a los 5,5 s ya no está". Sin el `clearTimeout` de `showNotice`, falla TC-092 'otra "ç" a los 3 s'.

STATUS: DONE

# Lote 3 - VS-004
**Fecha:** 2026-12-01 · **Rama:** feature/VS-004-aviso-amable

## Pasos construidos
| Paso | Commits (test → feat → refactor) | Casos de prueba cubiertos | Razón del rojo |
|---|---|---|---|
| P-6 | `2a8d956` (aceptación del tester) → `ae048ab` | TC-098, cambio de modo con el aviso a la vista | 7 E2E en rojo. 6 (390, 360 y 320, claro y oscuro) en `calculated min-height`: esperaban `notice: "104px"` y llegó `"0px"`. 1 en `the token in :root`: esperaba `"104px"` y llegó `""`. Capturas: 14 en rojo por `calculated min-height` (leí las que mostró la salida, que llegó recortada: `"0px"`) |
| P-7 | `2a8d956` (aceptación del tester) → `9479b05` | TC-094, TC-095 (con el aviso a la vista) | 4 E2E en rojo en `as just opened: right after pageshow`: esperaban `notice: ""` y llegó el mensaje completo. Son `persisted: true` y `persisted: false`, cada uno con el campo vacío y con "sol". Los 2 controles de TC-094 (recargar y volver atrás) pasaban |

Son pasos de pantalla: su rojo es el `test(acceptance)` del tester y no escribí pruebas propias. No hubo nada que refactorizar. El plan nombra `persisted: true` como el rojo de verdad; las de `persisted: false` también estaban en rojo porque disparan el evento sobre la misma página, con el aviso a la vista.

## Explicación para el usuario
### P-6 — El aviso con el teclado abierto y a 320 px
El mensaje ahora mide por lo menos 104 px de alto, lo mismo que una ficha, así que tapa completa la primera fila (Vocales y Consonantes). Ese número quedó escrito una sola vez, con un nombre (`--size-card-min-height`), y lo usan las fichas y el mensaje. Si un día cambia el alto, se cambia en un solo lugar. Si el texto necesita más espacio, el mensaje crece hacia abajo. Archivo: `src/styles.css`.

### P-7 — Volver atrás con el mensaje a la vista
El navegador a veces guarda la página y la vuelve a mostrar tal como estaba. La app ya vaciaba el campo en ese momento; ahora también quita el mensaje y detiene su cronómetro. Así la pantalla queda como recién abierta y un cronómetro viejo no afecta al siguiente mensaje. Archivo: `src/main.ts` (se reutiliza `hideNotice`, que ya existía).

## Estado de las pruebas
El cierre se corrió después del último commit (`9479b05`), en este orden y una corrida a la vez:
- Revisión estática (`npm run check`): **ok** (tipos y lint).
- Unitarias e integración (`npm run test:unit -- --reporter=dot`): **628/628**.
- E2E completa, que incluye las del lote y las afectadas (`npm run test:e2e -- --reporter=dot --workers=4`): **415 pasan, 27 saltadas, 0 fallan** (442), en 3,2 min. Sin tiempos agotados, así que no hizo falta reintentar con `--workers=1`.
- Capturas (`npx playwright test --project=captures --output=_project/slices/VS-004/evidence/capturas/lote-3 --reporter=dot --workers=4`): **74/74**, con las 22 de F-006 (estados 1 a 6). Abrí 3: estado 2 (390 × 427, oscuro), estado 3 (390, claro) y estado 4 (320, claro). En las 3 se ve el mensaje completo y no asoman las fichas de la primera fila.
- Al cerrar cada paso: P-6, unitarias 628/628 y `notice.spec.ts` con 93 pasan y 4 fallan (las de P-7); P-7, `notice.spec.ts` 97/97. En P-7 las unitarias las corrí después de su commit, en el cierre.
- Criterio "E2E completa en verde" de P-6: se comprobó al cierre del lote (es el caso de L-090).

No toqué ninguna prueba de aceptación. No corrí `published.spec.ts` (P-8) ni hice P-9.

## Variables de entorno nuevas
- Ninguna.

## Desviaciones del plan
- Ninguna.

## Notas para el Manager
- `hideNotice` ya se importa desde `main.ts`, así que lo que anoté en el lote 2 sobre `knip` ya no debería salir. No pude correr `knip`.
- **Puerto 4173:** no tengo permiso para revisarlo. El servidor lo abre y lo cierra Playwright en cada corrida y no dejé nada en segundo plano. Conviene confirmarlo. Como en local se reutiliza un servidor ya abierto, el paso de rojo a verde después de cada cambio indica que las pruebas usaron el código nuevo.
- Agregué un comentario de una línea en `src/styles.css` y amplié el de `pageshow` en `src/main.ts`.
- Los commits van sin la línea `Co-Authored-By` (L-008, L-046).
- Quedan **sin commit** este reporte y `evidence/capturas/lote-3/`.
- No subí la rama. Falta lo que no es mío: `knip`, subirla, la CI (las medidas dependen de la letra, L-044), la revisión visual, P-8 y P-9.

## Fallo sin explicar
Ninguno. Los tiempos agotados que reporté en el lote 2 no aparecieron en la E2E completa de este lote (3,2 min, contra 15,2 min).

## Lecciones propuestas
- Ninguna nueva.

## Autorrevisión
**Rondas:** 2 · **Ronda 1:** 0 ❌ (no hubo commits de refactor) · **Ronda 2:** 0 ❌, sobre los mismos commits · **Líneas en `src/` e `index.html`:** +8 / −3, todas en `src/` (estimación del plan: ~10)

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | TDD visible | ✅ | `git log`: `2a8d956` test(acceptance) → `ae048ab` feat(P-6) → `9479b05` feat(P-7) |
| 2 | Rojo leído | ✅ | Corrí el rojo antes del código: 7 + 4 E2E y 14 capturas. Columna "Razón del rojo" |
| 3 | Verde fresco | ✅ | El cierre es posterior a `9479b05`. `notice.spec.ts` pasó de 11 en rojo a 4 con P-6 y a 0 con P-7, sin compilar a mano |
| 4 | Ninguna prueba ablandada | ✅ | `git log --stat 2a8d956..HEAD`: solo `src/styles.css` y `src/main.ts` |
| 5 | Sin "solo esta" ni "saltar" | ✅ | Buscar `.only(` y `.skip(` en `src/`: 0 resultados. No toqué pruebas |
| 6 | Alcance | ✅ | `ae048ab` solo `src/styles.css` y `9479b05` solo `src/main.ts`, como en los mapas de P-6 y P-7 |
| 7 | Sin tocar configuración | ✅ | El mismo `--stat` no tiene archivos de configuración |
| 8 | Interfaces exactas | ✅ | `--size-card-min-height: 104px` en `:root`, junto a `--size-group-image`; lo usan `.count` y `.notice:not(:empty)`; `pageshow` llama `hideNotice(noticeRegion)` |
| 9 | Escapes y banderas | ✅ | El diff no agrega caracteres especiales ni expresiones regulares |
| 10 | Pantalla, design-system §9, filas 1 a 7 | ✅ | 1 estructura y 2 textos: sin cambios. 3 estados 1 a 6: capturas. 4 formato de valores: no aplica. 5 tokens: `104px` queda solo en la definición del token (buscar en `src/`), que está en `design-system.md` §4. 6 accesibilidad: sin cambios de colores, controles ni etiquetas. 7 anchos: TC-098 a 390, 360 y 320, con "nada se corta", en verde |
| 11 | Refactor acotado | ✅ | No aplica: no hubo commits `refactor` |
| 12 | Sin restos | ✅ | Buscar `console.log` y `TODO` en `src/`: 0 resultados; lint ok; `hideNotice` se usa |
| 13 | Tamaño | ✅ | `git diff --shortstat 2a8d956 HEAD -- src/ index.html`: +8 / −3 (≤ ~200) |
| 14 | Saboteador | ✅ | Líneas de abajo |
| 15 | Prueba del usuario | ✅ | "Explicación para el usuario". No hay funciones nuevas |

**Saboteador** (razonado sobre el rojo que vi, que era el código sin esas líneas)
- **P-6:** sin `min-height` en `.notice:not(:empty)`, falla TC-098 "el aviso mide al menos 104 px…" (6 casos).
- **P-7:** sin `hideNotice(noticeRegion)` en `pageshow`, falla TC-094 "restaurada de la memoria del navegador (pageshow persisted: true)".

STATUS: DONE
