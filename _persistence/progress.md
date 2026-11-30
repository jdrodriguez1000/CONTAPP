# Progreso del proyecto
**Última actualización:** 2026-11-30 · **Versión del producto:** 0.006.000

> **Reglas del archivo:** gerencial, no acumulativo: se **reemplaza** en cada cierre (historial en git). Máx. **50 líneas**. Estructura fija: Última actualización · Dónde estamos · Última sesión · En curso · Próximos pasos (desde `tasks.md`) · Bloqueos / pendientes del usuario.

## Dónde estamos
- **Fase 0 ✓ · VS-001 ✓ · MANT-001 ✓ · VS-002 ✓ · VS-003 ✓ (3 de 6 slices).** Producción: `https://contapp-tawny.vercel.app` (v0.006.000, etiqueta `v0.006.000`). Página de avance: `https://claude.ai/artifact/GkYgfLAmdVDan5trEmSDhE` (D-019).
- Siguiente slice: **VS-004 "Aviso amable"** (T-007), aún sin definir.

## Última sesión
- **2026-11-30 (15.ª): VS-003 cerrada y en producción.**
- Ronda 1: el coder probó 4 valores de CSS (~25 min) para BRK-U-1 sin resolverlo; el usuario lo detuvo y decidió **BRK-U-1 y BRK-U-2 como deuda (DT-023, D-032)**. Cambio del coder descartado sin commit.
- Tester: 19 pruebas a `test.fixme` (`480d081`); la CI en Linux falló en 5 frases más por la letra (46482141092, L-044) → todo el grupo expuesto en fixme, 27 (`ce12bd3`). CI 46485364685 en verde (325 E2E).
- Reviewer: 0 bloqueantes (mutación 131/136, sobrevivientes preexistentes). Security: 0 hallazgos del cambio. Sus 6 propuestas, con la ficha, aprobadas como deuda: DT-022, DT-024 y notas en DT-001, DT-017, DT-019, DT-020, DT-021, DT-023. DT-010 atendida.
- Verificación del Manager en verde (trazabilidad, TDD, gitleaks, published 12/12 en la preview). **Aceptación del usuario: commit `239b570`.** PR #4 fusionado (`4cf1675`); producción comprobada (`curl` 200 y `test:published` 12/12).
- D-032; lecciones L-079 a L-082 (L-082: diagnóstico primero y tope de tiempo al coder ante comportamiento del navegador).

## En curso
- Nada. Sin agentes ni panes abiertos; carpeta y rama de VS-003 eliminadas.

## Próximos pasos (desde tasks.md)
1. **Elegir con el usuario qué sigue:** VS-004 (T-007, roadmap) o antes deuda / la slice "Ver bien en otros tamaños" (decisión pendiente (c) y (d)).
2. Si VS-004: architect en `main` con la fila de `roadmap.md`, D-005, D-006 y C-011; esbozo de pasos para aprobar.
3. Pendientes del Manager: glosario de `project-context` (`classifyCharacters`, `paintPieces`, `findPending`, `char--<grupo>`, `colored-text`, `pending`, `readLines`); `edge-cases` §5 con "color coincide con el grupo" y signos en el punto de corte (L-074); **resumir el índice de `lessons.md`** (pasa de 40 líneas); tope por sonda en el paquete del breaker (L-077) y diagnóstico primero en el del coder (L-082).
4. **Propuestas para decidir con el usuario (con ficha, D-030):** checklist del tester por L-068; script `test:e2e:fresh` y `.last-run.json` en `.gitignore` (L-070; el reviewer vio uno subido en `evidence/capturas/lote-4/`); `gitleaks-action@v2` con Node 20; F-004 §5.7 "puede pasar de 5 líneas" (L-071).
5. **T-004 — VEGU:** en una sesión en la carpeta de VEGU (L-061 a L-082 y la skill `change-triage`).

## Bloqueos / pendientes del usuario
- **A-001 por revisar:** una foto en **producción** con el teclado cerrado y la frase de 100 `El niño Mateo tiene 7 años y lee cuentos largos con su abuela. ¡Hoy contó 25 ovejas antes de dormir!`.
- Para decidir cuando convenga: (a) regla automática contra caracteres invisibles (L-018); (c) slices para la deuda DT-001 a DT-024 (propuesta: un lote de mantenimiento de pruebas con DT-017, DT-019, DT-020, DT-022); (d) slice "Ver bien en otros tamaños"; (e) dónde se comprueban a mano la composición del teclado y arrastrar y soltar.
