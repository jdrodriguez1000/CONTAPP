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

### Decisión del usuario sobre BRK-U-1 y BRK-U-2 — 2026-11-30
El coder intentó corregir BRK-U-1 solo con CSS (`line-break: strict`, `word-break: keep-all` —arregla BRK-U-1 pero descuadra `…m` y BRK-U-2 sigue con 6 rojos—, `-webkit-line-break: after-white-space`, `line-break: normal`) durante ~25 min sin resolverlo; lo más probable es que la corrección exija cambiar cómo se arma la capa (técnica del plan §2.3). El Manager lo detuvo a pedido del usuario y descartó su cambio sin commit. **El usuario decidió no corregir BRK-U-1 ni BRK-U-2 en VS-003: quedan como deuda técnica** (disparador: un texto real de clase que lo muestre en el iPhone). Sus pruebas quedaron en `test.fixme` (`480d081`, y `ce12bd3` para todo el grupo letra por letra tras 5 rojos de la CI 46482141092 en Linux por la letra, L-044). CI 46485364685 sobre `ce12bd3` en verde (325 E2E, 27 saltadas).

## Nivel de riesgo — entrega de la ronda 1
| Entrega | Base del diff | Nivel | Archivos que lo deciden | Aprobado por el usuario |
|---|---|---|---|---|
| Ronda 1 (sin cambios en la app) | `d66ac2e...ce12bd3` | **Normal** | Solo `tests/e2e/colored-text.spec.ts`, `tests/e2e/color-helpers.ts` y documentos | Sí, 2026-11-30. Reviewer ∥ security corrieron como revisión inicial de la slice en Alto |

## Etapa 10 — propuestas del reviewer y security, con la ficha (D-030) — 2026-11-30
Reviewer: 0 bloqueantes; security: 0 hallazgos del cambio. **Aprobado por el usuario el 2026-11-30: las 6 como deuda**, a registrar en `_project/tech-debt.md` (en `main`) al cerrar la slice.

| Cambio | Impacto | Probabilidad | Costo y riesgo | Urgencia | Veredicto | Regla |
|---|---|---|---|---|---|---|
| Reviewer 1: pruebas copiadas (contraste WCAG, `HISTORY_WAYS`, "casa", bloques de `published.spec.ts`) + 3 sugerencias de estilo | Bajo | Baja | Bajo (solo pruebas) | No | Deuda (lote de mantenimiento de pruebas, con DT-017/019/020) | 5 |
| Reviewer: sumar `src/coloredText.ts` a la mutación (cambia D-020) | Bajo | Baja | Medio (configuración, Alto) | No | Deuda (antes de BRK-C-1 o de la slice que toque la composición) | 5 |
| Reviewer 2 y 4: comentario de `-0`; TC-083 fija BRK-C-1 como esperado | Bajo | Media | Bajo (documentos) | No | Deuda: notas en las filas de BRK-U y BRK-C-1 | 5 |
| Reviewer 3: controles del barrido y BRK-U-2 reducido dependen de la letra | Bajo | Baja | Bajo | No | Deuda: misma nota; si fallan en la CI, se marcan sin otra ronda | 5 |
| Reviewer 5: DT-017, DT-019, DT-020 con "cuándo" vencido | Bajo | — | Bajo | No | Deuda: disparador → el lote de mantenimiento de pruebas | 5 |
| Security: DT-001 dice 8 avisos, hoy son 12 | Bajo | — | Bajo | No | Deuda: se corrige la cifra al registrar | 5 |

P-8: se da por cumplido con el informe del usuario (sin fotos), según `evidence/iphone-manual.md`.

## Métricas de la slice
| Rondas | Nivel por entrega | Breakers (corregidos · bordes · descartados) | Reviewer bloqueantes | Security Crítica/Alta | Designer bloqueantes | Mutación | Debugger |
|---|---|---|---|---|---|---|---|
| 1 | Alto · Normal | 0 · 3 como deuda (BRK-U-1, BRK-U-2 → DT-023; BRK-C-1 → DT-021) · 0 | 0 | 0 / 0 | 0 (lotes 1 a 4) | 131/136 muertos en `counting.ts` + `inputFilter.ts` (5 sobrevivientes preexistentes); `coloredText.ts` fuera (DT-024) | Ninguno |

- **Ficha (D-030), primera slice que la usa:** 9 cambios evaluados → Ahora 1 (BRK-U-1, luego pasado a Deuda por decisión del usuario tras ~25 min sin solución con CSS) · Deuda 8 (BRK-U-2, BRK-C-1 y las 6 propuestas de reviewer/security) · Descartar 0.
- **Duración:** primer commit de la slice `0c1476e` (2026-11-29 16:20) → producción `4cf1675` (2026-11-30): unos 2 días de calendario, en 4 sesiones.
- **Suite E2E en la CI:** lote 4 `70984fa` 305 E2E · cierre `ce12bd3` 325 en verde + 27 `test.fixme` en 2,5 min. Los tiempos por lote no se reunieron en esta slice.
- **Comparado con VS-002:** menos rondas (1 frente a 2) y ningún hallazgo corregido: con la ficha, los tres de los breakers quedaron como deuda. La CI en Linux volvió a mostrar que una prueba de cortes de línea depende de la letra de la máquina (L-044): 1 corrida extra.
