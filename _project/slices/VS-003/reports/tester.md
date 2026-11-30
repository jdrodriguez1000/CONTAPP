# Lote 1 — Trabajo A — VS-003
**Fecha:** 2026-11-29

## Resumen
Escribí las pruebas del lote 1 (P-1 y P-2): las 4 de DT-010, el cambio de la carpeta de evidencia publicada y `tests/unit/colored-text.test.ts` (193 pruebas, TC-065 a TC-071). No leí `src/` ni hice commits. DT-010 pasa desde ya, como está previsto. El archivo nuevo está en rojo porque lo que prueba todavía no existe.

## Archivos
| Archivo | Cambio |
|---|---|
| `tests/unit/counting.test.ts` | + 4 pruebas de DT-010; las 25 de antes no cambian |
| `tests/e2e/published.spec.ts:42` | `EVIDENCE` → `_project/slices/VS-003/evidence/published` |
| `tests/unit/colored-text.test.ts` | Nuevo |
| `_project/slices/VS-003/evidence/lote-1-tester.md` | Nuevo (evidencia) |

**Archivo `*-later`:** ninguno. No escribí nada que dependa de pasos posteriores. Sin capturas, porque la pantalla no cambia.

## Cobertura
En la columna del resultado, "rojo" es el de la corrida temporal (ver abajo). En el estado entregado, todo `colored-text.test.ts` falla al importar.

| Caso | Prueba (archivo) | Tipo | Restricción | Resultado (y razón del rojo) |
|---|---|---|---|---|
| DT-010 (4) | `counting.test.ts` | Unitaria | C-006, C-007, C-008, C-015 | **Verde**: prueban comportamiento que ya existe (justificado en P-1) |
| TC-065 (2) | `colored-text.test.ts` | Unitaria | C-001, C-006, C-007, C-008 | Rojo: faltan `paintPieces` y `classifyCharacters` |
| TC-067 (6) | ídem | Unitaria | C-001, C-005 | Rojo: falta `paintPieces` |
| TC-068 (7) | ídem | Unitaria | C-002, C-003, C-004 | Rojo: falta `paintPieces` |
| TC-069 (45) | ídem | Unitaria | C-006, C-007 | Rojo: faltan `paintPieces`, `classifyCharacters` e `isEmoji` |
| TC-070 (7) | ídem | Unitaria | C-008, C-012, C-015 | Rojo: faltan `paintPieces` y `classifyCharacters` |
| TC-071 (7) | ídem | Unitaria | C-014, C-015 | Rojo: faltan `paintPieces` y `classifyCharacters` |
| TC-066 coherencia (79) | ídem | Unitaria | C-001 a C-008 | Rojo: faltan `paintPieces` y `classifyCharacters`. Son 39 textos × 2 funciones, más 1 de texto que parece marcado (`<b>a</b> &`) |
| TC-066 control (40) | ídem | Unitaria (control) | C-001 a C-008, A-001 | **Verde** a propósito (ver abajo) |

**Por qué pasan antes de existir el código (PI-5):**
- **DT-010:** solo usa `countCharacters`, que ya existe. El plan dice que no hay rojo posible.
- **40 controles de TC-066:** comparan el conteo esperado de 39 textos con el `countCharacters` de hoy y comprueban que el texto de 100 mide 100. No prueban nada nuevo. Validan mi tabla de esperados y deben **seguir en verde** cuando `countCharacters` pase a apoyarse en `classifyCharacters` (P-2).

**Bordes que agregué sobre el plan**, todos deducidos de §5.2:
- los 10 dígitos;
- espacio sin salto, espacio ancho y CR+LF (un solo carácter);
- letras en dos piezas en mayúscula;
- `isEmoji` con una tecla sin U+FE0F, la tecla `#`, un pulgar con tono de piel, un indicador regional suelto y U+231A;
- `isEmoji` en `false` con `*`, los 10 dígitos, `ñ`, `?`, `²`, `½` y `´`;
- texto que parece marcado.

**Fuera a propósito:**
- ❤ y ☺ sin selector (borde que espera).
- "façade" (TC-072) y "٣" (TC-071) no están en la lista de TC-066: no entran al campo y la especificación no define su grupo en `classifyCharacters`. En su lugar está "faade".
- Para TC-073 armé un texto de 100 caracteres con conteo 20/21/19/21.

## DT-010: qué rompe cada prueba (criterio (b) de P-1)
**Límite:** no puedo leer `src/counting.ts:8-9` ni correr Stryker. La tabla dice qué **cambio de comportamiento** haría fallar cada prueba. **No está comprobado contra el código ni contra los mutantes reales.** Lo confirma el criterio (c), que corre el Manager con `npx stryker run`.

| Prueba | Esperado | Error que detectaría (hipótesis) |
|---|---|---|
| Prepend + dígito | 0/0/0/1 | La regla del dígito pierde el ancla del inicio (`^`): contaría como número |
| Prepend + espacio | 0/0/0/1 | La regla de "solo espacio" pierde el ancla del inicio: daría 0/0/0/0 |
| espacio + tilde | 0/0/0/1 | La regla de "solo espacio" pierde el ancla del final (`$`): daría 0/0/0/0 |
| `"la\ncasa"` | 3/3/0/0 | El salto de línea deja de tratarse como espacio y suma en Otros. Puede no matar un mutante que no maten ya otras pruebas |

Criterio (a): 207 → 211, las 4 nuevas en verde. Criterio (d): `published.spec.ts` compiló con `npm run check` antes de crear el archivo nuevo, y Playwright lista sus 8 pruebas.

## Resultados de la ejecución
| Comando | Resultado |
|---|---|
| `npm run test:unit` antes de tocar nada | 207 en verde (4 archivos) |
| `npm run test:unit` con DT-010 | 211 en verde |
| `npm run check` con DT-010 y `published.spec.ts` | Verde |
| `npm run check` entregado | **Rojo:** 3 errores, solo en `colored-text.test.ts`: falta el módulo `src/coloredText` (TS2307) y `src/counting` no exporta `classifyCharacters` ni `ClassifiedCharacter` (TS2305). El lint no llega a correr |
| `npm run test:unit` entregado | 211 en verde; 1 archivo falla al importar (`Cannot find module '../../src/coloredText'`, 0 pruebas) |

| Archivo | En el estado entregado | En la corrida temporal |
|---|---|---|
| `counting.test.ts` | 29 en verde (25 + 4) | — |
| `colored-text.test.ts` | Falla el archivo entero | 153 en rojo / 40 en verde (193) |

**Corrida temporal (L-035):** como el import que falta tumba todo el archivo, cambié por un momento solo los 3 imports que no existen por constantes `undefined` con el mismo tipo. Así `check` (tipos **y lint**) quedó en verde y cada prueba falló por su cuenta. Los fallos que leí son `TypeError: ... is not a function`, y las únicas 40 en verde son los controles. La salida llegó recortada, así que no leí las 153 una por una. Restauré los imports reales.

**No demostrado:** los esperados de color (notación, `isEmoji`, piezas) todavía no se han corrido contra ninguna implementación. Si alguno falla después del coder, lo clasifico en el trabajo B.

**E2E:** no ejecuté ninguna. Solo toqué `published.spec.ts`, que necesita `E2E_BASE_URL` y no la forcé. El proyecto `iphone` la ignora (`No tests found`), así que solo comprobé que compila y que se lista con `--project=published --list`. La corrida completa de `npm run test:e2e` es del cierre del coder (plan §4).

- Pruebas del coder: no se separan en este trabajo (`npm run test:unit` las incluye en las 211 en verde).
- Pruebas del tester: ver la tabla por archivo.
- Regresión: la CI (la verifica el Manager). Estará en rojo hasta que el coder entregue P-2.
- Evidencia: `_project/slices/VS-003/evidence/lote-1-tester.md`

## Fallos
| # | Caso | Clasificación | Cómo reproducirlo | Evidencia |
|---|---|---|---|---|
| — | Ninguno: el único rojo es el esperado antes del coder | — | — | — |

## Preguntas para el usuario o el Manager
- **No bloquea este lote.** El plan §5.2 dice que el tester prueba las funciones en `tests/unit/`, pero §4 y §6 no asignan a ningún lote las unitarias de `findPending`, `paintPieces(texto, pending)` ni `showColoredText`. Las dos primeras son de P-4. **Recomendación:** sumar al trabajo A del lote 3 las unitarias de `findPending` (sus 3 ejemplos y los bordes) y de `paintPieces` con `pending`. `showColoredText` necesita una página, así que bastan las E2E.

## Para el coder
- La interfaz que esperan las pruebas es la de §5.2: `isEmoji`, `paintPieces` y el tipo `PaintedPiece` en `src/coloredText`; `classifyCharacters`, `countCharacters` y el tipo `ClassifiedCharacter` en `src/counting`.
- `classifyCharacters` devuelve entradas con exactamente `{ text, group }`, porque se comparan con `toEqual`.

