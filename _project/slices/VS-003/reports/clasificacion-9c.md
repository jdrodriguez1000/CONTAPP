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

### Reevaluación con la ficha (skill `change-triage`, D-030) — 2026-11-30
El usuario aprobó la ficha y pidió aplicarla a esta ronda **antes de lanzar al coder**. La tabla de arriba queda como registro de la primera decisión. **Manda esta:**

| Cambio | Impacto | Probabilidad | Costo y riesgo | Urgencia | Veredicto | Regla |
|---|---|---|---|---|---|---|
| BRK-U-1: con guion y número, la capa parte la línea en otro sitio | **Alto**: cursor y selección caen en otra letra | **Media**: teléfonos, restas, cuentas | Medio: `src/` de riesgo Alto; puede cambiar cómo se arma la capa | No (no está en producción) | **Ahora** | 3 |
| BRK-U-2: con signos y emojis mezclados, la capa tiene una línea más | Medio | **Baja**: texto sin sentido | Bajo si sale con BRK-U-1 | No | **Ahora, solo si sale con BRK-U-1; si no, Deuda** (disparador: un texto real de clase que lo muestre) | atajo |
| BRK-C-1: al componer sobre una selección, las fichas se atrasan un instante | **Bajo**: dura lo que dura la burbuja; al soltar, todo cuadra | **Baja**: solo simulado; sin confirmar que el teclado del iPhone llegue a ese caso | Medio: `src/main.ts` (Alto) y cambia una regla aprobada del plan (P-4, §5.1) | No | **Deuda** (disparador: verlo en el iPhone real, o una slice que vuelva a tocar la composición) | 5 |

**Consecuencias:** se retiran las pruebas de BRK-C-1; TC-083 vuelve a su esperado anterior, con un comentario que apunta a esta deuda; el plan no cambia. La pregunta 2 del tester ("pa" + tilde que se une) queda dentro de la misma deuda. `DT-propuesta` para registrar en `_project/tech-debt.md` (en `main`) al cerrar la slice.

**Sospechas sin confirmar (sin acción por ahora):** composición que pierde el foco sin `compositionend` y composición que solo acorta el texto (breaker-user, solo simuladas). El cambio de ancho con texto escrito es de "otros tamaños" (D-025).
