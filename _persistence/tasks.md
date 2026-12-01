# Tareas del proyecto
**Última actualización:** 2026-12-01
**Último ID usado:** T-008

> **Reglas del archivo:**
> - Cada tarea: `ID (T-XXX)` · `Tarea` · `Prioridad` (Alta / Media / Baja) · `Estado` · `Depende de` · `Nota`. Estados: `Backlog`, `In Progress`, `Completed`, `Suspended`, `Cancelled`.
> - **Solo tareas abiertas** (`Backlog`, `In Progress`). Las `Completed` / `Suspended` / `Cancelled` se retiran y quedan en git (`git log --grep "T-XXX"`).
> - Suspender o cancelar exige motivo y una `D-XXX`. Una suspendida se retoma con **el mismo ID**. Los IDs nunca se reutilizan.
> - Índice ordenado por prioridad (Alta → Media → Baja), `In Progress` primero; se reescribe desde el detalle en cada cierre.
> - Una tarea no pasa a `In Progress` con dependencias sin `Completed`; si una dependencia se suspende o cancela, revisar las que dependen de ella.
> - Máximo **2 tareas `In Progress`**. Límite del archivo: **150 líneas**.

## Índice (tareas abiertas, por prioridad)
| ID | Tarea | Prioridad | Estado | Depende de |
|---|---|---|---|---|
| T-007 | Cuarta vertical slice: VS-004 "Aviso amable" (F-006) | Alta | In Progress | — |
| T-004 | Llevar a VEGU el piloto de ubicación (D-019, L-027) y las lecciones de método marcadas `→ VEGU` | Media | Backlog | — |
| T-008 | MANT-002: el designer toma capturas de su propia maqueta | Media | Backlog | — |

## Detalle
| ID | Tarea | Prioridad | Estado | Depende de | Nota |
|---|---|---|---|---|---|
| T-007 | Cuarta vertical slice: VS-004 "Aviso amable" (F-006) | Alta | In Progress | — | 2026-11-30: definición, diseño y plan aprobados (D-033, D-034, D-035; commits d5252c0, 1807c24 y el del plan). Sigue: crear la rama `feature/VS-004-aviso-amable` en `../CONTAPP-VS-004` y construir el lote 1 (P-1 a P-3, riesgo Alto): tester A → coder. Al cerrar la slice: reemplazar C-016 y ajustar "Cómo se aplica" de C-011 (propuesta del architect). 2026-11-30 (17.ª sesión): VS-004 es la **primera slice con autorrevisión** (D-036 a D-045): desde el lote 1 rigen las etapas 7a (tester) y la verificación de la tabla del coder; al cerrarla, métricas de autorrevisión y de estimación contra lo real (§9.7) y **primera retrospectiva de agentes** (§9.8). 2026-12-01 (18.ª sesión): prueba en seco del planner y corrección del plan (D-046); **lote 1 terminado** en `feature/VS-004-aviso-amable` (`../CONTAPP-VS-004`): rojo `50040f7`, código `207bfe8`..`7db66e0` (+33/−11 en `src/`, estimado ~30), CI 46669634627 en verde sobre `c13c396` (369 E2E, 27 fixme; 628 unitarias), comprobado por el usuario en su iPhone (`evidence/iphone-lote-1.md`, sin fotos). 2026-12-01 (19.ª sesión): trabajo A del lote 2 en rojo, verificado en la etapa 7a (235 E2E rojos por falta de la región; 22 capturas rojas), commit `7868d92` solo local. 2026-12-01 (20.ª sesión): **lote 2 terminado** (`02d5477`, `6fff300`, +55/−1, CI 46698263506 en verde: 390 E2E, 628 unitarias), designer C sin bloqueantes, iPhone ok de palabra (`4b3887d`); trabajo A del lote 3 en rojo verificado en la etapa 7a (11 E2E y 14 capturas en rojo), commit `2a8d956` solo local. Sigue: coder del lote 3 |
| T-004 | Llevar a VEGU el piloto de ubicación (D-019, L-027) y las lecciones de método marcadas `→ VEGU` | Media | Backlog | — | Se hace en una sesión abierta en `C:\Users\USUARIO\Documents\PERSONAL\VEGU`, no desde Contapp. Evidencia: el usuario confirmó el 2026-11-26, al cerrar VS-001, que el mapa y `status.html` le sirvieron para ubicarse. Incluir L-028, L-032, L-033, L-034, L-042 a L-053 y las anteriores con `→ VEGU`; L-046 pide decidir cómo compatibilizar la línea de atribución de commits con la guarda de los agentes. Suma de VS-002 (2026-11-27): L-055 a L-058 y L-060, y que DT-014 nombre también a los breakers (el breaker-code construyó la app y abrió WebKit dentro de `npx vitest run`). Suma del 2026-11-30: skill `change-triage` (D-030, ficha de evaluación de todo cambio propuesto), L-073 a L-078. Suma del cierre de VS-003 (2026-11-30): L-079 a L-082. Suma de VS-004 (2026-11-30): L-083. Suma del 2026-11-30 (17.ª sesión): autorrevisión de los 10 agentes y retrospectiva de agentes (D-036 a D-045, commits ce98c2d a 33f62ab) y L-084. Suma del 2026-12-01: L-085 a L-087, L-090 y L-091 |
| T-008 | MANT-002: el designer toma capturas de su propia maqueta | Media | Backlog | — | Permitirle un solo comando (`npx playwright screenshot --browser webkit`, como L-043) con filtro en su guarda (riesgo Alto: cadena de entrega), para que cierre su ciclo de autorrevisión sin el Manager. Hoy el Manager toma las capturas en la etapa 2a (D-039). Al construirlo, la etapa 2a pasa a verificar las capturas del designer |
