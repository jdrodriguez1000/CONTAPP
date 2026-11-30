# Progreso del proyecto
**Última actualización:** 2026-11-30 · **Versión del producto:** 0.005.000

> **Reglas del archivo:** gerencial, no acumulativo: se **reemplaza** en cada cierre (historial en git). Máx. **50 líneas**. Estructura fija: Última actualización · Dónde estamos · Última sesión · En curso · Próximos pasos (desde `tasks.md`) · Bloqueos / pendientes del usuario.

## Dónde estamos
- **Fase 0 ✓ · VS-001 ✓ · MANT-001 ✓ · VS-002 ✓ · VS-003 ▸ en construcción (slice 3 de 6), lotes 1 a 3 de 4 hechos y en verde.** Producción: `https://contapp-tawny.vercel.app` (v0.005.000).
- **Rama:** `feature/VS-003-letras-en-su-grupo` en `../CONTAPP-VS-003`, subida, último commit `f096452`. Preview: `https://contapp-git-feature-vs-00-07c853-jdrodriguez1000-8207s-projects.vercel.app`. Página de avance: `https://claude.ai/artifact/GkYgfLAmdVDan5trEmSDhE` (D-019).

## Última sesión
- **2026-11-30 (13.ª): lotes 1, 2 y 3 de VS-003 cerrados.**
- **Lote 1:** CI 46427228459 en verde (416 unitarias, 180 E2E). Stryker: los mutantes de `src/counting.ts:8-9` (DT-010) ya no sobreviven; queda uno equivalente en la línea 12 (`Intl.Segmenter` sin opciones) y 4 preexistentes en `inputFilter.ts`.
- **Lote 2 (P-3, capa de colores):** tester `54ed373` → coder `de855b0` (70 líneas de `src/`). CI 46437659454: 416 y 232. Designer: 0 bloqueantes. **Fotos del usuario en el iPhone (4, con modo oscuro) bien:** sin ajuste solo del iPhone.
- **Lote 3 (P-4 composición, P-5 desplazamiento):** tester `aea7a7d` → coder `4313f67`, `3705401`, `57bb923` (61 líneas). CI roja fija en TC-084 (11 px contra 10 en Linux): error de la prueba, corregido por el tester (`b30c380`); CI 46448587807 en verde (461 y 295). Designer: 0 bloqueantes.
- Decisión D-029 (kerning, TC-070 al lote 3, lote 3 antes de las fotos, `findPending` con solo borrado). Lecciones L-065 a L-072.

## En curso
- Ningún agente ni pane abierto. Nada sin commit en la rama.

## Próximos pasos (desde tasks.md)
1. **Lote 4 (P-6, P-7, P-8):** tester trabajo A (TC-078, estado 8, `published.spec.ts`) → coder solo si TC-078 falla → CI → designer C → `test:published` del Manager contra la preview → **P-8 con el usuario en el iPhone**.
2. Lista de P-8 (sumar a la del plan): "pingüino" al final de un texto largo (que la g y la p se vean completas); mantener la "u" para la "ü" y ver que Vocales no sube hasta soltar; borrar mientras se compone (D-029).
3. **Revisión de cierre (riesgo Alto):** breakers, reviewer (con mutación) y security; luego verificación del Manager, aceptación y producción. Al fusionar, marcar DT-010 como atendida en `_project/tech-debt.md` (en `main`).
4. Pendientes del Manager: glosario de `project-context` (`classifyCharacters`, `paintPieces`, `findPending`, `char--<grupo>`, `colored-text`, `pending`); `edge-cases` §5 con "color coincide con el grupo"; resumir el índice de `lessons.md` (ya pasa de 40 líneas); antes de lanzar un agente con E2E, revisar el puerto 4173 (L-067).
5. **Propuestas para decidir con el usuario:** punto del checklist del tester por L-068 (repite L-044); script `test:e2e:fresh` y `.last-run.json` en `.gitignore` (L-070); `DT-propuesta`: `gitleaks/gitleaks-action@v2` usa Node 20, que GitHub retira; ajustar F-004 §5.7 a "puede pasar de 5 líneas" (L-071).
6. **T-004 — VEGU:** en una sesión en la carpeta de VEGU (suma L-061 a L-072).

## Bloqueos / pendientes del usuario
- **A-001 por revisar:** una foto en **producción** con el teclado cerrado y la frase de 100 `El niño Mateo tiene 7 años y lee cuentos largos con su abuela. ¡Hoy contó 25 ovejas antes de dormir!`.
- **P-8 (lote 4):** la comprobación en el iPhone con la lista del plan §3 P-8.
- Para decidir cuando convenga: (a) regla automática contra caracteres invisibles (L-018); (b) si el ícono de inicio (VS-006) se adelanta; (c) slices para DT-001 a DT-020; (d) slice "Ver bien en otros tamaños"; (e) dónde se comprueban a mano la composición del teclado y arrastrar y soltar.
