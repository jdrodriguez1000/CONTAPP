# Progreso del proyecto
**Última actualización:** 2026-12-02 · **Versión del producto:** 0.007.000

> **Reglas del archivo:** gerencial, no acumulativo: se **reemplaza** en cada cierre (historial en git). Máx. **50 líneas**. Estructura fija: Última actualización · Dónde estamos · Última sesión · En curso · Próximos pasos (desde `tasks.md`) · Bloqueos / pendientes del usuario.

## Dónde estamos
- **Fase 0 ✓ · VS-001 a VS-004 ✓ (4 de 6) · VS-005 ▸ "Borrar y empezar de nuevo": lote 1 de 3 cerrado.** Producción: `https://contapp-tawny.vercel.app` (v0.007.000). Página de avance: `https://claude.ai/artifact/GkYgfLAmdVDan5trEmSDhE` (D-019).
- Rama `feature/VS-005-borrar-todo` en `../CONTAPP-VS-005`, subida a GitHub, último commit `ac4cba4`. El botón `Borrar` ya se ve, pero todavía no borra.

## Última sesión
- **2026-12-02 (23.ª):**
  - Etapa 6: worktree creado, dependencias y WebKit instalados; línea base en verde (628 unitarias, 415 E2E, 27 saltadas).
  - Lote 1 (P-1, Normal):
    - tester A en rojo `4ebfc3e`, con 273 rojos, 154 verdes y 26 capturas en rojo, todo verificado por el Manager;
    - coder `63c9128` (+59 líneas, estimadas ~60);
    - Manager: 427 en verde y 100/100 capturas; CI verde en `a735c75`;
    - designer C sin hallazgos (`ac4cba4`).
  - Consulta del usuario sobre sandbox y guardas del Manager: D-052 (solo en VEGU), T-010 y T-011.
  - Lecciones L-103 a L-107. L-046 volvió a ocurrir (el commit del coder salió sin `Co-Authored-By`); sigue en T-004.

## En curso
- T-009 (VS-005), lote 2. No hay agentes ni paneles abiertos.

## Próximos pasos (desde tasks.md)
1. **T-009 — Lote 2 (P-2, P-3, P-4; riesgo Alto (2), por `src/main.ts`):**
   - tester A en `../CONTAPP-VS-005`: `tapClearButton`, `expectEmptied`, TC-101 a TC-107, TC-109, TC-113, el estado 6 y las capturas 4b y 6 (plan §4 y §5.3);
   - etapa 7a y commit en rojo;
   - coder: `feat(P-2)` `clearAll` + `click`, y `feat(P-3)` `focus()` + `mousedown`;
   - verificación, push, CI y designer C del lote 2.
2. **Al cerrar el lote 2:** prueba del usuario en el iPhone (plan §2.5).
3. **Lote 3** (P-5 a P-9); después, la revisión de cierre según el nivel de riesgo.
4. **Pendientes del Manager:**
   - glosario de `project-context`: `notice`, `showNotice`, `hideNotice`, `hasForeignLetter`, `isForeignLetter`, `splitCharacter`, `removeInvisibles`, los de VS-003, `clearButton`/`ClearButton`, `clearAll` y `TitleRow`/`title-row`;
   - `edge-cases` §3 y §5 con C-018;
   - resumir el índice de `lessons.md` (~95 líneas; el tope es ~40).
5. **Para decidir con el usuario (con ficha):** la sugerencia `z-index` (propuesta: descartar); `test:e2e:fresh` y `.last-run.json` (L-070); `gitleaks-action@v2` con Node 20; F-004 §5.7 (L-071).
6. **Otras tareas:**
   - T-008 (MANT-002);
   - T-004 (VEGU, suma L-100 a L-107, D-048 y D-052);
   - T-010 y T-011 (VEGU).

## Bloqueos / pendientes del usuario
- **Al cerrar el lote 2:** comprobación en el iPhone, unos 5 min. Revisar:
  - ¿el teclado sigue abierto?;
  - ¿se abre si estaba cerrado?;
  - ¿el botón se oscurece al tocarlo y sin el gris de Safari?;
  - ¿VoiceOver dice "Borrar, botón"?
- **A-001 por revisar:** foto en producción con el teclado cerrado y la frase de 100 caracteres.
- Para decidir cuando convenga:
  - (a) regla contra invisibles (L-018, DT-026);
  - (b) letra + tono de piel suelto (DT-027);
  - (c) lote de mantenimiento con DT-001, DT-025, DT-017, DT-019, DT-020, DT-022 y DT-011 (b);
  - (d) slice "Ver bien en otros tamaños";
  - (e) dónde se comprueban a mano el teclado y arrastrar y soltar.
