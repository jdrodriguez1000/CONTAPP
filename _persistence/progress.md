# Progreso del proyecto
**Última actualización:** 2026-11-29 · **Versión del producto:** 0.005.000

> **Reglas del archivo:** gerencial, no acumulativo: se **reemplaza** en cada cierre (historial en git). Máx. **50 líneas**. Estructura fija: Última actualización · Dónde estamos · Última sesión · En curso · Próximos pasos (desde `tasks.md`) · Bloqueos / pendientes del usuario.

## Dónde estamos
- **Fase 0 ✓ · VS-001 ✓ · MANT-001 ✓ · VS-002 ✓ · VS-003 ▸ en construcción (slice 3 de 6), lote 1 de 4 hecho en local.** Producción: `https://contapp-tawny.vercel.app` (v0.005.000).
- **Rama:** `feature/VS-003-letras-en-su-grupo` en `../CONTAPP-VS-003`, último commit `339b710`, **sin subir** (no hay preview ni CI de la rama todavía). Página de avance: `_project/status.html`, publicada en `https://claude.ai/artifact/GkYgfLAmdVDan5trEmSDhE` (D-019).

## Última sesión
- **2026-11-29 (12.ª): VS-003 definida, diseñada, planeada y lote 1 construido.**
- **Etapas 1 a 5 aprobadas por el usuario:** esbozo de 8 pasos y regla de coherencia (C-017); F-004 y su diseño (D-027: color en el propio campo, emojis con sus colores, solo color, cursor en `--color-text`); plan de 4 lotes (D-028: "capa de colores" encima del `<textarea>`, sin dependencias). El usuario validó la sección 0 de la maqueta (`_project/design/F-004/mockup.html`).
- **Lote 1 (P-1 DT-010, P-2 grupo de cada carácter):** tester `a979a04` (rojo), coder `0a23e2d` → `76d018d` (46 líneas de `src/`). El Manager verificó en local: `npm run check` y 416/416 unitarias. El coder dice E2E 180/180 (no verificado por el Manager).
- Observación para la revisión de cierre: `countCharacters` normaliza el texto entero a NFC antes de `classifyCharacters`, que vuelve a normalizar por carácter; los colores parten del texto sin normalizar. TC-066 (79 pruebas) lo cubre; revisar en 9b.
- Lecciones L-061 a L-064.

## En curso
- Ningún agente ni pane abierto. El lote 1 está sin push.

## Próximos pasos (desde tasks.md)
1. **Cerrar el lote 1:** `git push -u origin feature/VS-003-letras-en-su-grupo` desde `../CONTAPP-VS-003`, CI en verde (E2E completa) y `npx stryker run` para el criterio (c) de P-1 (DT-010; los mutantes de `src/counting.ts:8-9`).
2. **Lote 2 (P-3, letras pintadas):** tester trabajo A (con capturas) → coder → CI → designer trabajo C → **3 fotos del usuario en el iPhone** (plan §2.5). El lote 3 no arranca sin ellas.
3. En el trabajo A del lote 3: sumar las unitarias de `findPending` y `paintPieces` con `pending`.
4. Pendientes del Manager: glosario de `project-context` (`classifyCharacters`, `ClassifiedCharacter`, `paintPieces`, `char--<grupo>`, `colored-text`, `pending`); `edge-cases` §5 con la columna "color coincide con el grupo"; resumir el índice de `lessons.md` (~65 líneas, máx. ~40).
5. **T-004 — VEGU:** en una sesión en la carpeta de VEGU (suma L-061 a L-064).

## Bloqueos / pendientes del usuario
- **A-001 por revisar:** una foto en **producción** con el teclado cerrado y la frase de 100 `El niño Mateo tiene 7 años y lee cuentos largos con su abuela. ¡Hoy contó 25 ovejas antes de dormir!`.
- **Al cerrar el lote 2:** 3 fotos en el iPhone (`¡Hola, 2026! 😀` de cerca, cursor en medio de una frase, una palabra seleccionada).
- Para decidir cuando convenga: (a) regla automática contra caracteres invisibles (L-018); (b) si el ícono de inicio (VS-006) se adelanta; (c) slices para DT-001 a DT-020; (d) slice "Ver bien en otros tamaños"; (e) dónde se comprueban a mano la composición del teclado y arrastrar y soltar.
