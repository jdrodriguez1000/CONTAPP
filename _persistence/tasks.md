# Tareas del proyecto
**Última actualización:** 2026-12-02
**Último ID usado:** T-009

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
| T-009 | Quinta vertical slice: VS-005 "Borrar y empezar de nuevo" (F-007) | Alta | In Progress | — |
| T-004 | Llevar a VEGU el piloto de ubicación (D-019, L-027) y las lecciones de método marcadas `→ VEGU` | Media | Backlog | — |
| T-008 | MANT-002: el designer toma capturas de su propia maqueta | Media | Backlog | — |

## Detalle
| ID | Tarea | Prioridad | Estado | Depende de | Nota |
|---|---|---|---|---|---|
| T-009 | Quinta vertical slice: VS-005 "Borrar y empezar de nuevo" (F-007) | Alta | In Progress | — | 2026-12-02: definida (D-049), diseñada (D-050) y planeada (D-051); 3 lotes. Sigue la etapa 6 (rama `feature/VS-005-borrar-todo` en `../CONTAPP-VS-005`) y el lote 1 (P-1) con el tester |
| T-004 | Llevar a VEGU el piloto de ubicación (D-019, L-027) y las lecciones de método marcadas `→ VEGU` | Media | Backlog | — | Se hace en una sesión abierta en `C:\Users\USUARIO\Documents\PERSONAL\VEGU`, no desde Contapp. Evidencia: el usuario confirmó el 2026-11-26, al cerrar VS-001, que el mapa y `status.html` le sirvieron para ubicarse. Incluir L-028, L-032, L-033, L-034, L-042 a L-053 y las anteriores con `→ VEGU`; L-046 pide decidir cómo compatibilizar la línea de atribución de commits con la guarda de los agentes. Suma de VS-002 (2026-11-27): L-055 a L-058 y L-060, y que DT-014 nombre también a los breakers (el breaker-code construyó la app y abrió WebKit dentro de `npx vitest run`). Suma del 2026-11-30: skill `change-triage` (D-030, ficha de evaluación de todo cambio propuesto), L-073 a L-078. Suma del cierre de VS-003 (2026-11-30): L-079 a L-082. Suma de VS-004 (2026-11-30): L-083. Suma del 2026-11-30 (17.ª sesión): autorrevisión de los 10 agentes y retrospectiva de agentes (D-036 a D-045, commits ce98c2d a 33f62ab) y L-084. Suma del 2026-12-01: L-085 a L-087, L-090 y L-091. Suma del cierre de VS-004 (2026-12-01): L-092 a L-099, D-047 y la primera retrospectiva de agentes (R-1 a R-3). Suma del 2026-12-02: D-048 (cambios R-1 a R-3 aplicados ampliando puntos existentes) y L-102 |
| T-008 | MANT-002: el designer toma capturas de su propia maqueta | Media | Backlog | — | Permitirle un solo comando (`npx playwright screenshot --browser webkit`, como L-043) con filtro en su guarda (riesgo Alto: cadena de entrega), para que cierre su ciclo de autorrevisión sin el Manager. Hoy el Manager toma las capturas en la etapa 2a (D-039). Al construirlo, la etapa 2a pasa a verificar las capturas del designer |
