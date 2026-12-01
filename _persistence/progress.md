# Progreso del proyecto
**Última actualización:** 2026-11-30 · **Versión del producto:** 0.006.000

> **Reglas del archivo:** gerencial, no acumulativo: se **reemplaza** en cada cierre (historial en git). Máx. **50 líneas**. Estructura fija: Última actualización · Dónde estamos · Última sesión · En curso · Próximos pasos (desde `tasks.md`) · Bloqueos / pendientes del usuario.

## Dónde estamos
- **Fase 0 ✓ · VS-001 ✓ · MANT-001 ✓ · VS-002 ✓ · VS-003 ✓ · VS-004 ▸ (3 de 6 slices terminadas).** Producción: `https://contapp-tawny.vercel.app` (v0.006.000). Página de avance: `https://claude.ai/artifact/GkYgfLAmdVDan5trEmSDhE` (D-019).
- **VS-004 "Aviso amable" (T-007):** definición, diseño y plan **aprobados**; falta construir (3 lotes). Rama aún sin crear. Será la **primera slice con autorrevisión** de los agentes.

## Última sesión
- **2026-11-30 (17.ª): mejora del método, sin tocar la app.** El usuario preguntó cómo saber si un agente hizo bien su trabajo y cómo darle un ciclo hacer → revisar → corregir.
- **Autorrevisión de los 10 agentes** (D-036 a D-044): cada uno tiene una lista con evidencia por punto, máx. 2 rondas (el debugger, 1 con tiempo reservado) y regla de terminado; su reporte trae la tabla. El Manager la verifica **completa** (el usuario pidió "toda", no al azar): etapas nuevas 1a (architect), 2a (designer, con capturas de la maqueta), 4a (planner), 7a (tester, corriendo sus pruebas), cierre de lote (coder) y 9c/10/§11 (breakers, reviewer, security, debugger reproduciendo lo que bloquea).
- **Ciclo largo del planner:** cada lote anota su estimación de líneas; al cerrar la slice se compara con lo real.
- **Retrospectiva de agentes** (D-045, manual §9.8): qué se escapó y quién debió verlo, qué punto no sirvió (poda tras 3 slices), si el cambio anterior funcionó. Los agentes no editan su propia definición.
- 24 lecciones pasaron a `Promovida` (ahora son puntos de las listas); nueva L-084. Commits `ce98c2d` a `33f62ab`, todos marcados `→ VEGU`.

## En curso
- Nada. Sin agentes ni panes abiertos.

## Próximos pasos (desde tasks.md)
1. **Opcional (recomendado):** prueba en seco de la autorrevisión del planner sobre `VS-004/plan.md`, sin cambiar nada: dice si la lista funciona y si al plan le falta algo antes de construir.
2. **Crear la carpeta y la rama** (playbook §8): `git worktree add ../CONTAPP-VS-004 -b feature/VS-004-aviso-amable main`; `npm ci` y `npx playwright install webkit`.
3. **Lote 1 (P-1 a P-3, riesgo Alto):** tester trabajo A con su autorrevisión → **etapa 7a** (verificar su tabla y correr las pruebas) → commit en rojo → coder con su autorrevisión → verificar su tabla. Al cerrar: 3 fotos del usuario en el iPhone (plan §2.5). Títulos de sección de los reportes en ASCII y espera con `grep -F` (L-083).
4. Pendientes del Manager: glosario de `project-context` (`notice`, `foreignLetter`/`hasForeignLetter`, más `classifyCharacters`, `paintPieces`, `findPending`, `char--<grupo>`, `colored-text`, `pending`, `readLines`); `edge-cases` §3 y §5 con la regla de VS-004 (C-011/C-016, lo que sigue en silencio) y L-074; **resumir el índice de `lessons.md`** (bajó de 81 a 58 líneas; el tope es ~40). Al cerrar VS-004: reemplazar C-016 y ajustar C-011; métricas de autorrevisión y estimación (§9.7) y primera retrospectiva de agentes (§9.8).
5. **Propuestas para decidir con el usuario (con ficha, D-030):** script `test:e2e:fresh` y `.last-run.json` en `.gitignore` (L-070); `gitleaks-action@v2` con Node 20; F-004 §5.7 "puede pasar de 5 líneas" (L-071); lección "buscar también el selector copiado de una ayuda compartida" si se repite (hallazgo del planner).
6. **T-008 — MANT-002:** el designer toma capturas de su propia maqueta. **T-004 — VEGU:** en una sesión en la carpeta de VEGU (L-061 a L-084, `change-triage`, D-036 a D-045).

## Bloqueos / pendientes del usuario
- **A-001 por revisar:** una foto en **producción** con el teclado cerrado y la frase de 100 `El niño Mateo tiene 7 años y lee cuentos largos con su abuela. ¡Hoy contó 25 ovejas antes de dormir!`.
- **A-002 (5 s) por confirmar** en el iPhone al hacer TC-099 (P-9).
- Para decidir cuando convenga: (a) regla automática contra caracteres invisibles (L-018); (c) slices para la deuda DT-001 a DT-024 (propuesta: un lote de mantenimiento con DT-017, DT-019, DT-020, DT-022 y DT-011 (b)); (d) slice "Ver bien en otros tamaños"; (e) dónde se comprueban a mano la composición del teclado y arrastrar y soltar.
