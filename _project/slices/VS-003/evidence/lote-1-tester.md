# Evidencia del tester — VS-003, lote 1, trabajo A (2026-11-29)

Resumen transcrito a mano de la salida de la terminal (no es un volcado).

## 1. Línea base (antes de tocar nada)
`npm run test:unit` → `Test Files 4 passed (4)` · `Tests 207 passed (207)`

## 2. Con DT-010 y la carpeta de evidencia (antes de crear colored-text.test.ts)
- `npm run check` → tipos y lint sin errores.
- `npm run test:unit` → `Test Files 4 passed (4)` · `Tests 211 passed (211)` (207 + 4).
- `npx vitest run tests/unit/counting.test.ts --reporter=verbose -t "DT-010"` → `4 passed | 25 skipped (29)`.
- `npx playwright test tests/e2e/published.spec.ts --project=published --list` → `Total: 8 tests in 1 file` (compila; no se ejecuta).
- `npx playwright test tests/e2e/published.spec.ts --project=iphone --list` → `Error: No tests found` (el proyecto `iphone` ignora ese archivo).

## 3. Corrida TEMPORAL del rojo, prueba por prueba
Se cambiaron solo los imports de `classifyCharacters`, `isEmoji` y `paintPieces` por constantes `undefined` con el mismo tipo. Después se restauraron (Grep de `TEMPORARY` en `tests/` sin resultados).
- `npm run check` → tipos y lint sin errores (así el lint alcanza a revisar el cuerpo del archivo nuevo).
- `npx vitest run tests/unit/colored-text.test.ts --reporter=dot` → `Failed Tests 153`.
  Los fallos que se leyeron: `TypeError: paintPieces is not a function`, `classifyCharacters is not a function`, `isEmoji is not a function`.
  La salida llegó recortada: no se leyeron las 153 una por una.
- `... --reporter=verbose -t "control"` → `Tests 40 passed | 153 skipped (193)`.

## 4. Estado entregado (imports reales)
`npm run check` → código 2, exactamente 3 errores (el lint no llega a correr):

    tests/unit/colored-text.test.ts(4,57): error TS2307: Cannot find module '../../src/coloredText' or its corresponding type declarations.
    tests/unit/colored-text.test.ts(5,10): error TS2305: Module '"../../src/counting"' has no exported member 'classifyCharacters'.
    tests/unit/colored-text.test.ts(5,52): error TS2305: Module '"../../src/counting"' has no exported member 'ClassifiedCharacter'.

`npm run test:unit` → `Test Files 1 failed | 4 passed (5)` · `Tests 211 passed (211)`:

    FAIL  tests/unit/colored-text.test.ts
    Error: Cannot find module '../../src/coloredText' imported from .../tests/unit/colored-text.test.ts
