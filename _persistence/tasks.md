# Tareas del proyecto
**Última actualización:** 2026-11-30
**Último ID usado:** T-006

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
| T-006 | Tercera vertical slice: VS-003 "Ver cada letra en su grupo" | Alta | In Progress | — |
| T-004 | Llevar a VEGU el piloto de ubicación (D-019, L-027) y las lecciones de método marcadas `→ VEGU` | Media | Backlog | — |

## Detalle
| ID | Tarea | Prioridad | Estado | Depende de | Nota |
|---|---|---|---|---|---|
| T-006 | Tercera vertical slice: VS-003 "Ver cada letra en su grupo" | Alta | In Progress | — | F-004 aprobada (D-027), plan de 4 lotes (D-028), ajustes D-029. Rama `feature/VS-003-letras-en-su-grupo` en `../CONTAPP-VS-003`, subida (último commit `8188a07`). **Los 4 lotes construidos**: CI 46457535654 en verde en `70984fa` (461 unitarias, 305 E2E); P-7 rojo en la preview del lote 1 y verde 12/12 en la de `b55b99f`; P-8 en el iPhone: los 8 puntos bien (informado por el usuario, sin fotos). **Revisión de cierre, riesgo Alto, ronda 1:** breakers → BRK-U-1, BRK-U-2, BRK-C-1; con la ficha (D-030): BRK-U-1 ahora, BRK-U-2 si sale con él, BRK-C-1 deuda (DT-021). Pruebas en rojo del tester (19 en `colored-text.spec.ts`) en `8188a07`: la CI de ese commit sale roja a propósito. Sigue: coder (`fix` de BRK-U-1) → CI → tester B → reviewer ∥ security → verificación → aceptación |
| T-004 | Llevar a VEGU el piloto de ubicación (D-019, L-027) y las lecciones de método marcadas `→ VEGU` | Media | Backlog | — | Se hace en una sesión abierta en `C:\Users\USUARIO\Documents\PERSONAL\VEGU`, no desde Contapp. Evidencia: el usuario confirmó el 2026-11-26, al cerrar VS-001, que el mapa y `status.html` le sirvieron para ubicarse. Incluir L-028, L-032, L-033, L-034, L-042 a L-053 y las anteriores con `→ VEGU`; L-046 pide decidir cómo compatibilizar la línea de atribución de commits con la guarda de los agentes. Suma de VS-002 (2026-11-27): L-055 a L-058 y L-060, y que DT-014 nombre también a los breakers (el breaker-code construyó la app y abrió WebKit dentro de `npx vitest run`). Suma del 2026-11-30: skill `change-triage` (D-030, ficha de evaluación de todo cambio propuesto), L-073 a L-078 |
