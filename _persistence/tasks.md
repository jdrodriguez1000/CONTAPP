# Tareas del proyecto
**Última actualización:** 2026-11-30
**Último ID usado:** T-007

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

## Detalle
| ID | Tarea | Prioridad | Estado | Depende de | Nota |
|---|---|---|---|---|---|
| T-007 | Cuarta vertical slice: VS-004 "Aviso amable" (F-006) | Alta | In Progress | — | 2026-11-30: definición, diseño y plan aprobados (D-033, D-034, D-035; commits d5252c0, 1807c24 y el del plan). Sigue: crear la rama `feature/VS-004-aviso-amable` en `../CONTAPP-VS-004` y construir el lote 1 (P-1 a P-3, riesgo Alto): tester A → coder. Al cerrar la slice: reemplazar C-016 y ajustar "Cómo se aplica" de C-011 (propuesta del architect) |
| T-004 | Llevar a VEGU el piloto de ubicación (D-019, L-027) y las lecciones de método marcadas `→ VEGU` | Media | Backlog | — | Se hace en una sesión abierta en `C:\Users\USUARIO\Documents\PERSONAL\VEGU`, no desde Contapp. Evidencia: el usuario confirmó el 2026-11-26, al cerrar VS-001, que el mapa y `status.html` le sirvieron para ubicarse. Incluir L-028, L-032, L-033, L-034, L-042 a L-053 y las anteriores con `→ VEGU`; L-046 pide decidir cómo compatibilizar la línea de atribución de commits con la guarda de los agentes. Suma de VS-002 (2026-11-27): L-055 a L-058 y L-060, y que DT-014 nombre también a los breakers (el breaker-code construyó la app y abrió WebKit dentro de `npx vitest run`). Suma del 2026-11-30: skill `change-triage` (D-030, ficha de evaluación de todo cambio propuesto), L-073 a L-078. Suma del cierre de VS-003 (2026-11-30): L-079 a L-082. Suma de VS-004 (2026-11-30): L-083 |
