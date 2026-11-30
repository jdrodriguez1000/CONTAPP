# Lote 1 — VS-003
**Fecha:** 2026-11-29 · **Rama:** feature/VS-003-letras-en-su-grupo (sin push)

## Pasos construidos
| Paso | Commits (test → feat → refactor) | Casos de prueba cubiertos | Razón del rojo |
|---|---|---|---|
| P-1 | Sin commit del coder. Las pruebas y la carpeta de evidencia vienen en `a979a04` (tester) | DT-010 (4 pruebas) | No hay rojo posible: el comportamiento ya existía (plan, P-1) |
| P-2 | `0a23e2d` `test(P-2): el grupo y el color de cada caracter (rojo con esqueletos)` → `76d018d` `feat(P-2): classifyCharacters, el conteo sale de esa lista, isEmoji y paintPieces` → sin refactor (nada que limpiar) | TC-065 a TC-071 (parte unitaria) | Tester: `tests/unit/colored-text.test.ts` no cargaba (`Cannot find module '../../src/coloredText'`). Mías (`src/coloredText.test.ts`), con esqueletos: 12 de 12 en rojo. En 8 la aserción recibe `[]`; las 4 de `isEmoji` fallan con `not implemented` |

- Las 2 pruebas de `isEmoji` que esperan `false` fallaron en el rojo solo por el esqueleto. Con un esqueleto que devolviera `false` habrían pasado, así que valen como protección contra regresiones y no como rojo propio.
- En el commit del rojo, `npm run check` marcaba 3 avisos de lint (parámetros sin usar en los esqueletos). En el commit verde quedó limpio.

### P-1, lo que corresponde sin código de app
- (a) Unitarias: el tester anotó 207 → 211. Corrí `npm run test:unit` antes de tocar nada: 211 en verde, más el archivo nuevo del tester, que fallaba al importar.
- (b) El tester no podía leer el código. Yo sí leí `src/counting.ts:8-9`, y **por lectura, sin correr mutación**, sus 3 primeras hipótesis cuadran:
  - sin el `^` de `DIGIT`, `"\u{0600}1"` contaría como número;
  - sin el `^` de `ONLY_WHITE_SPACE`, `"\u{0600} "` se tomaría como espacio;
  - sin su `$`, `" \u{0301}"` se tomaría como espacio.
- (c) `npx stryker run`: **sin verificar**. Le toca al Manager. Las líneas 8 y 9 no cambiaron.
- (d) `npm run check` en verde, con `published.spec.ts` incluido.

## Explicación para el usuario
### P-1 — Pruebas de 4 bordes del conteo
El tester agregó 4 pruebas a casos raros del conteo, como un salto de línea entre dos palabras. La app no cambió. Sirven de red de seguridad justo antes de reorganizar la regla en el paso 2.

### P-2 — El grupo de cada carácter
Ahora la app puede recorrer el texto carácter por carácter y decir de cada uno si es vocal, consonante, número u otro; a los espacios no les da grupo (`classifyCharacters`, en `src/counting.ts`). El conteo de las fichas ya no tiene su propio recorrido: suma esa misma lista. Así hay una sola regla, y el color y el número no pueden contradecirse. El archivo nuevo `src/coloredText.ts` traduce cada grupo a un color (`paintPieces`). Los emojis suman en Otros, pero quedan marcados aparte para conservar sus colores (`isEmoji`). En pantalla todavía no cambia nada.

## Estado de las pruebas
- Cierre del lote: revisión estática **ok** (`npm run check`) · unitarias **416/416** (`npm run test:unit`) · E2E completa **180/180** (`npm run test:e2e`).
- No hay integración (la app no tiene servidor ni base de datos). No hay archivo de capturas en este lote.

| Unitarias | Cantidad |
|---|---|
| Antes del lote (según el tester) | 207 |
| Al empezar el coder (con DT-010) | 211 en verde, y 1 archivo que fallaba al importar |
| Del tester en `colored-text.test.ts` | 193, todas en verde (incluye las 40 de control de TC-066) |
| Mías en `src/coloredText.test.ts` | 12 |
| Al cerrar | 416 (211 + 193 + 12) |

