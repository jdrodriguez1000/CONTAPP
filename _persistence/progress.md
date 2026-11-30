# Progreso del proyecto
**Última actualización:** 2026-11-30 · **Versión del producto:** 0.006.000

> **Reglas del archivo:** gerencial, no acumulativo: se **reemplaza** en cada cierre (historial en git). Máx. **50 líneas**. Estructura fija: Última actualización · Dónde estamos · Última sesión · En curso · Próximos pasos (desde `tasks.md`) · Bloqueos / pendientes del usuario.

## Dónde estamos
- **Fase 0 ✓ · VS-001 ✓ · MANT-001 ✓ · VS-002 ✓ · VS-003 ✓ · VS-004 ▸ (3 de 6 slices terminadas).** Producción: `https://contapp-tawny.vercel.app` (v0.006.000). Página de avance: `https://claude.ai/artifact/GkYgfLAmdVDan5trEmSDhE` (D-019).
- **VS-004 "Aviso amable" (T-007):** definición, diseño y plan **aprobados**; falta construir (3 lotes). Rama aún sin crear.

## Última sesión
- **2026-11-30 (16.ª): VS-004 definida, diseñada y planeada** (etapas 1 a 5 del playbook, todo en `main`).
- Architect: F-006, CA-35 a CA-48, TC-085 a TC-099, esbozo de 9 pasos. El usuario aceptó las 6 recomendaciones (D-033): toda letra/acento de otro idioma avisa y borra todo (también en el 101, en dos piezas y casos raros); lo que no es letra sigue en silencio; el aviso se queda sus 5 s (A-002) aunque el niño escriba; teclado abierto. Commit `d5252c0`.
- Designer: texto "¡Uy! Esa letra es de otro idioma. Escribe tu palabra otra vez 😊", debajo del campo (opción A), sin botón ni animación, VoiceOver lee el emoji (D-034). Commit `1807c24`.
- Planner: 3 lotes, ~85 líneas de app, sin dependencias; `hasForeignLetter`, `applyInput` con `notice: true`, `role="status"` siempre presente, `page.clock` (D-035). Aprobado con la prueba del cambio de modo en P-6. DT-011 (a) entra en P-1, (b) a mantenimiento.
- L-083: la espera del reporte del designer no vio "# Diseño" (ñ y `.` de grep); el usuario pidió "revisa".

## En curso
- Nada. Sin agentes ni panes abiertos.

## Próximos pasos (desde tasks.md)
1. **Crear la carpeta y la rama** (playbook §8): `git worktree add ../CONTAPP-VS-004 -b feature/VS-004-aviso-amable main`; `npm ci` y `npx playwright install webkit`.
2. **Lote 1 (P-1 a P-3, riesgo Alto):** tester trabajo A (pruebas del lote 1 en rojo; ~20 pruebas viejas cambian, ver plan §4) → commit del Manager → coder. Al cerrar: 3 fotos del usuario en el iPhone (plan §2.5). Títulos de sección de los reportes en ASCII y espera con `grep -F` (L-083).
3. Pendientes del Manager: glosario de `project-context` (`notice`, `foreignLetter`/`hasForeignLetter`, más `classifyCharacters`, `paintPieces`, `findPending`, `char--<grupo>`, `colored-text`, `pending`, `readLines`); `edge-cases` §3 y §5 con la regla de VS-004 (C-011/C-016, lo que sigue en silencio) y L-074; **resumir el índice de `lessons.md`** (pasa de 40 líneas); tope por sonda en el paquete del breaker (L-077) y diagnóstico primero en el del coder (L-082). Al cerrar VS-004: reemplazar C-016 y ajustar C-011.
4. **Propuestas para decidir con el usuario (con ficha, D-030):** checklist del tester por L-068; script `test:e2e:fresh` y `.last-run.json` en `.gitignore` (L-070); `gitleaks-action@v2` con Node 20; F-004 §5.7 "puede pasar de 5 líneas" (L-071); lección "buscar también el selector copiado de una ayuda compartida" si se repite (hallazgo del planner).
5. **T-004 — VEGU:** en una sesión en la carpeta de VEGU (L-061 a L-083 y la skill `change-triage`).

## Bloqueos / pendientes del usuario
- **A-001 por revisar:** una foto en **producción** con el teclado cerrado y la frase de 100 `El niño Mateo tiene 7 años y lee cuentos largos con su abuela. ¡Hoy contó 25 ovejas antes de dormir!`.
- **A-002 (5 s) por confirmar** en el iPhone al hacer TC-099 (P-9).
- Para decidir cuando convenga: (a) regla automática contra caracteres invisibles (L-018); (c) slices para la deuda DT-001 a DT-024 (propuesta: un lote de mantenimiento con DT-017, DT-019, DT-020, DT-022 y DT-011 (b)); (d) slice "Ver bien en otros tamaños"; (e) dónde se comprueban a mano la composición del teclado y arrastrar y soltar.
