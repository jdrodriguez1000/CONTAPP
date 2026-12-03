# Progreso del proyecto
**Última actualización:** 2026-12-03 · **Versión del producto:** 0.007.000

> **Reglas del archivo:** gerencial, no acumulativo: se **reemplaza** en cada cierre (historial en git). Máx. **50 líneas**. Estructura fija: Última actualización · Dónde estamos · Última sesión · En curso · Próximos pasos (desde `tasks.md`) · Bloqueos / pendientes del usuario.

## Dónde estamos
- **Fase 0 ✓ · VS-001 a VS-004 ✓ (4 de 6) · VS-005 ▸ "Borrar y empezar de nuevo": lotes 1 y 2 de 3 cerrados.** Producción: `https://contapp-tawny.vercel.app` (v0.007.000). Página de avance: `https://claude.ai/artifact/GkYgfLAmdVDan5trEmSDhE` (D-019).
- Rama `feature/VS-005-borrar-todo` en `../CONTAPP-VS-005`, subida, último commit `7ffc607`. Tocar `Borrar` ya vacía todo y deja el cursor en el campo. Preview de la rama: `https://contapp-git-feature-vs-00-9e6f86-jdrodriguez1000-8207s-projects.vercel.app` (sale con `vercel inspect`, L-089).

## Última sesión
- **2026-12-03 (24.ª):** lote 2 (P-2 a P-4, riesgo Alto (2)) completo:
  - tester A en rojo `f59c989` (21 rojos + 8 capturas; 7a verificada por el Manager; reescribió la prueba de presionado del lote 1, L-108);
  - coder `b05fff4` feat(P-2) y `6bf625b` feat(P-3): +16 líneas en `src/main.ts` (estimadas ~20); P-4 sin código;
  - Manager: `clear-button.spec.ts` 34/34; CI 47117579658 verde en `8d5333f` (628 unitarias, 449 E2E, 27 saltadas);
  - designer C sin hallazgos (`615dad1`);
  - iPhone del usuario 4 de 4 bien: teclado sigue abierto, se abre si estaba cerrado, se oscurece sin gris, VoiceOver "Borrar, botón" (`evidence/iphone-lote-2.md`).
- Lecciones L-108 a L-111. El coder ya leyó el rojo antes de editar (L-107 funcionó). Sus commits siguen sin `Co-Authored-By` (L-046).

## En curso
- T-009 (VS-005), lote 3. No hay agentes ni paneles abiertos.

## Próximos pasos (desde tasks.md)
1. **T-009 — Lote 3 (P-5 a P-9; riesgo Alto (2), por `src/main.ts` en P-6):**
   - tester A en `../CONTAPP-VS-005`: TC-108, TC-110, TC-111, TC-112 en `clear-button.spec.ts`; `didactic-screen.spec.ts:436-468` (+ `clear-button`); `published.spec.ts` (`EVIDENCE`, TC-001 y TC-101/TC-104 publicadas); capturas del lote 2 otra vez (plan §4);
   - etapa 7a y commit en rojo; coder: `feat(P-6)` marca del historial, `feat(P-7)` `flex-wrap`/`flex: none`/`nowrap`;
   - verificación, push, CI, `test:published` contra la preview y designer C (comparar capturas por hash, L-095);
   - P-9: comprobación final del usuario en el iPhone.
2. **Revisión de cierre** según el nivel de riesgo del diff (breakers, reviewer, security, designer).
3. **Pendientes del Manager:** glosario de `project-context` (términos de VS-003 a VS-005); `edge-cases` §3 y §5 con C-018; resumir el índice de `lessons.md` (~100 líneas; el tope es ~40).
4. **Para decidir con el usuario (con ficha):** sugerencia `z-index` (propuesta: descartar); `test:e2e:fresh` y `.last-run.json` (L-070); `gitleaks-action@v2` con Node 20; F-004 §5.7 (L-071).
5. **Otras tareas:** T-008 (MANT-002); T-004, T-010 y T-011 (VEGU).

## Bloqueos / pendientes del usuario
- **P-9 (lote 3):** comprobación completa en el iPhone (plan §2.5 y §3 P-9).
- **A-001 por revisar:** foto en producción con el teclado cerrado y la frase de 100 caracteres.
- Para decidir cuando convenga: (a) regla contra invisibles (L-018, DT-026); (b) letra + tono de piel suelto (DT-027); (c) lote de mantenimiento con DT-001, DT-025, DT-017, DT-019, DT-020, DT-022 y DT-011 (b); (d) slice "Ver bien en otros tamaños"; (e) dónde se comprueban a mano el teclado y arrastrar y soltar.
