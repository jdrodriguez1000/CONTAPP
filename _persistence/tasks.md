# Tareas del proyecto
**Última actualización:** 2026-12-04
**Último ID usado:** T-012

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
| T-008 | MANT-002: el designer toma capturas de su propia maqueta | Media | Backlog | — |

## Detalle
| ID | Tarea | Prioridad | Estado | Depende de | Nota |
|---|---|---|---|---|---|
| T-008 | MANT-002: el designer toma capturas de su propia maqueta | Media | Backlog | — | Permitirle un solo comando (`npx playwright screenshot --browser webkit`, como L-043) con filtro en su guarda (riesgo Alto: cadena de entrega), para que cierre su ciclo de autorrevisión sin el Manager. Hoy el Manager toma las capturas en la etapa 2a (D-039). Al construirlo, la etapa 2a pasa a verificar las capturas del designer |