## Fallo sin explicar
Ninguno.

## Lecciones propuestas
- Cuando una unitaria importa un módulo que aún no existe, el rojo es un solo error de importación y `check` no llega al lint. Una corrida temporal con constantes `undefined` tipadas muestra el rojo de cada prueba y revisa el lint antes del coder. Complementa L-035 y L-045.

STATUS: DONE

# Lote 2 — Trabajo A — VS-003
**Fecha:** 2026-11-30

## Resumen
Escribí las pruebas de P-3 sin leer `src/` y sin hacer commits: 52 E2E nuevas (**49 en rojo y 3 controles en verde**) y 28 capturas (en rojo). Lo existente sigue en verde: 180 E2E y 416 unitarias. Con una capa de referencia temporal, ya retirada, las 52 pasan.
**Aviso para el coder:** con la geometría que lista el plan no basta; hace falta `font-kerning: none` en las dos capas (ver "Para el coder").

## Archivos
| Archivo | Cambio |
|---|---|
| `tests/e2e/field-helpers.ts` | Nueva `readVisibleText` (lee la página con la capa oculta con `visibility`, para no perder su desplazamiento); `expectNoNotice` la usa |
| `tests/e2e/didactic-screen.spec.ts` (TC-060) | Usa `readVisibleText`. Los textos esperados no cambian |
| `tests/e2e/typing.spec.ts` (TC-027) | Ídem |
| `tests/e2e/color-helpers.ts` | Nuevo: `readPainted`, `expectPainted`, `countsOf`, `recordChanges`, `recordedChanges`, `expectColorsAligned`, `expectFieldTextHidden` |
| `tests/e2e/colored-text.spec.ts` | Nuevo: 52 pruebas |
| `tests/e2e/captures.spec.ts` | Reescrito con los estados de F-004 del lote 2 |
| `_project/slices/VS-003/evidence/lote-2-tester.md` | Nuevo (evidencia) |

**Archivo `*-later`:** ninguno. No escribí nada de P-4 en adelante; `looks` y `expectRejected` no cambian (lote 3).

## Cobertura
| Caso | Prueba (`colored-text.spec.ts`) | Tipo | Restricción | Resultado y razón del rojo |
|---|---|---|---|---|
| TC-074 (y TC-065 E2E) | "casa" letra por letra y frase pegada: colores y conteos registrados al terminar cada `input` (2) | E2E | C-001, C-006 a C-008 | Rojo: no hay capa |
| TC-074 | Color de cada letra igual al de su ficha; emoji en `--color-text`; se mira también `-webkit-text-fill-color`, claro y oscuro (2) | E2E | C-007 | Rojo: no hay capa |
| TC-074 | Cursor, texto transparente, color y fondo del campo, claro y oscuro (2) | E2E | — | Rojo: el texto del campo no es transparente. **El cursor ya coincide hoy** (`auto` toma el color del texto): esa parte es control |
| TC-074 | Contrato §5.1 a 390 y 320: caja, geometría igual, `pointer-events`, toque que llega al campo, sin animación y sin `::selection` (2) | E2E | — | Rojo: no hay capa |
| TC-074 | Alineación a 390 y 320: frase mezclada, frase de 50 (**agregada**) y 100 "m" (6) | E2E | A-001 | Rojo: no hay capa |
| TC-074 (control de la herramienta) | Capa corrida 2 px a un lado y hacia abajo: la medida debe fallar (2) | E2E | — | Rojo: no hay capa. En verde cuando exista |
| TC-067 | 6 palabras pegadas | E2E | C-001, C-005 | Rojo: no hay capa |
| TC-068 | 7 palabras | E2E | C-002 a C-004 | Rojo: no hay capa |
| TC-069 | 7: dígitos, signos, ©®™ sin y con selector, familia, bandera | E2E | C-006, C-007 | Rojo: no hay capa |
| TC-071 | á y ñ en dos piezas, "MAÑÁ" en dos piezas, ²½ªº´, 1️⃣, y "٣" en el campo vacío y con "a1" (6) | E2E | C-014, C-015 | Rojo: no hay capa. En "٣" el rechazo ya funciona hoy; falla al leer los colores |
| TC-079 | Contraste ≥ 4,5:1 medido en los `span` de los 4 grupos, claro y oscuro (2) | E2E | — | Rojo: no hay capa |
| TC-080 (a) **control** | Atributos del campo con texto | E2E | C-009 | **Verde** a propósito |
| TC-080 (b) | `aria-hidden` y texto de la capa igual al del campo | E2E | C-013 | Rojo: no hay capa |
| TC-080 borde (R-11) | `<b>a</b> &` se pinta como texto, sin crear elementos | E2E | — | Rojo: no hay capa |
| TC-080 (c) | Árbol accesible: el texto una sola vez y sin nombres de colores. Exige antes la capa pintada, porque sin ella pasaría sin probar nada | E2E | C-013 | Rojo: no hay capa |
| TC-080 (d) | El campo no dibuja letras propias, claro y oscuro (2) | E2E | — | Rojo: 938 píxeles dibujados por el campo |
| TC-080 (e) **control** | Textos visibles aprobados, sin avisos ni propuestas | E2E | C-009, C-013 | **Verde** |
| TC-080 (f) **control** | Peticiones solo a la app, ninguna con el texto, nada guardado | E2E | C-010 | **Verde** |
| TC-081 | Pruebas existentes sin cambios de F-003 | E2E | C-012 | **Verde** (control). En `didactic-screen.spec.ts` solo cambió TC-060 |

**Por qué hay verdes antes del código (PI-5):** TC-080 (a), (e) y (f) y TC-081 son los controles que fija el plan. Las 180 E2E que ya existían siguen en verde con la función compartida, como se esperaba.

**Que se pueden cumplir y que muerden (L-045):** inyecté desde la prueba una capa de referencia hecha solo con el plan. Con ella pasan las 52 E2E y las 28 capturas. La capa corrida 2 px difiere 52 a 60 % (límite 3 %) y la bien puesta, 0 %. Detalle en la evidencia.

## Cómo medí (diferencias con §5.3)
- `expectColorsAligned`: como dice el plan, tolerancia sin cambios (±1 px y 3 %). Se usa solo en modo claro (tinta negra). Antes de medir exige que exista la capa y que el texto del campo sea transparente: sin eso, hoy **pasaría en falso**, porque compararía el texto del campo consigo mismo. No mide el borde ni las esquinas redondas.
- `expectFieldTextHidden`: en vez de comparar con una captura del campo vacío, exige **0 píxeles distintos del fondo** dentro del campo con la capa oculta. Comprueba lo mismo sin tocar el valor del campo.
- Los estilos de medición se ponen desde el código (no con `<style>`), para que sirvan en P-7 con las cabeceras de la versión publicada. **No lo probé** contra una publicada.

## Capturas (28)
`npx playwright test --project=captures --output=_project/slices/VS-003/evidence/capturas/lote-2`

En claro y oscuro, a 390 × 844 y 320 × 568: `estado-1-vacio`, `estado-2-pinguino` (foco), `estado-2b-frase-50` (foco), `estado-3-con-texto`, `estado-6-limite-100` y `estado-7-rechazo-c-cedilla`. Además, `estado-2-teclado-pinguino` y `estado-2b-teclado-frase-50` a 390 × 427.
- Cada captura exige antes el valor, los conteos y las letras pintadas que cuadran con ellos. Por eso hoy fallan todas.
- El estado 6 usa la frase de 100 de la maqueta y se toma **arriba del todo**. La maqueta muestra a 320 una vista desplazada al final, que depende de P-5.
- No las corrí con `--output`: la carpeta `evidence/capturas/lote-2/` la genera el coder.

## Para el coder
- La interfaz es la de §5.1: `data-testid="colored-text"`, hermano siguiente de `text-field`, dentro de `.field-box`; cada `span` con **solo** una clase `char--*` y **un** grafema; espacios como nodos de texto. `readPainted` marca con `?` cualquier hijo fuera del contrato.
- **Kerning** (el ajuste de espacio entre ciertas parejas de letras): en el campo el texto va seguido y en la capa cada letra va en su `span`, así que la capa lo pierde. Con mi referencia, la frase de 50 a 320 px difiere 4,8 % y la prueba falla; a 390 px difiere 0,6 % y pasa. Con `font-kerning: none` en el selector compartido `.field, .colored-text` queda en 0 %. No hizo falta apagar las ligaduras. Está medido con mi referencia en WebKit de Windows, no con su código, ni en la CI ni en el iPhone.
- 100 "m" pasan de 5 líneas. Hasta P-5 la prueba pone el `scrollTop` del campo en 0 antes de medir.

