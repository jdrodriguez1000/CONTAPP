# Progreso del proyecto
**Última actualización:** 2026-12-01 · **Versión del producto:** 0.006.000

> **Reglas del archivo:** gerencial, no acumulativo: se **reemplaza** en cada cierre (historial en git). Máx. **50 líneas**. Estructura fija: Última actualización · Dónde estamos · Última sesión · En curso · Próximos pasos (desde `tasks.md`) · Bloqueos / pendientes del usuario.

## Dónde estamos
- **Fase 0 ✓ · VS-001 ✓ · MANT-001 ✓ · VS-002 ✓ · VS-003 ✓ · VS-004 ▸ (3 de 6 slices terminadas).** Producción: `https://contapp-tawny.vercel.app` (v0.006.000). Página de avance: `https://claude.ai/artifact/GkYgfLAmdVDan5trEmSDhE` (D-019).
- **VS-004 "Aviso amable" (T-007): lote 1 de 3 terminado.** Rama `feature/VS-004-aviso-amable` en `../CONTAPP-VS-004` (dependencias y WebKit instalados), subida a GitHub. Una letra de otro idioma ya borra todo (todavía sin mensaje). Preview: `https://contapp-git-feature-vs-00-a77517-jdrodriguez1000-8207s-projects.vercel.app`.

## Última sesión
- **2026-12-01 (18.ª):** prueba en seco de la autorrevisión del planner sobre el plan aprobado (14 ✅, 2 ❌). Correcciones aprobadas (D-046): estimación con referencia por lote; `contrast` y `KEYBOARD_LIMIT` como ayudas compartidas (corte 0.04045); F-006 §3 y VS-004.md §8 alineados con D-035. Commit `52fcee7` en `main`.
- **Lote 1 (P-1 a P-3):** tester A (171 unitarias + 77 E2E en rojo, verificado en la etapa 7a; commit `50040f7`). Plan §5.2 aclarado: manda la tabla (ª y º no avisan). Coder: `hasForeignLetter` con la misma regla del filtro, borrado en `applyInput` (`notice: true`), condición en `applyChange` (+33/−11, estimado ~30). CI 46669634627 en verde sobre `c13c396` al 2.º intento (el 1.º falló por la red de Ubuntu, L-088): 369 E2E, 27 fixme, 628 unitarias. El usuario probó los 3 puntos en su iPhone: bien (sin fotos; `evidence/iphone-lote-1.md`).
- `cross-spawn` crítico (solo desarrollo) → DT-025. Lecciones L-085 a L-090; L-007 obsoleta.

## En curso
- Nada abierto: sin agentes ni paneles. La carpeta `../CONTAPP-VS-004` se queda para el lote 2.

## Próximos pasos (desde tasks.md)
1. **Lote 2 (P-4, P-5, riesgo Alto ante la duda):** en `../CONTAPP-VS-004`, tester trabajo A (región `notice`, `expectNoticeShown`, `readNotice`, `openAppPaused`, `contrast` a `color-helpers.ts` con las copias viejas importándola, TC-086 completo, TC-091 a TC-093, capturas de los estados 1 a 6 de F-006) → **etapa 7a** (correr sus pruebas) → commit en rojo → coder (`src/notice.ts`, región en `index.html`, CSS, temporizador de 5 s) → verificar su tabla → subir y CI en verde. Luego designer trabajo C sobre las capturas del lote 2.
2. **Antes del commit en rojo del lote 2:** correr `npx knip` (L-058) y revisar el puerto 4173 (L-067): el tester no puede.
3. **Al cerrar el lote 2:** comprobación en el iPhone (plan §2.5: VoiceOver lee el mensaje, el teclado sigue abierto). Revisar a la vez que el teclado siguió abierto en el punto 1 del lote 1.
4. Pendientes del Manager: glosario de `project-context` (`notice`, `hasForeignLetter`, `isForeignLetter`, `splitCharacter`, `removeInvisibles` y los de VS-003); `edge-cases` §3 y §5 con la regla de VS-004; **resumir el índice de `lessons.md`** (~76 líneas, tope ~40). Al cerrar VS-004: reemplazar C-016 y ajustar C-011; métricas §9.7 con estimación vs. real (lote 1: ~30 → +33); primera retrospectiva de agentes (§9.8), con las 8 notas del planner sobre su lista, L-090 y la pregunta del tester sobre la selección tras un rechazo en silencio con todo seleccionado.
5. **Para decidir con el usuario (con ficha):** script `test:e2e:fresh` y `.last-run.json` en `.gitignore` (L-070); `gitleaks-action@v2` con Node 20; F-004 §5.7 (L-071); `numberRow` exportada sin uso en `field-helpers.ts` (knip, preexistente).
6. **T-008 — MANT-002** y **T-004 — VEGU** (L-085 a L-087, L-090 suman).

## Bloqueos / pendientes del usuario
- **A-001 por revisar:** una foto en **producción** con el teclado cerrado y la frase de 100 `El niño Mateo tiene 7 años y lee cuentos largos con su abuela. ¡Hoy contó 25 ovejas antes de dormir!`.
- **A-002 (5 s) por confirmar** en el iPhone al hacer TC-099 (P-9).
- Para decidir cuando convenga: (a) regla automática contra caracteres invisibles (L-018); (c) lote de mantenimiento con DT-001, DT-025, DT-017, DT-019, DT-020, DT-022 y DT-011 (b); (d) slice "Ver bien en otros tamaños"; (e) dónde se comprueban a mano la composición del teclado y arrastrar y soltar.
