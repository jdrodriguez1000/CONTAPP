# Clasificación de hallazgos (etapa 9c) — VS-003

## Nivel de riesgo por entrega
| Entrega | Base del diff | Nivel | Archivos que lo deciden | Aprobado por el usuario |
|---|---|---|---|---|
| Revisión inicial (ronda 1) | `main...d66ac2e` | **Alto** | `src/counting.ts` (regla crítica: conteo) y `src/main.ts` (llama a `applyInput`); además `src/coloredText.ts`, `index.html`, `tests/e2e/**` (Normal) y `src/styles.css` (Bajo). Designer C no se repite al cierre: no cambió ninguna pantalla desde su revisión del lote 4 (`281adbd`) | Sí, 2026-11-30 |

## Ronda 1 — hallazgos de los breakers (commit `d66ac2e`)
Reproducidos por el Manager el 2026-11-30, en las carpetas de cada breaker:
- `npx playwright test tests/e2e/BRK-U-vs003.spec.ts --project=iphone`: 8 en rojo, con los mismos mensajes del reporte (p. ej. `the colors are off their letters; right of the ink: field 322, layer 267`; BRK-U-2 `Expected: 141, Received: 172`).
- `npx vitest run tests/unit/BRK-C-vs003.test.ts`: 2 en rojo (`expected { vowel: 2, consonant: 2, … } to deeply equal { vowel: +0, consonant: 1, … }`).

Las reproducciones quedan copiadas en `evidence/breakers-repro/` (`.txt`, para que no corran en la suite) y las capturas en `evidence/breaker-user/`. **Aprobado por el usuario el 2026-11-30**, con las recomendaciones del Manager.

| # | Hallazgo | IDs | Decisión | Por qué | Capa que debió atraparlo |
|---|---|---|---|---|---|
| 1 | Con un guion seguido de un número (`300-555-1234`, `5-4-3-2-1`), el campo y la capa parten la línea en sitios distintos: las letras que se ven no están donde el campo las tiene, el cursor y la selección caen lejos | BRK-U-1 | **Corregir ahora** | Rompe F-004 §5.6 ("idéntico, letra por letra y línea por línea"), CA-22 y CA-25 (y CA-34 con más líneas). Teléfonos y restas son textos comunes en clase. Visto en WebKit de Windows; en el iPhone, sin comprobar (lo más probable es que pase con otro punto de corte) | architect: ningún TC traía signos en el punto donde se parte una línea |
| 2 | Con signos y emojis mezclados, la capa tiene una línea más que el campo | BRK-U-2 | **Corregir ahora, con BRK-U-1** (probable misma causa). Si persiste después, se vuelve a decidir (posible borde que espera) | Rompe F-004 §5.6 y CA-22; el texto es poco probable en clase | architect: la misma razón |
| 3 | Componer una letra sobre una selección: mientras está en espera, las fichas cuentan lo borrado (2/2 con solo la "c" pintada) y suben y bajan | BRK-C-1 | **Corregir ahora** | Rompe CA-23 (colores = fichas) y CA-33 (las fichas no cambian mientras se compone); poco común, pero dentro del alcance | architect: la composición se definió al escribir, no al componer sobre una selección |

**Sospechas sin confirmar (sin acción por ahora):** composición que pierde el foco sin `compositionend` y composición que solo acorta el texto (breaker-user, solo simuladas). El cambio de ancho con texto escrito es de "otros tamaños" (D-025).
