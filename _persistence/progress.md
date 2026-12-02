# Progreso del proyecto
**Última actualización:** 2026-12-02 · **Versión del producto:** 0.007.000

> **Reglas del archivo:** gerencial, no acumulativo: se **reemplaza** en cada cierre (historial en git). Máx. **50 líneas**. Estructura fija: Última actualización · Dónde estamos · Última sesión · En curso · Próximos pasos (desde `tasks.md`) · Bloqueos / pendientes del usuario.

## Dónde estamos
- **Fase 0 ✓ · VS-001 a VS-004 ✓ (4 de 6) · VS-005 ▸ "Borrar y empezar de nuevo": definida, diseñada y planeada.** Producción: `https://contapp-tawny.vercel.app` (v0.007.000). Página de avance: `https://claude.ai/artifact/GkYgfLAmdVDan5trEmSDhE` (D-019).
- VS-005 está lista para construir (DoR completa): plan aprobado de 9 pasos en 3 lotes (`_project/slices/VS-005/plan.md`). Todavía **no** existen la rama ni la carpeta de la slice.

## Última sesión
- **2026-12-02 (22.ª):**
  - Retrospectiva de VS-004 aplicada (D-048, `ebc26c8`): se ampliaron el punto 9 del architect, el 6 del tester y el 13 del planner. L-090 y L-098 quedaron promovidas.
  - VS-005 definida por el architect (D-049, `ee41f17`): F-007, CA-49 a CA-62, TC-100 a TC-114. DT-003 queda fuera, con su disparador.
  - Diseño aprobado (D-050, `4b08f5f`): botón `Borrar` con borrador, en la fila del título (opción A).
  - Plan aprobado (D-051, `e85265b`): `clearAll` en `src/main.ts`; el foco se mantiene con `mousedown` + `preventDefault` y `focus()` en `click`. Deshacer queda apagado después de borrar (aceptado).
  - Etapas 1a, 2a y 4a verificadas por el Manager. Capturas WebKit de las maquetas: solo en el scratchpad, no versionadas.
  - Lecciones nuevas: L-100 a L-102.

## En curso
- T-009 (VS-005), en la etapa 6. No hay agentes ni paneles abiertos.

## Próximos pasos (desde tasks.md)
1. **T-009 — VS-005, etapa 6:**
   - `git worktree add ../CONTAPP-VS-005 -b feature/VS-005-borrar-todo main`;
   - en esa carpeta, `npm ci` y `npx playwright install webkit`.
2. **Lote 1 (P-1, riesgo Normal):**
   - tester, trabajo A: `CLEAR_BUTTON_TEXT`, `screenText`, `expectScreenNotice` y 4 pruebas viejas reescritas (plan §3 P-1 y §7), `clear-button.spec.ts` y capturas;
   - etapa 7a: verificar sus 15 puntos y correr el rojo;
   - commit en rojo y después el coder.
   - Ojo: casi toda la E2E se pone en rojo por `expectScreenNotice`, y eso es lo esperado.
3. **Pendientes del Manager:**
   - glosario de `project-context`: `notice`, `showNotice`, `hideNotice`, `hasForeignLetter`, `isForeignLetter`, `splitCharacter`, `removeInvisibles`, los de VS-003 y los nuevos `clearButton`/`ClearButton`, `clearAll` y `TitleRow`/`title-row`;
   - `edge-cases` §3 y §5 con C-018;
   - resumir el índice de `lessons.md` (~88 líneas; el tope es ~40).
4. **Para decidir con el usuario (con ficha):** sugerencia `z-index` (propuesta: descartar); `test:e2e:fresh` y `.last-run.json` (L-070); `gitleaks-action@v2` con Node 20; F-004 §5.7 (L-071).
5. **T-008 — MANT-002** y **T-004 — VEGU** (suma L-100 a L-102 y D-048).

## Bloqueos / pendientes del usuario
- **Al cerrar el lote 2 de VS-005:** comprobación temprana en el iPhone (plan §2.5, unos 5 min): ¿el teclado sigue abierto?, ¿se abre si estaba cerrado?, ¿el botón se oscurece al tocarlo?
- **A-001 por revisar:** foto en producción con el teclado cerrado y la frase de 100 caracteres.
- Para decidir cuando convenga:
  - (a) regla contra caracteres invisibles (L-018, DT-026);
  - (b) letra + tono de piel suelto (DT-027);
  - (c) lote de mantenimiento con DT-001, DT-025, DT-017, DT-019, DT-020, DT-022 y DT-011 (b);
  - (d) slice "Ver bien en otros tamaños";
  - (e) dónde se comprueban a mano el teclado y arrastrar y soltar.
