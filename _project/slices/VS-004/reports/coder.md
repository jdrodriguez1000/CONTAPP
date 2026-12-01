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