## Resultados de la ejecución
- Pruebas del coder: `npm run test:unit` da 416 en verde (incluye las mías del lote 1; no se separan)
- Pruebas del tester: `colored-text.spec.ts` 3 en verde / 49 en rojo; capturas 0 / 28; E2E existentes 180 en verde
- `npm run check`: verde
- Regresión: la CI (la verifica el Manager). Estará en rojo hasta que el coder entregue P-3. `expectColorsAligned` **no se ha corrido en la CI** (L-044): hay que mirarlo allí antes de dar por bueno el verde
- Evidencia: `_project/slices/VS-003/evidence/lote-2-tester.md`

## Fallos
| # | Caso | Clasificación | Cómo reproducirlo | Evidencia |
|---|---|---|---|---|
| — | Ninguno: el único rojo es el esperado antes del coder | — | — | — |

No leí uno por uno los 49 mensajes, porque la terminal recorta la salida. Lo que sí leí está en la evidencia, y las 52 pasan con la referencia.

## Preguntas para el usuario o el Manager
- **No bloquea. TC-070 E2E:** el paquete dice "E2E de TC-067 a TC-071" y §4 repite el rango en el lote 2, pero §3 (P-3 y P-5), la fila del lote 3 y §6 ponen TC-070 E2E en P-5. **No la escribí.** Recomendación: dejarla en el lote 3.
- **No bloquea. `font-kerning: none`:** el plan §2.3 y §5.1 no lo incluyen en la geometría compartida. Apagarlo cambia muy poco el espacio entre algunas letras frente a la app de hoy (en la frase de 50 a 390 px vi 1 px al final de la línea). Recomendación: aceptarlo, sumarlo al selector compartido y al plan, y confirmarlo con las fotos de §2.5. No lo exijo como propiedad en la prueba de estilos: lo vigila la de alineación.
- **No bloquea. Alineación más allá de la línea 5:** en este lote solo se miden las 5 líneas visibles desde arriba. El resto lo cubre TC-084 en el lote 3.
- R-3 (el campo podría dibujar el emoji aun con el texto transparente): **sin verificar**. El texto de TC-080 (d) no lleva emoji, como fija el plan.
- Sigue en pie la pregunta del lote 1 sobre las unitarias de `findPending` y `paintPieces(texto, pending)` para el lote 3.

## Fallo sin explicar
Ninguno. El único fallo inesperado de la calibración (4,8 %) quedó explicado: desaparece al apagar el kerning.

## Lecciones propuestas
- Antes del coder, probar las E2E de pantalla contra una implementación de referencia inyectada desde la prueba y luego retirarla: el rojo "no existe el elemento" no demuestra que la prueba se pueda cumplir ni que su medida muerda. Aquí además mostró que al plan le faltaba una propiedad de estilo. Complementa L-045.
- Partir un texto en un `span` por letra le quita el kerning: dos capas que deben coincidir necesitan `font-kerning: none` en ambas. La diferencia solo se vio en una de las 6 combinaciones de texto y ancho, así que conviene medir con frases reales y en varios anchos.
- Una comparación entre "solo A" y "solo B" debe exigir primero que B exista: sin la capa, la medida de alineación habría pasado en falso.

STATUS: DONE

# Lote 3 — Trabajo A — VS-003
**Fecha:** 2026-11-30

## Resumen
Escribí las pruebas de P-4 y P-5 sin leer `src/` y sin hacer commits: 63 E2E nuevas (**24 en rojo, 39 controles en verde**), 38 unitarias (**37 en rojo, 1 control**) y 28 capturas nuevas (**12 en rojo, 16 en verde**). Lo existente sigue en verde. Con una referencia temporal, ya retirada, pasan las 115 de `colored-text.spec.ts` y las 454 unitarias.
**Aviso:** no pude correr `npm run build` aparte ni comprobar que el puerto 4173 estuviera libre (ver Preguntas, 1).

## Archivos
| Archivo | Cambio |
|---|---|
| `tests/e2e/field-helpers.ts` | `expectRejected` compara también la notación, el texto de la capa y el color de cada `span`, antes y después |
| `tests/e2e/color-helpers.ts` | Nuevas `compose`, `expectSameScroll` y `scrollField`; `recordChanges` acepta qué eventos anota; la medida de alineación lee el fondo en el relleno izquierdo (tolerancias iguales) |
| `tests/e2e/colored-text.spec.ts` | + 63 pruebas |
| `tests/e2e/captures.spec.ts` | + estados 4 (4a, 4b, 4c), 5 (arriba, medio, abajo) y 7b (`faade`). Los del lote 2 no cambian |
| `tests/unit/colored-text-pending.test.ts` | Nuevo: `findPending` y `paintPieces(texto, pending)`. Va aparte para que las unitarias de antes sigan corriendo en el rojo |
| `_project/slices/VS-003/evidence/lote-3-tester.md` | Nuevo (evidencia) |

**Archivo `*-later`:** ninguno. No escribí nada de P-6 en adelante (TC-078, estado 8 ni `published.spec.ts`).

## Cobertura
| Caso | Prueba (archivo) | Tipo | Restricción | Resultado y razón del rojo |
|---|---|---|---|---|
| TC-070 | `colored-text.spec.ts` (5): espacios sin `span`, tabulación y salto, vaciar, solo blancos | E2E | C-008, C-012 | **Verde** (control) |
| TC-072 | ídem (8): "ç" al final, en medio y al principio; "façade" en claro y oscuro; sobre una selección; 2 controles de que `expectRejected` ve los colores | E2E | C-011, C-016 | **Verde** (control) |
| TC-073 | ídem (2): 100 con 2 emojis, 20/21/19/21; el 101 en 3 posiciones, claro y oscuro | E2E | A-001 | **Verde** (control) |
| TC-075 | ídem (4): los 3 pasos del plan y un borde con emoji | E2E | C-001, C-006 | **Verde** (control) |
| TC-076 | ídem (12): los 4 de TC-044, más "sin ningún rechazo" y un control de la herramienta, cada uno con atajo y con orden de edición | E2E | C-011, C-016 | **Verde** (control) |
| TC-077 | ídem (3): recargar; volver atrás con "casa" y con 8 líneas | E2E | C-010, C-012 | **Verde** (control) |
| TC-083 | ídem (12): la ü en claro y oscuro, "¨", en medio, sobre una selección, campo vacío, "á" en dos piezas, fin con `input`, cancelar, dos seguidas, "ç", carácter 101 | E2E | C-001, C-011, C-012, C-014, A-001 | **12 en rojo:** la letra en composición se pinta y se cuenta |
| TC-083 | `colored-text-pending.test.ts` (38) | Unitaria | C-001, C-014 | **37 en rojo:** `findPending is not a function` y `paintPieces` ignora `pending`. 1 control en verde |
| TC-084 | `colored-text.spec.ts` (17), a 390 y 320: 55 caracteres; arriba, medio y abajo; "intro" y "a" al final; subir con el cursor; 100 "m" abajo. Además: texto corto con "intro", borrar el final y vaciar, y control con la capa atrasada 2 px | E2E | A-001, C-008, C-012 | **12 en rojo:** la capa no sigue el desplazamiento y falta el `<br>`. **5 en verde:** los 55 caracteres, arriba del todo y el control |

**Por qué hay verdes antes del código y que sí muerden (L-045):** la capa ya se repinta con cada cambio desde P-3, como dice el plan. Con daños inyectados fallaron las 22 de TC-070, 072, 073, 075 y 077 de una misma corrida, y las 3 de TC-077 solas con "queda una letra al volver". En TC-084, "arriba del todo" pasa porque los dos desplazamientos están en 0.

**Ojo con TC-076:** con la capa sin repintar tras deshacer o rehacer, **las 8 pruebas copiadas de TC-044 siguen en verde**. Solo fallan las 2 "sin ningún rechazo" que agregué. Mi inferencia es que en las otras deshacer no cambia el texto tras un rechazo o una reescritura (DT-003). El daño que pide el plan P-4 sí se detecta, pero gracias a ese caso.

## Capturas (56: 28 del lote 2 y 28 nuevas)
Comando del coder: `npx playwright test --project=captures --output=_project/slices/VS-003/evidence/capturas/lote-3`
- Todas en claro y oscuro, a 390 × 844 y 320 × 568.
- `estado-4a-manteniendo-la-u`, `estado-4b-letra-en-espera` y `estado-4c-entra-la-u`. La burbuja del teclado y el subrayado de la letra en espera son del iPhone y **no salen** en la composición simulada.
- `estado-5-ocho-lineas-arriba`, `-medio` y `-abajo` (esta, con foco y escribiendo). Cada una exige el alto tope (≈ 176 px), texto escondido (L-020) y la capa desplazada igual que el campo.
- `estado-7b-pegar-facade`; se conserva `estado-7-rechazo-c-cedilla`.
- El estado 6 se sigue tomando arriba del todo. Como a 320 cabe en 5 líneas en Windows (hallazgo del designer), el desplazamiento lo muestra el estado 5, hecho con saltos de línea.
- Las corrí **sin** `--output`; la carpeta `lote-3` la genera el coder.