- Las pruebas anteriores no se modificaron.
- `git diff -- src/counting.ts`: sin cambios en `VOWELS`, `CONSONANTS`, `DIGIT`, `ONLY_WHITE_SPACE` ni `classify`.
- Busqué `\p{Mn}`, `\p{Me}` y `\p{Cf}` en `src/`: ningún carácter de ese tipo escrito directamente (L-018).
- **Sin verificar:** la CI (no hice push) y Stryker.

## Líneas de `src/` (sin pruebas)
| Archivo | Agregadas | Quitadas |
|---|---|---|
| `src/coloredText.ts` (nuevo) | 31 | 0 |
| `src/counting.ts` | 15 | 4 |
| **Total** | **46** | **4** |

Está dentro del límite de ~200 (el plan estimaba ~55). `src/coloredText.test.ts` suma 49 líneas de pruebas.

## Variables de entorno nuevas
- Ninguna. Tampoco hay dependencias nuevas.

## Desviaciones del plan
- Ninguna.
- Aclaración: `paintPieces` todavía no recibe `pending`, y `TextRange`, `findPending` y `showColoredText` no existen aún. P-4 permite agregar `pending` allí, `findPending` es de P-4 y `showColoredText` de P-3. En este lote ninguna prueba los pide.
- Mis 2 commits van **sin la línea `Co-Authored-By`**: la regla de commit de una línea y la guarda, que bloquea `<` y `>` (L-046), no la permiten. No intenté rodearla.
- Este reporte queda **sin commit**.

## Fallo sin explicar
Ninguno.

## Lecciones propuestas
- Ninguna.

STATUS: DONE

# Lote 2 — VS-003
**Fecha:** 2026-11-30 · **Rama:** feature/VS-003-letras-en-su-grupo (sin push)

## Pasos construidos
| Paso | Commits (test → feat → refactor) | Casos de prueba cubiertos | Razón del rojo |
|---|---|---|---|
| P-3 | `54ed373` `test(acceptance)` (tester) → `de855b0` `feat(P-3): capa de colores` → sin refactor (nada que limpiar) | TC-074, TC-079, TC-080, la parte E2E de TC-065, TC-067, TC-068, TC-069 y TC-071, y TC-081 (regresión) | Antes de escribir código corrí `colored-text.spec.ts`: 49 en rojo y 3 controles en verde, como dijo el tester. Los mensajes que leí fallan porque no existe la capa (`(no colored-text layer)`, 0 elementos `colored-text`). La terminal recorta la salida: no leí los 49 uno por uno |

- No escribí E2E ni unitarias propias. `showColoredText` necesita una página, y las unitarias del proyecto corren sin ella (agregar una sería una dependencia nueva). La cubren las E2E del tester, incluida la de `<b>a</b> &`.
- TC-070 E2E no es de este lote.
- No modifiqué ninguna prueba.

## Explicación para el usuario
### P-3 — Las letras con su color en el campo
El campo donde usted escribe es el mismo de antes, pero ahora sus letras son transparentes. Justo encima hay una "capa de colores" que repite el texto con cada letra pintada (`index.html`). Los toques atraviesan la capa y llegan al campo, así que el teclado, el cursor, pegar y seleccionar siguen siendo los del celular. El lector de pantalla ignora la capa y lee el texto una sola vez. Cada vez que cambia el texto, la app lo vuelve a pintar con la misma lista de grupos que usa para contar (`showColoredText` en `src/coloredText.ts` y una línea en `src/main.ts`). Para que cada color caiga sobre su letra, el campo y la capa comparten en un solo lugar la letra, el relleno y la forma de partir líneas (`src/styles.css`). Ahí mismo se apaga en las dos el *kerning*, el ajuste de espacio entre ciertas parejas de letras. La capa escribe cada carácter como texto, nunca como código de la página, así que algo como `<b>` se ve tal cual.

**Lo que todavía no hace (lotes siguientes):** la capa no se desplaza con el campo cuando el texto pasa de 5 líneas (P-5), y una letra a medio componer todavía se pinta como las demás (P-4).

