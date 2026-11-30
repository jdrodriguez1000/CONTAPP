# Progreso del proyecto
**Última actualización:** 2026-11-30 · **Versión del producto:** 0.005.000

> **Reglas del archivo:** gerencial, no acumulativo: se **reemplaza** en cada cierre (historial en git). Máx. **50 líneas**. Estructura fija: Última actualización · Dónde estamos · Última sesión · En curso · Próximos pasos (desde `tasks.md`) · Bloqueos / pendientes del usuario.

## Dónde estamos
- **Fase 0 ✓ · VS-001 ✓ · MANT-001 ✓ · VS-002 ✓ · VS-003 ▸ revisión de cierre (slice 3 de 6), ronda 1: corrección de BRK-U-1.** Producción: `https://contapp-tawny.vercel.app` (v0.005.000).
- **Rama:** `feature/VS-003-letras-en-su-grupo` en `../CONTAPP-VS-003`, subida, último commit `8188a07` (pruebas en rojo: **su CI sale roja a propósito**). Preview estable: `https://contapp-git-feature-vs-00-07c853-jdrodriguez1000-8207s-projects.vercel.app`. Página de avance: `https://claude.ai/artifact/GkYgfLAmdVDan5trEmSDhE` (D-019).

## Última sesión
- **2026-11-30 (14.ª): lote 4 cerrado y revisión de cierre empezada.**
- **Lote 4:** tester `70984fa` (TC-078 de control, sin `fix(P-6)`; L-045 demostrado). CI 46457535654 en verde (461 unitarias, 305 E2E); los 19 rojos locales del tester eran carga (L-076). Capturas `281adbd`; designer: 0 bloqueantes. **P-7:** rojo válido en la preview del lote 1 (`339b710`, 4 fallan por `the layer of colors`) y verde 12/12 en la de `b55b99f` (`3dc3757`). **P-8:** el usuario informa los 8 puntos bien en claro y oscuro (sin fotos; `evidence/iphone-manual.md`).
- **Breakers (riesgo Alto aprobado):** BRK-U-1 (guion + número: la capa parte la línea en otro sitio que el campo; cursor y selección en otra letra), BRK-U-2 (signos y emojis mezclados: una línea más), BRK-C-1 (componer sobre una selección: fichas atrasadas un instante). Reproducidos por el Manager.
- **Ficha de evaluación (D-030):** el usuario pidió evaluar impacto, probabilidad, costo y urgencia antes de decidir; quedó como skill `change-triage` (en `main`, `81f4d05`). Resultado: BRK-U-1 ahora; BRK-U-2 solo si sale con BRK-U-1; BRK-C-1 deuda (DT-021). Tester ronda 1: 19 pruebas en rojo (`8188a07`); el plan no cambió.
- D-031: la app sin barra de Safari espera a VS-006. Lecciones L-073 a L-078.

## En curso
- Ningún agente ni pane abierto. Nada sin commit en la rama.

## Próximos pasos (desde tasks.md)
1. **Coder, ronda 1:** corregir BRK-U-1 hasta poner en verde las 19 de `colored-text.spec.ts` (`--grep "BRK-"`). Si la corrección cambia el plan o la técnica de la capa (§2.3), **traerla al usuario antes** (manual §5). BRK-U-2 entra solo si queda en verde con la misma corrección; si no, ficha → deuda. E2E que corre en su cierre: `npm run test:e2e` completo (con `--workers` bajo, L-076). Antes: `npm run build` y puerto 4173 libre (L-067, L-070).
2. CI en verde → tester B sobre los commits de la ronda → nivel de riesgo de la entrega (diff desde `d66ac2e`) → reviewer (con mutación) ∥ security → verificación del Manager → preview, PR y aceptación del usuario (con comprobación de BRK-U-1 en el iPhone: `mi numero 1-2-3-4-5-6-7-8-9-1-2-3-4-5-6-7-8-9`, el cursor tras el último 9).
3. Al fusionar: DT-010 atendida en `_project/tech-debt.md` (en `main`); métricas de la slice con el conteo de la ficha (Ahora · Deuda · Descartar).
4. Pendientes del Manager: glosario de `project-context` (`classifyCharacters`, `paintPieces`, `findPending`, `char--<grupo>`, `colored-text`, `pending`, `readLines`); `edge-cases` §5 con "color coincide con el grupo" y signos en el punto de corte (L-074); resumir el índice de `lessons.md` (pasa de 40 líneas); tope por sonda en el paquete del breaker (L-077).
5. **Propuestas para decidir con el usuario (con ficha, D-030):** checklist del tester por L-068; script `test:e2e:fresh` y `.last-run.json` en `.gitignore` (L-070); `gitleaks-action@v2` con Node 20; F-004 §5.7 "puede pasar de 5 líneas" (L-071).
6. **T-004 — VEGU:** en una sesión en la carpeta de VEGU (suma L-061 a L-078 y la skill `change-triage`).

## Bloqueos / pendientes del usuario
- **A-001 por revisar:** una foto en **producción** con el teclado cerrado y la frase de 100 `El niño Mateo tiene 7 años y lee cuentos largos con su abuela. ¡Hoy contó 25 ovejas antes de dormir!`.
- Opcional: las fotos de P-8, si quiere guardarlas como evidencia.
- Para decidir cuando convenga: (a) regla automática contra caracteres invisibles (L-018); (c) slices para DT-001 a DT-021; (d) slice "Ver bien en otros tamaños"; (e) dónde se comprueban a mano la composición del teclado y arrastrar y soltar. (b) resuelta: D-031.
