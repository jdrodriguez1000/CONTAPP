# Progreso del proyecto
**Última actualización:** 2026-12-01 · **Versión del producto:** 0.006.000

> **Reglas del archivo:** gerencial, no acumulativo: se **reemplaza** en cada cierre (historial en git). Máx. **50 líneas**. Estructura fija: Última actualización · Dónde estamos · Última sesión · En curso · Próximos pasos (desde `tasks.md`) · Bloqueos / pendientes del usuario.

## Dónde estamos
- **Fase 0 ✓ · VS-001 ✓ · MANT-001 ✓ · VS-002 ✓ · VS-003 ✓ · VS-004 ▸ (3 de 6 slices terminadas).** Producción: `https://contapp-tawny.vercel.app` (v0.006.000). Página de avance: `https://claude.ai/artifact/GkYgfLAmdVDan5trEmSDhE` (D-019).
- **VS-004 "Aviso amable" (T-007): lotes 1 y 2 ✓; lote 3 con sus pruebas en rojo** (commit `2a8d956`, **solo local**, sin subir: la CI saldría en rojo hasta el coder). Rama `feature/VS-004-aviso-amable` en `../CONTAPP-VS-004`; en el remoto hasta `5f737f2`. Preview: `https://contapp-git-feature-vs-00-a77517-jdrodriguez1000-8207s-projects.vercel.app`.

## Última sesión
- **2026-12-01 (20.ª):** coder del lote 2: `feat(P-4)` `02d5477` y `feat(P-5)` `6fff300` (+55/−1 en `src/` e `index.html`, estimado ~45). Local: 4 tiempos agotados por carga (TC-087, TC-063), verdes con 1 proceso; **CI 46698263506 en verde** sobre `2c1b438`: 390 E2E, 27 fixme, 628 unitarias, 3,6 min. `knip`: solo `hideNotice` nueva (prevista, P-7).
- Designer trabajo C del lote 2: **0 bloqueantes**; pega menor ("vez 😊" sola en la 3.ª línea a 320, se mira en P-9; arreglo posible `text-wrap: balance`) y sugerencia `z-index` como token (propuesto descartar, PI-2). El Manager comparó por hash las 56 capturas de VS-003: idénticas (L-095).
- Usuario comprobó el lote 2 en su iPhone: "funcionando tal como se espera" (`evidence/iphone-lote-2.md`, `4b3887d`). **Sin respuesta aún** a si VoiceOver repitió el mensaje con una segunda "ç" (R-2).
- Tester trabajo A del lote 3: 25 pruebas nuevas + 12 de TC-095 ampliadas en `notice.spec.ts`, `notice-helpers.ts` nuevo, 5 publicadas en `published.spec.ts`, capturas con alto mínimo. **Etapa 7a confirmada corriendo yo:** 404 verdes, 11 rojos (6 + 1 por alto mínimo y token, 4 por `pageshow`), 27 fixme; capturas 60/14 (`calculated min-height`); `check` verde; `knip` sin nada nuevo; puerto 4173 libre. Lecciones L-093 a L-095.

## En curso
- Nada abierto: sin agentes ni paneles. La carpeta `../CONTAPP-VS-004` se queda para el coder del lote 3.

## Próximos pasos (desde tasks.md)
1. **Coder del lote 3** en `../CONTAPP-VS-004` (riesgo **Normal**, plan §4): `feat(P-6)` token `--size-card-min-height` y alto mínimo de `.count` y `.notice:not(:empty)`; `feat(P-7)` `pageshow` llama `hideNotice`. Cierre: `npm run check`, unitarias, `npm run test:e2e` completo y capturas a `evidence/capturas/lote-3/`. Verificar su tabla (puntos 1, 4, 6, 7, 13) → subir la rama → CI en verde (L-044: medidas en Linux).
2. **P-8:** el Manager corre `published.spec.ts` contra la preview del lote 1 (rojo; el tester espera más rojos que TC-086/TC-091, ver su pregunta 1; luego borrar `evidence/published/`, L-050) y contra la del commit a aceptar (verde). Direcciones con `vercel ls contapp -m githubCommitSha=<sha>` (L-026).
3. **Designer trabajo C** del lote 3 y **P-9 en el iPhone** (lista de 8 puntos con foto, plan §3 P-9; incluye "vez 😊" a 320 y VoiceOver repitiendo).
4. Revisión de cierre de VS-004 (riesgo por diff real) → preview → aceptación → fusión → v0.007.000.
5. Pendientes del Manager: glosario de `project-context` (`notice`, `showNotice`, `hideNotice`, `hasForeignLetter`, `isForeignLetter`, `splitCharacter`, `removeInvisibles` y los de VS-003); `edge-cases` §3 y §5 con la regla de VS-004; **resumir el índice de `lessons.md`** (pasa de ~80 líneas, tope ~40). Al cerrar VS-004: reemplazar C-016 y ajustar C-011; métricas §9.7 (lote 1: ~30 → +33; lote 2: ~45 → +55); retrospectiva (§9.8) con L-090 (**repetida**: el coder la volvió a proponer en el lote 2 → atajar en el origen, punto del planner), L-091, L-094 y las 8 notas del planner.
6. **Para decidir con el usuario (con ficha):** sugerencia `z-index` del designer (propuesto descartar); script `test:e2e:fresh` y `.last-run.json` (L-070); `gitleaks-action@v2` con Node 20; F-004 §5.7 (L-071); `numberRow` sin uso (knip, preexistente).
7. **T-008 — MANT-002** y **T-004 — VEGU** (suman L-093 a L-095).

## Bloqueos / pendientes del usuario
- **R-2:** ¿VoiceOver volvió a leer el mensaje con una segunda "ç"? Si no se probó, va en P-9.
- **A-001 por revisar:** foto en **producción** con el teclado cerrado y la frase de 100 `El niño Mateo tiene 7 años y lee cuentos largos con su abuela. ¡Hoy contó 25 ovejas antes de dormir!`.
- **A-002 (5 s):** confirmado de palabra en el lote 2; se cierra con TC-099 (P-9).
- Para decidir cuando convenga: (a) regla contra caracteres invisibles (L-018); (c) lote de mantenimiento con DT-001, DT-025, DT-017, DT-019, DT-020, DT-022 y DT-011 (b); (d) slice "Ver bien en otros tamaños"; (e) dónde se comprueban a mano la composición del teclado y arrastrar y soltar.