## Estado de las pruebas
- Revisión estática: **ok** (`npm run check`).
- Unitarias: **416/416** (`npm run test:unit`). No hay integración.
- E2E completa: **232/232** (`npm run test:e2e -- --reporter=dot`, después de `npm run build`). Incluye las 52 de `colored-text.spec.ts` y las E2E anteriores.
- Capturas: **28/28** (`npx playwright test --project=captures --output=_project/slices/VS-003/evidence/capturas/lote-2`, después de `npm run build` sobre `de855b0`). Las imágenes están en esa carpeta. Miré 3 de las 28: estado 3 a 390 en claro, frase de 50 a 320 en oscuro y estado 6 a 320 en claro. En esas 3 los colores se ven en su letra y no noté letras dobles. La revisión visual completa es del designer.
- `git diff` de `src/main.ts`: solo el import, el elemento de la capa y la llamada en `refreshScreen`. **Ninguna** asignación nueva a `textField.value` ni a `setSelectionRange` (DT-003).
- En el CSS compilado (`dist/`) siguen `-webkit-text-size-adjust`, `-webkit-text-fill-color`, `caret-color` y `font-kerning`. Esto no reemplaza la comprobación publicada de P-7 (L-055).

### Sin verificar
- **CI:** no hice push. `expectColorsAligned` no se ha corrido en Linux (L-044).
- **iPhone:** faltan las 3 fotos de la comprobación temprana (plan §2.5). No agregué el ajuste solo para el iPhone, porque depende de lo que muestren. P-3 no está "terminado" según el plan hasta tenerlas.
- **R-3:** no comprobé si WebKit dibuja el emoji del campo aunque su relleno sea transparente (TC-080 (d) no lleva emoji).

## Aviso para el Manager: servidor viejo en el puerto 4173
- En mi primera corrida completa después del código, las pruebas de `colored-text.spec.ts` seguían sin encontrar la capa. Al correr ese archivo solo, igual.
- **Causa:** ya había un servidor en `localhost:4173` que yo no dejé abierto a propósito. Con `reuseExistingServer`, Playwright lo reutiliza **sin compilar**, así que servía la compilación anterior.
- **Comprobado:** tras `npm run build`, sin cambiar código, `colored-text.spec.ts` pasó 52/52 y la suite completa 232/232. Por eso sirve el `dist/` de este worktree.
- No sé quién abrió ese servidor. No lo detuve (no me corresponde). Mientras siga abierto, hay que correr `npm run build` antes de cualquier E2E o captura local. La CI no reutiliza servidor.

## Líneas de `src/` (sin pruebas)
| Archivo | Agregadas | Quitadas |
|---|---|---|
| `src/styles.css` | 52 | 7 |
| `src/coloredText.ts` | 14 | 0 |
| `src/main.ts` | 4 | 0 |
| **Total `src/`** | **70** | **7** |

Aparte, `index.html`: +4 / −1. El plan estimaba ~60 (el diff cuenta también las líneas de CSS que se movieron). Está dentro del límite de ~200.

## Variables de entorno nuevas
- Ninguna. Tampoco hay dependencias nuevas.

## Desviaciones del plan
- Ninguna.
- `font-kerning: none` va en el selector compartido, como aprobó el usuario el 2026-11-30.
- `showColoredText` todavía no agrega el `<br>` final: el plan lo pone en P-5.
- El commit va sin la línea `Co-Authored-By`, igual que en el lote 1: la regla de una línea y la guarda que bloquea `<` y `>` (L-046) no la permiten.
- Este reporte y las capturas quedan **sin commit** (incluido `evidence/capturas/lote-2/.last-run.json`, que genera Playwright).

## Fallo sin explicar
Ninguno. El del servidor viejo quedó explicado arriba.

## Lecciones propuestas
- Antes de una E2E o de capturas en local, compilar (`npm run build`) o confirmar que el puerto 4173 está libre. Con un servidor ya abierto, Playwright prueba la compilación anterior: puede dar un rojo falso, como aquí, o un verde falso sobre código que ya cambió.

STATUS: DONE