## Para el coder
- La interfaz es la de §5.1 y §5.2. Durante la composición, los conteos son los del texto aceptado, la parte pendiente va como nodo de texto y la app no cambia el valor ni el cursor.
- La composición también puede terminar con un `input` sin `isComposing`.
- El `<br>` va solo si el texto termina en `"\n"`, y es el último hijo.
- Tras "intro" y "a" al final, la prueba acepta hasta 10 px por debajo de lo visible (el relleno inferior).
- El lint limita la complejidad a 10: mi `findPending` de referencia, en una sola función, daba 14.

## Resultados de la ejecución
- Pruebas del coder: no se separan en este trabajo (van dentro de las unitarias en verde)
- Unitarias: 417 en verde (416 de antes + 1 control) / 37 en rojo
- E2E (`npm run test:e2e`, 295): 271 en verde / 24 en rojo, todas de TC-083 y TC-084. Los 8 archivos E2E que ya existían, corridos aparte: 180 en verde. Las 52 del lote 2 siguen en verde
- Capturas: 44 en verde / 12 en rojo
- `npm run check`: **rojo esperado**, 5 errores de tipos solo en `colored-text-pending.test.ts`. Con el estado entregado el lint no llega a correr; en la corrida temporal sus 2 únicos errores fueron un import sin usar (retirado) y la complejidad de la referencia
- Regresión: la CI (la verifica el Manager). Estará en rojo hasta que el coder entregue P-4 y P-5. Las medidas con el campo desplazado **no se han corrido en la CI** (L-044)
- Evidencia: `_project/slices/VS-003/evidence/lote-3-tester.md`

## Fallos
| # | Caso | Clasificación | Cómo reproducirlo | Evidencia |
|---|---|---|---|---|
| 1 | TC-083, borde "á" en dos piezas (calibración) | **Error de mi prueba**, corregido | Exigía que "pa" + tilde suelta terminara en "pá"; TC-041 fija que un signo suelto tras "casa" no entra | `lote-3-tester.md` |

Aparte de eso, el único rojo es el esperado antes del coder.

## Preguntas para el usuario o el Manager
1. **Compilación y puerto 4173.** El paquete me pedía correr `npm run build` y confirmar el puerto libre. Mi guarda no permite ninguna de las dos cosas. Playwright compila solo si el puerto está libre; si no, reutiliza el servidor. La app servida incluye P-3 (las 232 E2E de antes en verde), pero **no puedo demostrar que la compilación fuera nueva**. **Recomendación:** que el Manager compruebe el puerto antes de verificar mi rojo, y que el coder haga las dos cosas antes de su verde. Para otros lotes: agregar a mi guarda el comando exacto, o usar una configuración que no reutilice el servidor.
2. **Criterio no verificable: borrar mientras se compone.** §5.2 dice que `findPending` da `undefined` si los textos son iguales y, si no, un rango con `start < end`. Si solo se borró ("casa" → "cas") no queda rango, y no está dicho qué devuelve. Tampoco qué muestran las fichas: con los conteos "de antes" y los colores del texto nuevo no cuadrarían (CA-23). Mi unitaria solo exige que no dé un rango vacío y no hay E2E. **Recomendación:** `undefined`, y confirmar en P-8 si el teclado del usuario llega a ese caso.
3. **No bloquea. Tilde suelta al terminar una composición:** en la calibración, "pa" + U+0301 y `compositionend` dejó "pa". Coincide con TC-041, pero D-018 dice que una tilde pegada entra si forma una letra del español. Es una situación simulada que no sé si el iPhone produce; no la marco como defecto. **Recomendación:** no cambiar nada en este lote y mirar "pingüino" y "Mamá" con el teclado real (P-8, punto 1).
4. **Fotos del iPhone:** la alineación real sigue **sin confirmar** desde mis pruebas. Durante mi sesión `git status` mostró sin seguimiento `_project/slices/VS-003/evidence/fotos-iphone-lote-2/`. No la creé, no la abrí y no la toqué. Conviene revisarla antes de que el coder avance y de cualquier `git add`.
5. **Aviso menor:** al empezar ejecuté `cd src` sin necesitarlo. No leí ni listé nada ahí. La terminal quedó en esa carpeta, por eso usé `npm run …`, que corre desde la raíz.

## Fallo sin explicar
Ninguno.

## Lecciones propuestas
- Una prueba de deshacer o rehacer necesita un caso en el que el texto **sí cambie**, comprobado con una aserción. Si el deshacer está congelado, "todo estado visto es válido" pasa aunque la capa no se repinte.
- Una medida por píxeles hecha sin desplazamiento puede dejar de servir con él: el punto donde se lee el fondo debe quedar donde nunca llega el texto.
- Si el paquete pide un paso (compilar, revisar un puerto) que la guarda del agente no permite, el Manager lo hace antes o ajusta la guarda. Complementa L-038.

STATUS: DONE

# Lote 3 — Trabajo B (fallo de la CI) — VS-003
**Fecha:** 2026-11-30

## Resumen
Los 2 rojos de la CI son un **error de mi prueba**, no un defecto de la app. Exigía un sobrante de máximo 10 px, un número fijo que dependía de cómo cada máquina ubica el cursor (L-044). Ahora el máximo sale de los estilos del campo. En local: `colored-text.spec.ts` 115/115, las 4 capturas afectadas y `npm run check` en verde. **Falta confirmarlo en la CI (Linux).** No leí `src/` ni hice commits.

## Clasificación y razonamiento
1. **El número no tenía base.** Lo justifiqué como "el relleno inferior", pero el relleno mide 8 px, no 10. En Windows el sobrante es 9 px: quedaba 1 px de margen. Linux deja 11.
2. **En local, la app se comporta igual que el navegador solo.** Un `<textarea>` copiado del campo, sin los escuchadores puestos sobre él, deja el mismo sobrante (9 px) y las mismas medidas (297 y 172), con las mismas teclas. Esto se midió solo en Windows y a 390 px.
3. **De dónde sale la diferencia (inferencia, no la medí en Linux):** el navegador desplaza el campo lo justo para mostrar el cursor, y no baja el relleno completo. La posición y el alto del cursor dependen de la letra de cada máquina, y Linux usa otra. Que se repita igual en cada corrida concuerda con esto y no con una prueba inestable.
4. **No es del entorno como falla de la máquina:** la CI mide bien; la prueba suponía las medidas de Windows. La capa seguía al campo (según el paquete, `expectSameScroll` pasaba).

## Corrección
Nueva `expectLastLineInSight` en `color-helpers.ts`. El sobrante máximo es:

`relleno inferior + (alto de línea − tamaño de letra) / 2 + 1` = 8 + 3,6 + 1 = **12,6 px**

- **Qué significa:** puede quedar oculto el relleno y, como mucho, el espacio vacío que la línea tiene debajo de las letras, más 1 px de redondeo.
- **Por qué no depende de la máquina:** los tres valores se leen del CSS del campo. Dónde deja el navegador el sobrante sí varía, pero el límite no.
- **Cuánto exige:** es mucho menos que una línea (31,2 px).
- **Lo demás no cambió:** `expectSameScroll`, el `<br>` final y `expectColorsAligned`.

| Archivo | Cambio |
|---|---|
| `tests/e2e/color-helpers.ts` | + `expectLastLineInSight` |
| `tests/e2e/colored-text.spec.ts` | La prueba "escribir al final" la usa en vez de `<= 10` |
| `tests/e2e/captures.spec.ts` | `estado-5-ocho-lineas-abajo` tenía el mismo `<= 10`: ahora usa la misma función |

El nuevo límite es más amplio que el anterior (12,6 contra 10). No es para ocultar un fallo de la app: la prueba sigue fallando desde 13 px.

## Cobertura
| Caso | Prueba (archivo) | Tipo | Restricción | Resultado |
|---|---|---|---|---|
| TC-084 | "escribir al final intro y luego a", 390 y 320 (`colored-text.spec.ts`) | E2E | C-008 | Verde en local |
| TC-084 | `captura estado-5-ocho-lineas-abajo`, 2 anchos × 2 modos (`captures.spec.ts`) | Captura | A-001 | 4 en verde en local |

**Muerde:** con daños temporales, 8 de 12 corridas en rojo y 4 en verde, como se esperaba (390 y 320):
- **En rojo:** la capa sin seguir al campo (-116 px); el campo dejado arriba, donde estaba antes de las teclas (125 px por debajo); sobrantes de 13 y 14 px. Un campo que baje una línea de menos deja más de 31 px, así que también fallaría.
- **En verde:** sobrantes de 11 px (el de Linux) y 12 px.

