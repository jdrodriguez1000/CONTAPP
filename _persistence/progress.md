# Progreso del proyecto
**Última actualización:** 2026-12-01 · **Versión del producto:** 0.006.000

> **Reglas del archivo:** gerencial, no acumulativo: se **reemplaza** en cada cierre (historial en git). Máx. **50 líneas**. Estructura fija: Última actualización · Dónde estamos · Última sesión · En curso · Próximos pasos (desde `tasks.md`) · Bloqueos / pendientes del usuario.

## Dónde estamos
- **Fase 0 ✓ · VS-001 ✓ · MANT-001 ✓ · VS-002 ✓ · VS-003 ✓ · VS-004 ▸ (3 de 6 slices terminadas).** Producción: `https://contapp-tawny.vercel.app` (v0.006.000). Página de avance: `https://claude.ai/artifact/GkYgfLAmdVDan5trEmSDhE` (D-019).
- **VS-004 "Aviso amable" (T-007): lote 1 ✓; lote 2 con sus pruebas en rojo** (commit `7868d92`, **solo local**, sin subir: la CI saldría en rojo hasta el coder). Rama `feature/VS-004-aviso-amable` en `../CONTAPP-VS-004`. Preview (lote 1): `https://contapp-git-feature-vs-00-a77517-jdrodriguez1000-8207s-projects.vercel.app`.

## Última sesión
- **2026-12-01 (19.ª):** tester trabajo A del lote 2 (P-4, P-5): 21 pruebas nuevas en `notice.spec.ts` (TC-086 completo, TC-091, TC-092, TC-093 a-e), ayudas `expectNoticeShown`, `readNotice`, `openAppPaused`, `NOTICE_TEXT`; `expectNoNotice` con la región siempre presente; `contrast` compartida en `color-helpers.ts`; 22 capturas de los estados 1 a 6 de F-006. Autorrevisión: ronda 1 con 1 ❌ (faltaba "deshacer no cambia el tiempo"), ronda 2 sin ❌.
- **Etapa 7a (Manager), los 15 puntos confirmados:** E2E `iphone` 235 rojos, todos por falta de la región del aviso; 154 verdes; 27 fixme. Un tiempo agotado por carga (`screen.spec.ts:178`) pasa solo en 10,8 s (L-076; la corrida tardó 12 min porque corrí `knip` a la vez). Capturas: 22 rojas y 52 verdes. `check` y 628 unitarias en verde. `knip` sin nada nuevo. Panel del tester cerrado.
- Lecciones L-091 y L-092.

## En curso
- Nada abierto: sin agentes ni paneles. La carpeta `../CONTAPP-VS-004` se queda para el coder del lote 2.

## Próximos pasos (desde tasks.md)
1. **Coder del lote 2** en `../CONTAPP-VS-004` (riesgo Alto ante la duda): `feat(P-4)` región en `index.html`, `src/notice.ts`, llamada en `main.ts`, CSS del aviso; `feat(P-5)` temporizador de 5 s. Cierre: `npm run check`, `npm run test:unit`, `npm run test:e2e` completo y capturas a `evidence/capturas/lote-2/`. Verificar su tabla (puntos 1, 4, 6, 7 y 13) → subir la rama → CI en verde. Que el coder no corra otra cosa pesada a la vez que la E2E.
2. **Designer trabajo C** sobre las capturas del lote 2 (en paralelo con el tester A del lote 3).
3. **Comprobación en el iPhone del lote 2** (plan §2.5): VoiceOver lee el mensaje, el teclado sigue abierto. Suma (pregunta 4 del tester): si el teclado estaba cerrado sigue cerrado, y tocar el mensaje no hace nada. Revisar también el teclado del punto 1 del lote 1.
4. Preguntas del tester para tener en cuenta (no bloquean): la posición del mensaje (12 px bajo el campo, ancho de la cuadrícula) se mide en el lote 3 (P-6); TC-087 es larga (9 a 17 s, tope 30): si la CI la marca por tiempo, el tester la parte en un trabajo B.
5. Pendientes del Manager: glosario de `project-context` (`notice`, `hasForeignLetter`, `isForeignLetter`, `splitCharacter`, `removeInvisibles` y los de VS-003); `edge-cases` §3 y §5 con la regla de VS-004; **resumir el índice de `lessons.md`** (~78 líneas, tope ~40). Al cerrar VS-004: reemplazar C-016 y ajustar C-011; métricas §9.7 (lote 1: ~30 → +33; lote 2 estimado ~45); retrospectiva de agentes (§9.8), con las 8 notas del planner, L-090, L-091 y la pregunta del tester sobre la selección tras un rechazo en silencio.
6. **Para decidir con el usuario (con ficha):** script `test:e2e:fresh` y `.last-run.json` en `.gitignore` (L-070); `gitleaks-action@v2` con Node 20; F-004 §5.7 (L-071); `numberRow` exportada sin uso en `field-helpers.ts` (knip, preexistente).
7. **T-008 — MANT-002** y **T-004 — VEGU** (L-085 a L-087, L-090, L-091 suman).

## Bloqueos / pendientes del usuario
- **A-001 por revisar:** una foto en **producción** con el teclado cerrado y la frase de 100 `El niño Mateo tiene 7 años y lee cuentos largos con su abuela. ¡Hoy contó 25 ovejas antes de dormir!`.
- **A-002 (5 s) por confirmar** en el iPhone al hacer TC-099 (P-9).
- Para decidir cuando convenga: (a) regla automática contra caracteres invisibles (L-018); (c) lote de mantenimiento con DT-001, DT-025, DT-017, DT-019, DT-020, DT-022 y DT-011 (b); (d) slice "Ver bien en otros tamaños"; (e) dónde se comprueban a mano la composición del teclado y arrastrar y soltar.
