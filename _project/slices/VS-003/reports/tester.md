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