## Resultados de la ejecución
- Pruebas del coder: no las corrí.
- Pruebas del tester: `colored-text.spec.ts` 115 en verde / 0 en rojo; 4 capturas en verde. `npm run check` sin errores.
- Regresión: la CI (la verifica el Manager). Con 11 px, Linux queda 1,6 px dentro del límite, pero **esta versión no se ha corrido en la CI**.
- Evidencia: `_project/slices/VS-003/evidence/lote-3-ci-tc084.md`

## Fallos
| # | Caso | Clasificación | Cómo reproducirlo | Evidencia |
|---|---|---|---|---|
| 1 | TC-084, "escribir al final", 390 y 320 | **Error de mi prueba**, corregido en local | La versión de 70971e0 en la CI de Linux: 11 contra un máximo de 10 | CI 46445625419 (paquete del Manager); `lote-3-ci-tc084.md` |

## Preguntas para el usuario o el Manager
1. **No bloquea. Letras que bajan (g, j, p, q, y) en la última línea.** Con 11 px de sobrante quedan ocultos 3 px de la caja de la última línea. Según el CSS caben en el espacio bajo las letras (3,6 px), pero algunas letras dibujan su parte baja más allá de su tamaño nominal. **No verifiqué** si en Linux o en el iPhone se recorta 1 o 2 px de esa parte; mis pruebas escriben "a" al final, que no baja. En local, la app deja el mismo sobrante que un campo sin su código. **Recomendación:** no cambiar la app y, en P-8 punto 6, escribir al final una palabra como "pingüino" y mirar en la foto que se vea completa.
2. **Redacción del plan (P-5).** "El campo queda abajo del todo" no significa 0 px: en la medida local el navegador deja 9 px, casi todo relleno. La prueba lo interpreta como "la línea que se escribe queda a la vista". **Recomendación:** mantener esa lectura.

## Fallo sin explicar
Ninguno. El único rojo extra fue el de la corrida del control: al devolver el foco desde el `<textarea>` copiado, cambió el desplazamiento del campo. El control ya está retirado.

## Lecciones propuestas
- Una tolerancia en píxeles se calcula con los estilos medidos en la misma prueba, no con el sobrante que se ve en una máquina. Si en local queda a 1 px del límite, es una señal de que fallará en otra. Complementa L-044.
- Para saber si una medida la produce la app o el navegador, sin leer el código: repetirla en una copia del elemento que no tenga el código de la app.

STATUS: DONE

# Lote 4 — Trabajo A — VS-003
**Fecha:** 2026-11-30

## Resumen
Escribí TC-078, el estado 8 de las capturas y TC-074, TC-077, TC-078 y TC-080 publicadas, sin leer `src/` y sin hacer commits. **TC-078 pasa en local**, como control: no encontré nada que obligue a un `fix(P-6)`. Las publicadas compilan y aparecen en la lista, pero **no se han ejecutado**.
**Ojo:** la E2E completa con 8 procesos dio **286 en verde y 19 en rojo** en archivos de lotes anteriores. Esos 6 archivos pasan 136/136 con 1 proceso (ver "Fallo sin explicar").

## Archivos
| Archivo | Cambio |
|---|---|
| `tests/e2e/colored-text.spec.ts` | + 10 pruebas de TC-078. La TC-080 del árbol accesible usa ahora `expectReadOnce` |
| `tests/e2e/captures.spec.ts` | + estado 8 (4 pruebas, 8 imágenes). Los estados 1 a 7 no cambian |
| `tests/e2e/published.spec.ts` | + TC-074, TC-077, TC-078 y TC-080 publicadas. TC-055 comparte con TC-080 la escucha y la revisión de peticiones (mismas comprobaciones). `EVIDENCE` ya apuntaba a VS-003 |
| `tests/e2e/color-helpers.ts` | Pasan aquí, desde `colored-text.spec.ts`, las lecturas de colores. Nuevas: `expectModeLooks`, `markDocument`, `expectSameDocument`, `expectReadOnce` |
| `tests/e2e/field-helpers.ts` | + `changeMode` |
| `_project/slices/VS-003/evidence/lote-4-tester.md` | Nuevo (evidencia) |

Moví las ayudas para que las publicadas usen el mismo código que sí corre en local. No toqué `playwright.config.ts` ni el servidor. **Archivo `*-later`:** ninguno.

## Cobertura
| Caso | Prueba (archivo) | Tipo | Restricción | Resultado y razón |
|---|---|---|---|---|
| TC-078 | `colored-text.spec.ts` (2): claro → oscuro → claro con el cursor en 3; oscuro → claro → oscuro con texto seleccionado (1 a 5). Marca en `window` | E2E | — (CA-28) | **Verde** (control) |
| TC-078, bordes | ídem (2): escribir y borrar tras cambiar de modo; campo vacío | E2E | C-012 | **Verde** (control) |
| TC-078, herramienta | ídem (6): vocal, número, borde, imagen o cursor fijos en claro; recarga que pierde la marca | E2E | — | **Verde**: la comprobación falla como debe |
| TC-078, estado 8 | `captures.spec.ts` (4): 390 y 320, claro → oscuro y oscuro → claro, antes y después | Captura | — | **Verde** |
| TC-074 publicada | `published.spec.ts`: pegar la frase, `OCVCVO_NNNNO_E`, 2/2/4/4, colores en claro, `caret-color`, `-webkit-text-fill-color`, alineación; `tc-074-letras-claro.png` | E2E publicada | C-001, C-006, C-007, C-008 | **Sin ejecutar** |
| TC-078 publicada | ídem: oscuro y vuelta a claro sin recargar; `tc-078-letras-oscuro.png` | E2E publicada | — | **Sin ejecutar** |
| TC-077 publicada | ídem: "casa" letra por letra y recargar; capa vacía, 0/0/0/0 | E2E publicada | C-010, C-012 | **Sin ejecutar** |
| TC-080 publicada | ídem: "mi casa 7"; capa con `aria-hidden`, texto leído y visto una sola vez, corrector apagado, peticiones al origen, nada guardado | E2E publicada | C-009, C-010, C-013 | **Sin ejecutar** |

**Qué compara TC-078 en cada modo** (en una sola comparación, L-051): clase y color de cada `span`, color de la capa (espacios y emoji), cursor, color, relleno y fondo del campo, y por ficha el número, los 4 bordes y el `::before` (que además exige que la imagen exista y tenga máscara). Después de cada cambio: texto, cursor o selección, notación, texto de la capa y conteos iguales, la misma página y ningún aviso.

## Demostración L-045
Inyecté `.char--vowel { color: rgb(198, 40, 40) !important; }` en las 2 pruebas principales: **2 de 2 en rojo**, con `the colors of the screen are the ones of dark mode`, y lo único distinto eran las 2 vocales (esperado `rgb(255, 123, 114)`, recibido `rgb(198, 40, 40)`). La que empieza en claro falla al pasar a oscuro; la que empieza en oscuro, en la primera lectura. Ya retiré la línea. Los 5 controles permanentes de color repiten la idea, pero solo exigen que falle esa comparación, no revisan la diferencia.

## Cifras y tolerancias
- **TC-078 y estado 8:** ninguna tolerancia en píxeles (colores exactos). La comparación se reintenta hasta 1 s porque el plan no fija un tiempo para el cambio de modo.
- **TC-074 publicada:** no agrega tolerancias; usa `expectColorsAligned` (±1 px y 3 %, plan §5.3; no salen de estilos, son las del plan). Margen medido en local con la misma frase, a 390 y 320: **0 px de 1** y **0 % de 3 %**. Falta medirlo en la versión publicada.

## Rojo y verde de las publicadas (los corre el Manager)
- **Rojo (preview del lote 1):** en las 4 nuevas, el primer fallo debe decir `the layer of colors` (cantidad esperada 1, recibida 0). En TC-074 sale después de que pasen los conteos. Si una falla antes o con otro mensaje, ese rojo no vale.
- **L-050:** en el rojo, las pruebas que ya existían sí guardan fotos en `evidence/published/`. Hay que borrarlas antes del verde.
- **No verificado:** que la medida de alineación funcione con las cabeceras de la plataforma. Mi inferencia es que sí, porque no descarga nada, pero solo la corrida lo dirá.

## Capturas (64: 56 de antes y 8 nuevas)
- Comando del coder: `npx playwright test --project=captures --output=_project/slices/VS-003/evidence/capturas/lote-4`
- Nuevas: `estado-8-cambio-de-modo`, con los archivos `estado-8a-antes-del-cambio-…` y `estado-8b-despues-del-cambio-…`. El final del nombre dice el sentido (`claro-a-oscuro` u `oscuro-a-claro`).
- Cada par sale de la misma página: texto, foco y cursor en 3, con la marca comprobada. La foto **no muestra el cursor** (Playwright lo oculta); su color lo comprueba la aserción.
- Las corrí sin `--output`, y miré el par de 390 claro → oscuro. La carpeta `lote-4` la genera el coder.

