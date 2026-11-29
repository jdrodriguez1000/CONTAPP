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
