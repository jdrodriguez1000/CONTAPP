# Progreso del proyecto
**Última actualización:** 2026-12-01 · **Versión del producto:** 0.007.000

> **Reglas del archivo:** gerencial, no acumulativo: se **reemplaza** en cada cierre (historial en git). Máx. **50 líneas**. Estructura fija: Última actualización · Dónde estamos · Última sesión · En curso · Próximos pasos (desde `tasks.md`) · Bloqueos / pendientes del usuario.

## Dónde estamos
- **Fase 0 ✓ · VS-001 ✓ · MANT-001 ✓ · VS-002 ✓ · VS-003 ✓ · VS-004 ✓ (4 de 6 slices terminadas).** Producción: `https://contapp-tawny.vercel.app` (v0.007.000, `test:published` 17/17). Página de avance: `https://claude.ai/artifact/GkYgfLAmdVDan5trEmSDhE` (D-019).
- **VS-004 "Aviso amable" terminada:** PR #5, fusión `cf84411`, aceptada el 2026-12-01 en el commit `b7d598c`, sin fotos. Rama y carpeta `../CONTAPP-VS-004` borradas. Sigue **VS-005 "Borrar y empezar de nuevo"** (T-009).

## Última sesión
- **2026-12-01 (21.ª):**
  - Coder del lote 3: `ae048ab` (P-6, token `--size-card-min-height`) y `9479b05` (P-7, `pageshow` → `hideNotice`), +8/−3 contra ~10 estimadas. CI 46710259936 en verde (628 unitarias, 415 E2E).
  - Designer C del lote 3: 0 bloqueantes. P-8: la preview del lote 1 da 15 rojos y 2 verdes; la de `1d87a99`, 17/17.
  - P-9 en el iPhone: 8 de 8 puntos bien. **R-2 cerrado** (VoiceOver repite el mensaje); P-7 ok; "vez 😊" a 320 px bien.
  - Revisión de cierre de nivel Alto, ronda 1 (el tester B se saltó porque no tenía tarea, L-099):
    - breakers: BRK-C-1 = BRK-U-2 → DT-026; BRK-U-1 → DT-027.
    - reviewer: 0 bloqueantes; H1 → DT-028; H2 se sumó a DT-022; DT-011 (a) atendida.
    - security: 0 hallazgos.
  - Cierre de la slice:
    - C-016 → C-018 y C-011 ajustada; A-002 validado; D-047; lecciones L-096 a L-099.
    - Métricas y retrospectiva en `VS-004/reports/clasificacion-9c.md`.

## En curso
- Nada abierto: sin agentes ni paneles ni carpetas de slice.

## Próximos pasos (desde tasks.md)
1. **Decidir con el usuario los 3 cambios de la retrospectiva**: R-1 en architect, R-2 en tester y R-3 en planner, por L-090 repetida. Cada uno tiene su ficha en `clasificacion-9c.md`; son de riesgo Alto (cadena de entrega) y los agentes no editan su propia definición. Si se aprueban, el Manager los aplica en `main` con su commit.
2. **T-009 — VS-005 "Borrar y empezar de nuevo"** (F-007, botón grande para borrar todo): lanzar al architect con la fila del roadmap.
3. **Pendientes del Manager:**
   - glosario de `project-context` (`notice`, `showNotice`, `hideNotice`, `hasForeignLetter`, `isForeignLetter`, `splitCharacter`, `removeInvisibles` y los de VS-003);
   - `edge-cases` §3 y §5 con C-018;
   - **resumir el índice de `lessons.md`** (~85 líneas; el tope es ~40).
4. **Para decidir con el usuario (con ficha):**
   - sugerencia `z-index` del designer (propuesta: descartar);
   - script `test:e2e:fresh` y los `.last-run.json` en `.gitignore` (L-070);
   - `gitleaks-action@v2` con Node 20;
   - F-004 §5.7 (L-071).
5. **T-008 — MANT-002** y **T-004 — VEGU** (L-092 a L-099 y la retrospectiva).

## Bloqueos / pendientes del usuario
- **A-001 por revisar:** foto en **producción** con el teclado cerrado y la frase de 100 caracteres `El niño Mateo tiene 7 años y lee cuentos largos con su abuela. ¡Hoy contó 25 ovejas antes de dormir!`.
- Para decidir cuando convenga:
  - (a) regla contra caracteres invisibles (L-018; ahora también DT-026);
  - (b) qué debe quedar con "letra + tono de piel suelto" (DT-027);
  - (c) lote de mantenimiento con DT-001, DT-025, DT-017, DT-019, DT-020, DT-022 y DT-011 (b);
  - (d) slice "Ver bien en otros tamaños";
  - (e) dónde se comprueban a mano la composición del teclado y arrastrar y soltar.