## Resultados de la ejecución
- Pruebas del coder: no se separan (van dentro de las unitarias)
- Unitarias: 461 en verde / 0 en rojo
- E2E completa, estado final, 8 procesos: **286 en verde / 19 en rojo**. Los 6 archivos afectados con `--workers=1`: 136 / 0
- `colored-text.spec.ts`: sin fallos (125/125 solo y sin fallos en la completa)
- Capturas: 60 en verde / 0 en rojo. Después de esa corrida solo agregué `changeMode` y `expectReadOnce` y ajusté las publicadas; las capturas no usan esas dos ayudas y no las repetí
- Publicadas: sin ejecutar; `npm run check` en verde y 12 listadas
- Regresión: la CI (la verifica el Manager)
- Evidencia: `_project/slices/VS-003/evidence/lote-4-tester.md`

## Fallos
| # | Caso | Clasificación | Cómo reproducirlo | Evidencia |
|---|---|---|---|---|
| 1 | 19 pruebas de lotes anteriores (TC-016, 017, 021, 024, 053, 054, 063, 064 y la de P-3 del campo que crece) | **Sin clasificar**: no veo un defecto de la app ni un error en una aserción | `npm run test:e2e -- --reporter=dot` en este equipo | `lote-4-tester.md` |

Ningún defecto de la app en TC-078: **no hace falta `fix(P-6)`** según las pruebas en local.

## Preguntas para el usuario o el Manager
1. **No bloquea. Alcance de las publicadas.** Seguí el plan P-7: TC-077 publicada solo recarga; "volver atrás", que también está en TC-077 de F-004, queda probado en local. TC-074 publicada pega la frase en claro; lo de letra por letra lo cubre TC-077 publicada y el modo oscuro, TC-078 publicada. **Recomendación:** dejarlo así.
2. **No bloquea. Lecciones del paquete.** No encontré L-067 a L-070 en `_persistence/` de esta carpeta. Apliqué lo que el paquete dice de L-067, L-068 y L-070.

## Fallo sin explicar
- **Qué:** 19 de 305 E2E en rojo, en 6 archivos. En el resumen de la salida, 18 agotan los 30 s de la prueba y TC-024 agota una espera de 5 s.
- **Comando:** `npm run test:e2e -- --reporter=dot` (8 procesos, 12,9 min). **Falló en 1 de 1** corrida completa.
- **Un intento de aclararlo:** los 6 archivos con `--workers=1`: **136/136 en verde** (8,2 min). No repetí la corrida completa.
- **Inferencia, sin demostrar:** carga del equipo al correr 8 WebKit a la vez. Las que fallan no llaman a `changeMode`, lo único que agregué a `field-helpers.ts`, pero **no comparé con una corrida completa sin mis cambios**. En el lote 3 anoté 271 verdes y 24 rojos, todos esperados de TC-083 y TC-084.
- **Evidencia:** lista y cifras en `lote-4-tester.md`. No copié la salida completa.
- **Recomendación:** que el Manager mire la CI sobre el commit y que el coder no dé su cierre por verde sin una E2E completa en verde. Si se repite, mandarlo al debugger. No subí tiempos ni cambié la configuración.

## Lecciones propuestas
- Una prueba publicada que no se puede correr antes de tener la preview debe usar las mismas ayudas que una prueba local. Así, lo único sin ejercitar es su recorrido.
- Para probar un cambio sin recargar se deja una marca en la página y se demuestra que una recarga la borra. Sin ese control, "sin recargar" no está probado.

STATUS: DONE

# Ronda 1 — Trabajo A — VS-003
**Fecha:** 2026-11-30

## Resumen
Escribí en `tests/e2e/colored-text.spec.ts` las pruebas de BRK-U-1, BRK-U-2 y BRK-C-1 (52) y corregí una mía de TC-083 que contradecía la regla aprobada. Antes del coder, el archivo da **152 en verde y 25 en rojo**: 24 pruebas de los hallazgos y el TC-083 corregido. Probé solo en WebKit de Windows; **en Linux (CI) y en el iPhone no está comprobado**.

Para BRK-U agregué en `color-helpers.ts` la ayuda `readLines`, que compara **qué texto queda en cada línea** del campo y de la capa. Las líneas del campo se leen con Inicio y flecha abajo (sirve en Windows y Linux, no en macOS). Las de la capa se miden con la posición de cada carácter. El umbral es media altura de línea, leída del estilo (L-068). No usa funciones de la app.

## Cobertura
Todas están en `tests/e2e/colored-text.spec.ts`, son E2E y ninguna depende de una restricción dura nueva.

| Caso | Pruebas | Trazas | Resultado y razón del rojo |
|---|---|---|---|
| BRK-U-1, frases letra por letra a 390 y 320 (las 7 del reporte y las 2 de la prosa) | 18 | F-004 §5.6, CA-22, CA-25 | **11 rojas** (7 a 390, 4 a 320): líneas y píxeles. 7 verdes (control): ahí las líneas coinciden o el texto cabe en una |
| BRK-U-1, 2 líneas del teléfono y 3 más, desplazado | 2 | CA-22, CA-34 | 390 roja · 320 verde (control) |
| BRK-U-1, barrido de 14 parejas × 15 largos a 390 (L-034) | 14 | CA-22 | **`-5` y `-0` rojas**; 12 verdes (control: protegen los cortes que ya funcionan) |
| BRK-U-1, controles de la medida de líneas (L-045) | 7 | §5.6 | Verdes: coincide con la frase de 50, 100 "m" y 8 líneas a los dos anchos; con la capa más angosta ve la diferencia |
| BRK-U-2, texto completo, reducido y el otro con 1️⃣, a 390 y 320 | 6 | §5.6, CA-22 | **5 rojas**: líneas y píxeles. El reducido a 320, verde (control) |
| BRK-C-1, composición simulada sobre una selección: de una vez; borrando primero; en el medio; toda la palabra; cancelada | 5 | CA-23, CA-33 | **5 rojas**: en espera las fichas dicen `2/2/0/0` |
| TC-083, componer sobre la "s" (corregida) | 1 | CA-23 | **Roja**: ahora exige `2/1/0/0` |

**Mensajes exactos** (la tabla completa, con las líneas de cada capa, está en `evidence/ronda-1-tester/rojo.md`):
- **BRK-U-1:** `visual lines: the layer breaks them where the field does`. Ejemplo: el campo da `…es 300-` / `555-1234.` y la capa `…es` / `300-555-1234.`. Además, `colors on their letters: the colors are off their letters; right of the ink: field 322, layer 267`.
- **BRK-U-1, cadena larga:** el mismo mensaje de líneas. A 390, `height of the text: layer vs field, in px` (`Expected: 78`, `Received: 110`) y `share of ink pixels that differ` (0,49). A 320, `right of the ink: field 261, layer 270`; ahí las dos tienen 3 líneas, así que comparar alturas no lo detecta.
- **BRK-U-2:** el mismo mensaje de líneas. Texto completo a 390: alto `Expected: 141`, `Received: 172`.
- **BRK-C-1:** falla en `composing, step 1 ("c¨")`: esperado `"counts": "0/1/0/0"`, obtenido `"2/2/0/0"`. En la variante que borra primero falla en `step 2`: el paso 1 da `0/1` y las fichas vuelven a subir a `2/2`. En el medio da `1/1` esperado y con toda la palabra, `0/0`.

**Por qué no pasan ni fallan por casualidad:**
- Las verdes de BRK-U usan la misma medida que las rojas. La medida coincide donde la app está bien y detecta una capa dañada.
- Las líneas y los píxeles son dos medidas independientes, y las 17 rojas de frases y pegado fallan en las dos (las 2 rojas del barrido solo miden líneas). Las cifras de píxeles a 390 son iguales a las del breaker.
- BRK-C-1: en un ensayo temporal, ya retirado, un script de la prueba reescribía las fichas contando las letras pintadas. Con él las 5 quedaron **en verde**. Es decir, el resto de cada prueba se puede cumplir.
- No hice un ensayo equivalente que ponga en verde BRK-U, porque exigiría elegir la corrección. Para eso están los controles.

**Dato para el coder (observado en pantalla, sin ver el código):** en BRK-U-2 el campo también corta después de `—/` y la capa antes de la raya. En el tercer texto el corte que difiere es `7-` + `1️⃣`. La pareja `—m` sola no falla, así que no está demostrado que sea la misma causa de BRK-U-1. Si tras corregir BRK-U-1 sigue alguna roja de BRK-U-2, la clasificación 9c dice que se vuelve a decidir.

