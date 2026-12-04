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
| T-010 | VEGU: evaluar el sandbox como capa de aislamiento para los agentes | Baja | Backlog | — |
| T-011 | VEGU: guardas mínimas con reglas `deny`/`ask` de `settings.json` (proyecto y Manager) | Baja | Backlog | T-010 |

## Detalle
| ID | Tarea | Prioridad | Estado | Depende de | Nota |
|---|---|---|---|---|---|
| T-008 | MANT-002: el designer toma capturas de su propia maqueta | Media | Backlog | — | Permitirle un solo comando (`npx playwright screenshot --browser webkit`, como L-043) con filtro en su guarda (riesgo Alto: cadena de entrega), para que cierre su ciclo de autorrevisión sin el Manager. Hoy el Manager toma las capturas en la etapa 2a (D-039). Al construirlo, la etapa 2a pasa a verificar las capturas del designer |
| T-010 | VEGU: evaluar el sandbox como capa de aislamiento para los agentes | Baja | Backlog | — | Se hace en una sesión abierta en `VEGU`, no desde Contapp. Origen: consulta del usuario del 2026-12-02. Hallazgos: Contapp no usa sandbox (ningún `settings.json` lo menciona); el sandbox de Claude Code no funciona en Windows nativo, solo en macOS, Linux y WSL2 (code.claude.com/docs/en/sandboxing); el aislamiento actual es por guardas (hooks), worktrees y CI. Recomendación para Contapp: hoy no aporta (sin datos, servidor ni secretos). Para VEGU: documentar cuándo exigirlo (proyectos con datos, servidor o secretos; agentes sin supervisión; código de terceros), cómo se complementa con las guardas (que no son una pared del sistema operativo y no cubren al Manager) y la opción WSL2 o contenedor. Sin verificar: compatibilidad de Herdr y Playwright/WebKit dentro de WSL2 con sandbox. Parte general (2026-12-02): el Manager no tiene guardas (los hooks solo están en el frontmatter de cada agente) y la sesión corre en `bypassPermissions`; VEGU debe definir "guardas mínimas del Manager": reglas `deny` (valen en todo modo, incluso `bypassPermissions` y `auto`; las `allow` no hacen nada en `bypassPermissions`; cubren subcomandos de un comando compuesto) y `ask`, separando lo de todos (`settings.json` del proyecto, que leen también los agentes en su worktree) de lo solo del Manager (`settings.local.json` de la carpeta principal, que no viaja a los worktrees); advertir que no son un bloqueo total (eso es el sandbox) y evaluar el modo `auto` (clasificador) como opción posterior. Fuente: code.claude.com/docs/en/permission-modes y /permissions |
| T-011 | VEGU: guardas mínimas con reglas `deny`/`ask` de `settings.json` (proyecto y Manager) | Baja | Backlog | T-010 | **Se hace exclusivamente en VEGU** (decisión del usuario, 2026-12-02); en Contapp todo sigue igual hasta que VEGU lo entregue. Alcance (lo que se había esbozado como MANT-003): (1) `settings.json` del proyecto, para todos: `deny` de `git push --force`, `git branch -D` y `git reset --hard`; (2) `settings.local.json` de la carpeta principal, solo del Manager: `deny` de escribir en `src/` y `tests/` y `ask` antes de `gh pr merge`; (3) prueba de que bloquea lo debido y deja pasar lo legítimo (coder en su worktree, Playwright, `git worktree`, Herdr). Riesgo Alto (cadena de entrega): ficha `change-triage` y aprobación del usuario. Sin verificar: que los agentes lanzados por Herdr lean el `settings.json` de su worktree. Lista exacta de comandos a ajustar en VEGU |