## Error de mis pruebas, corregido
- **TC-083, "componer sobre una letra seleccionada":** exigía las fichas "de antes de componer" (`2/2/0/0`) con `CV_V` pintado, que es `2/1`. Eso es justo BRK-C-1. Ahora exige `2/1/0/0` mientras espera, y el final sigue en `2/2/0/0`. Cambié también su nombre. No es relajarla: sigue el esperado que usted aprobó en 9c, pero **cambia un esperado que ya estaba en verde** y conviene que lo sepa.
- Durante la escritura corregí tres errores míos: exigía que dos textos cortos pasaran de línea; con `-(` el texto del barrido no llegaba a pasar de línea; y una variante de BRK-C-1 terminaba sin poner la "ü" en el campo.

## Resultados de la ejecución
- Pruebas del coder: no las corrí (trabajo A).
- Pruebas del tester: `colored-text.spec.ts`, **152 en verde / 25 en rojo**. `npm run check` sin errores. No corrí los demás archivos: no los cambié y a `color-helpers.ts` solo le agregué una función.
- Regresión: la CI (la verifica el Manager).
- Evidencia: `_project/slices/VS-003/evidence/ronda-1-tester/`.
  - `rojo.md` es la nota de la corrida.
  - `compact-reporter.cjs` es solo un reporte corto que usé (la guarda no me deja escribirlo fuera de mi zona). No puedo borrarlo y **no hace falta incluirlo en el commit**.
  - `test-results/` quedó sin trazas.
- No hice commits ni toqué `playwright.config.ts`.

## Fallos
| # | Caso | Clasificación | Cómo reproducirlo | Evidencia |
|---|---|---|---|---|
| 1 | BRK-U-1 | Defecto (va al coder) | Escribir a 390 `El teléfono de mamá es 300-555-1234.` | `rojo.md` |
| 2 | BRK-U-2 | Defecto (va al coder) | Pegar a 390 cualquiera de los 3 textos | `rojo.md` |
| 3 | BRK-C-1 | Defecto (va al coder) | `casa`, seleccionar `asa`, componer `¨` (simulado) | `rojo.md` |

Comando: `npx playwright test tests/e2e/colored-text.spec.ts --project=iphone --grep "BRK-"`. El TC-083 corregido va con `--grep "TC-083"`.

## Preguntas para el usuario o el Manager
1. **El plan contradice la corrección.** P-4 y §5.1 ("Comportamientos con tiempo") dicen que durante la composición "los conteos son los del texto aceptado antes de componer". Con BRK-C-1 ya no es así cuando se compone sobre una selección. **Recomendación:** que el plan diga "las fichas cuentan las letras pintadas, sin la parte en espera" antes de pasar al coder.
2. **Borde sin definir (criterio no verificable; no escribí prueba).** Con `pa` ya aceptado se compone una tilde que se une a la "a" (`pa` + U+0301). La "a", que ya contaba, queda dentro de la parte en espera y sin color. CA-33 pide que las fichas no cambien (`1/1`) y CA-23 que cuadren con lo pintado (`0/1`). **Recomendación:** que manden las letras pintadas (`0/1`), la misma regla de BRK-C-1. La contra: la ficha de Vocales baja un momento. El TC-083 de "á en dos piezas" no cubre este caso, porque ahí la "a" aún no estaba aceptada.
3. **No bloquea. CI y iPhone.** En Linux la letra es otra (L-044). La cadena larga se eligió para pasar de línea con cualquier letra y debería ser la que falle allá sin la corrección, pero **no está comprobado**. En Linux las frases cortas pueden cambiar entre roja y verde antes de corregir; con la corrección deben pasar todas. **Recomendación:** mirar la CI y, en el iPhone, escribir la cadena larga y comprobar que el cursor queda tras el último 9.
4. **No bloquea.** `breaker-user.md` habla de 28 parejas de signos, pero solo nombra algunas. El barrido cubre las 13 que nombra y agrega `-0`; las demás no las conozco.

## Fallo sin explicar
Ninguno en esta ronda. No repetí la corrida completa de E2E que quedó anotada en el lote 4.

## Lecciones propuestas
- Para comparar una capa que copia un campo, comparar el texto de cada línea, no solo alturas ni recuadros: el mensaje muestra dónde corta cada una y no depende de la letra. → VEGU
- Una prueba de un estado intermedio no debe fijar "el valor de antes" sin comprobar que cuadra con lo que se ve en ese momento: mi TC-083 daba por bueno el defecto BRK-C-1. → VEGU

STATUS: DONE

# Ronda 1 — Trabajo A, ajuste — VS-003
**Fecha:** 2026-11-30

## Resumen
Por decisión del usuario, BRK-C-1 queda como deuda técnica. Retiré sus pruebas y devolví TC-083 a su esperado anterior. `colored-text.spec.ts` da **153 en verde y 19 en rojo**, y los rojos son solo de BRK-U-1 y BRK-U-2. **Esta sección reemplaza** lo que la anterior dice de BRK-C-1 y TC-083: sus cifras (152/25 y 52 pruebas), sus preguntas 1 y 2 y su fallo n.º 3.

## Lo retirado
- Las **5 pruebas BRK-C-1** de composición sobre una selección, con su constante `WAITING`.
- La **prueba de `pa` + tilde combinable**. La alcancé a escribir entre los dos mensajes; no entra.
- **TC-083, componer sobre la "s":** recuperó su nombre y su esperado (`2/2/0/0`), con el comentario `Comportamiento vigente; BRK-C-1 quedó como deuda técnica (clasificación 9c, ronda 1).` Reemplacé las líneas con el texto que leí al comenzar, con el árbol limpio. Mi guarda no permite `git show` ni `git diff`, así que **no lo comparé con HEAD por comando**; se puede confirmar con `git diff tests/e2e/colored-text.spec.ts`.
- En el título del bloque de la ronda 1 cambié las referencias a `CA-22, CA-25, CA-34`.
- Los scripts temporales de los ensayos ya no están: busqué sus textos en `tests/`.

**Sin cambios:** las pruebas de BRK-U-1 y BRK-U-2, sus controles y `readLines`.

## Resultados de la ejecución
- Pruebas del coder: no las corrí.
- Pruebas del tester (`colored-text.spec.ts`, proyecto `iphone`, WebKit en Windows): **153 en verde / 19 en rojo**, de 172.
- `npm run check`: sin errores.
- Regresión: la CI (la verifica el Manager).
- Evidencia: `evidence/ronda-1-tester/rojo.md`, con una nota de este ajuste. `compact-reporter.cjs` queda fuera del commit, según lo acordado. `test-results/` quedó sin trazas.
- No hice commits ni borré archivos. En `git status` aparece modificado `reports/clasificacion-9c.md`, que **yo no toqué**.

## Rojos y mensajes
| Hallazgo | Rojas | Mensajes |
|---|---|---|
| BRK-U-1 | **14**: 7 frases a 390, 4 a 320, 1 de varias líneas a 390 y 2 del barrido (`-5`, `-0`) | `visual lines: the layer breaks them where the field does` en las 14. En frases y varias líneas, además, `the colors are off their letters; …` (p. ej. `right of the ink: field 322, layer 267`; cadena larga a 390: `share of ink pixels that differ`). La cadena larga a 390 también falla en `height of the text: layer vs field, in px` |
| BRK-U-2 | **5**: 3 a 390 y 2 a 320 | `visual lines: the layer breaks them where the field does` y `the colors are off their letters; …`. El texto completo a 390 también falla en `height of the text: layer vs field, in px` (`Expected: 141`, `Received: 172`) |

## Para dejar anotado en la deuda de BRK-C-1
- Lo que se observó con la composición simulada: sobre una selección, las fichas dicen `2/2/0/0` mientras las letras pintadas son menos.
- Con `pa` ya escrito, si la composición **termina con la tilde todavía aparte** (U+0301), hoy el campo queda en `pa`. Eso es coherente con C-015 (un signo que llega solo no cambia una letra ya escrita), así que **no lo reporto como defecto**. Terminar así en `pá` chocaría con esa restricción dura. Con la `á` en una sola pieza no hay choque. No sé cuál de las dos formas usa el teclado real. Quien retome la deuda debe tenerlo en cuenta.
- En el ensayo, mi prueba de `pa` + tilde solo pasó completa al terminar con la `á` en una sola pieza.

## Preguntas para el usuario o el Manager
- Ninguna nueva. Sigue vigente la n.º 3 de la sección anterior: BRK-U no está comprobado en Linux (CI) ni en el iPhone.

## Fallo sin explicar
Ninguno.

## Lecciones propuestas
- Ninguna nueva.

STATUS: DONE

# Ronda 1 — Trabajo A, segundo ajuste — VS-003
**Fecha:** 2026-11-30

## Resumen
Por decisión del usuario, BRK-U-1 y BRK-U-2 no se corrigen en VS-003 y quedan como deuda técnica. Marqué con `test.fixme` las 19 pruebas que estaban en rojo, sin borrar ninguna. `colored-text.spec.ts` da **0 en rojo, 153 en verde y 19 saltadas (fixme)**, de 172. **Esta sección reemplaza** las cifras del ajuste anterior (153/19 en rojo). Los dos defectos **siguen presentes** en la app: las pruebas saltadas no los comprueban.

## Qué marqué
Todos los bloques mezclaban rojas y verdes, así que no marqué ninguno entero. Cada prueba usa `test.fixme(condición, motivo)` con la lista exacta de casos y anchos. Cada marca tiene el comentario `Deuda técnica: BRK-U-1/BRK-U-2 no se corrigen en VS-003 (decisión del usuario 2026-11-30, clasificación 9c ronda 1).`

| Hallazgo | Grupo de pruebas | A 390 px | A 320 px | Total |
|---|---|---|---|---|
| BRK-U-1 | Frases letra por letra | 7: teléfono, «Llama a mi papá…», «El celular de mi abuela…», «La resta…», «Vamos a restar…», «Cuenta hacia atrás…», cadena larga | 4: «Llama a mi papá…», «Cuenta hacia atrás…», cadena larga, «Mi número es 300-555-1234» | 11 |
| BRK-U-1 | 2 líneas del teléfono y 3 más, desplazado | 1 | 0 | 1 |
| BRK-U-1 | Barrido (solo corre a 390): `-5` y `-0` | 2 | — | 2 |
| BRK-U-2 | Texto completo, reducido y el otro con 1️⃣ | 3 | 2: texto completo y el otro con 1️⃣ | 5 |
| | **Total** (14 de BRK-U-1 y 5 de BRK-U-2) | | | **19** |

Siguen activas las pruebas de control que estaban en verde: las frases que coinciden, la de varias líneas a 320, las 12 parejas verdes del barrido, los 7 controles de la medida de líneas y el BRK-U-2 reducido a 320. No toqué `color-helpers.ts`: no quedó nada sin uso.

**Para retomar la deuda:** quitar las marcas `test.fixme` y las constantes `DEBT`, `DEBT_PHRASES`, `DEBT_SWEEP_PAIRS` y `debtAt`.

## Resultados de la ejecución
- Pruebas del coder: no las corrí.
- Pruebas del tester: `npx playwright test tests/e2e/colored-text.spec.ts --project=iphone` (WebKit en Windows). Antes de marcar: 153 en verde / 19 en rojo. Después: **153 en verde / 0 en rojo / 19 saltadas**. Las 19 saltadas son, por título, las mismas 19 que estaban en rojo. En las dos corridas agregué `--reporter` para ver la lista completa. Antes intenté una con `--reporter=line`, pero la salida llegó recortada.
- `npm run check`: sin errores.
- No corrí la suite completa. Regresión: la CI (la verifica el Manager).
- Evidencia: no agregué notas ni capturas. Volví a crear `evidence/ronda-1-tester/compact-reporter.cjs`, el reporte corto que ya no estaba en la carpeta. **No debe ir en el commit** y no puedo borrarlo: aparece sin seguimiento en `git status`.
- **No hice commits.** Quedan sin confirmar `tests/e2e/colored-text.spec.ts` y este reporte.

## Fallos
Ninguno en esta corrida.

## Preguntas para el usuario o el Manager
- **No bloquea. Riesgo en la CI (L-044):** la lista de marcas sale de WebKit en Windows. En Linux la letra es otra, así que una frase o una pareja del barrido que sigue activa podría fallar allá por la misma deuda. **No está comprobado.** **Recomendación:** mirar la CI sobre el commit; si falla una prueba BRK-U, enviarme la salida para clasificarla (trabajo B-c) antes de marcar más.

## Fallo sin explicar
Ninguno.

## Lecciones propuestas
- Ninguna nueva.

STATUS: DONE

# Ronda 1 — Trabajo B-c, fallo de la CI 46482141092 — VS-003
**Fecha:** 2026-11-30

## Resumen
Los 5 rojos de la CI sobre `480d081` son **pruebas mías que dependen de la letra de la máquina (L-044)** y que tocan la deuda BRK-U-1: **no son un defecto nuevo**. Marqué con `test.fixme` todas las frases escritas letra por letra y la prueba de varias líneas, a los dos anchos. En Windows, `colored-text.spec.ts` da **0 en rojo, 145 en verde y 27 saltadas**, de 172. **Esta sección reemplaza** las cifras y las marcas del segundo ajuste para esos dos grupos. BRK-U-1 y BRK-U-2 **siguen presentes** en la app.

## Clasificación
**De dónde salen los datos:** de lo que me pasó el Manager sobre la corrida (328 en verde, 19 saltadas, 5 en rojo, con sus mensajes). No vi la salida de la CI.

| # | Prueba que falló en Linux | Ancho | En Windows | Clasificación |
|---|---|---|---|---|
| 1 | Letra por letra: «Mi número es 300-555-1234» | 390 | Verde | Error de mi prueba (marca incompleta) · deuda BRK-U-1 |
| 2 | Letra por letra: «El teléfono de mamá es 300-555-1234.» | 320 | Verde | Igual |
| 3 | Letra por letra: «El celular de mi abuela es 310-456-7890» | 320 | Verde | Igual |
| 4 | Letra por letra: «La resta: 100-25-30=45 y 9-3=6» | 320 | Verde | Igual |
| 5 | 2 líneas del teléfono y 3 más, desplazado | 320 | Verde | Igual |

**Por qué es la misma deuda:** los mensajes que recibí son los de BRK-U-1 (`visual lines: the layer breaks them where the field does`, `the colors are off their letters; …`, `height of the text` con `Expected: 78`, `Received: 110`). Las 5 frases tienen guion junto a números. Estaban como control verde solo porque, con la letra de Windows, el corte no caía donde la capa y el campo difieren.

**Error mío:** puse las marcas según los rojos de Windows y dejé como control frases cuyo resultado cambia con la letra. Lo había anotado como riesgo, pero un control así no es confiable.

## Qué marqué
| Grupo | Antes | Ahora (390 y 320) |
|---|---|---|
| BRK-U-1, 9 frases letra por letra | 11 | **18** (todas) |
| BRK-U-1, 2 líneas del teléfono y 3 más | 1 | **2** (las dos) |
| BRK-U-1, barrido `-5` y `-0` (390) | 2 | 2 |
| BRK-U-2 | 5 | 5 |
| **Total** | **19** | **27** |

- Las 8 marcas nuevas son las 5 que fallaron y **3 que no fallaron** en ninguna de las dos máquinas: «300-555-1234» a 390 y a 320, y «Vamos a restar…» a 320. Seguí su recomendación de marcar el grupo completo: no hay prueba de que sigan en verde con otra letra.
- Los dos grupos usan `test.fixme(true, DEBT)`. Quité `DEBT_PHRASES` y actualicé el comentario del bloque.
- Siguen activos: los 7 controles de la medida de líneas, las 12 parejas del barrido y el BRK-U-2 reducido a 320.
- No toqué la app ni `color-helpers.ts`.

**Lo que se pierde:** en el bloque de la ronda 1 ya no queda activa ninguna prueba que escriba **letra por letra** y compare las líneas del campo y de la capa. Los controles activos pegan o llenan el texto. Las demás pruebas del archivo no las cambié.

**Riesgo que queda:** el barrido y el BRK-U-2 reducido a 320 también miden cortes de línea y podrían cambiar con otra letra. Según el Manager, pasaron en esta corrida de Linux.

**Para retomar la deuda:** quitar las marcas `test.fixme` y las constantes `DEBT`, `DEBT_SWEEP_PAIRS` y `debtAt`. Esto reemplaza la lista del segundo ajuste.

## Resultados de la ejecución
- Pruebas del coder: no las corrí.
- Pruebas del tester: `npx playwright test tests/e2e/colored-text.spec.ts --project=iphone --workers=2` (WebKit en Windows; Playwright usó 1 solo trabajador): **145 en verde / 0 en rojo / 27 saltadas**.
- `npm run check`: sin errores.
- Regresión: la CI (la verifica el Manager). **En Linux estas marcas no están comprobadas.** Si no cambia nada más, espero 325 en verde, 27 saltadas y 0 en rojo, de 352; es un cálculo, no un resultado.
- Evidencia: no agregué notas ni capturas.
- Sin commits.

## Fallos
Ninguno en mi corrida. Los 5 de la CI están clasificados arriba; ninguno va al coder como defecto nuevo.

## Preguntas para el usuario o el Manager
- **No bloquea.** En la deuda BRK-U-1 de `_project/tech-debt.md`, si ya está anotada, conviene decir que también aparece en Linux con otras frases y a los dos anchos. **Recomendación:** que las frases que fallaron en la CI queden como ejemplos para reproducirla.

## Fallo sin explicar
Ninguno.

## Lecciones propuestas
- Al dejar como deuda un defecto que depende de dónde cae el corte de línea, marcar el grupo entero de casos expuestos, no solo los rojos de una máquina: los verdes de ese grupo no sirven como control. Complementa L-044. → VEGU

STATUS: DONE
