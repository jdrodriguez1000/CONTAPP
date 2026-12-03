# Progreso del proyecto
**Última actualización:** 2026-12-03 · **Versión del producto:** 0.008.000

> **Reglas del archivo:** gerencial, no acumulativo: se **reemplaza** en cada cierre (historial en git). Máx. **50 líneas**. Estructura fija: Última actualización · Dónde estamos · Última sesión · En curso · Próximos pasos (desde `tasks.md`) · Bloqueos / pendientes del usuario.

## Dónde estamos
- **Fase 0 ✓ · VS-001 a VS-005 ✓ (5 de 6) · sigue VS-006 "Instalar y usar sin internet".** Producción: `https://contapp-tawny.vercel.app` (v0.008.000, botón `Borrar`). Página de avance: `https://claude.ai/artifact/GkYgfLAmdVDan5trEmSDhE` (D-019).
- VS-005 fusionada (PR #6, `2b13652`, aceptada en `f6b08c2`); rama y carpeta `../CONTAPP-VS-005` eliminadas. No hay paneles abiertos.

## Última sesión
- **2026-12-03 (25.ª):** lote 3 y cierre de VS-005, en una sola ronda:
  - tester A en rojo `9dec9bf` (4 rojos, 93 controles con daños; 7a verificada); `test:published` en rojo contra la preview del lote 1;
  - coder `bd28354` feat(P-6) y `d9a1f93` feat(P-7), +4 líneas; capturas iguales por hash a las del lote 2; CI 47128665535 verde (628 unitarias, 469 E2E);
  - designer C sin hallazgos; propuesta de captura en dos líneas descartada por el usuario;
  - `test:published` 19/19 en la preview; P-9 en el iPhone 8 de 8 de palabra, sin fotos (sin zoom ni lupa);
  - revisión de cierre Alta: breakers 0 hallazgos (S-2 borde que espera, S-1 y S-3 descartadas); reviewer 0 bloqueantes (H1 → DT-022), mutación igual a VS-004; security sin hallazgos;
  - aceptación en `f6b08c2`, CI 47135562278 verde, fusión, producción 19/19, etiqueta `v0.008.000`. Métricas y retrospectiva (sin cambios a los agentes) en `VS-005/reports/clasificacion-9c.md`.
- D-053; lecciones L-112 a L-119; T-009 retirada, T-012 nueva.

## En curso
- Nada. VS-005 cerrada.

## Próximos pasos (desde tasks.md)
1. **T-012 — VS-006 "Instalar y usar sin internet" (F-008, F-009):** el architect la define con el usuario (alcance y preguntas abiertas). Tener en cuenta D-031 (ícono y "Abrir como app web" de iOS 26) y D-008.
2. **Pendientes del Manager:** glosario de `project-context` (términos de VS-003 a VS-005: `ClearButton`, `TitleRow`, `clearAll`, `notice`); `edge-cases` §3 y §5 con C-018; resumir el índice de `lessons.md` (~110 líneas; el tope es ~40).
3. **Para decidir con el usuario (con ficha):** sugerencia `z-index` (propuesta: descartar); `test:e2e:fresh` y `.last-run.json` en `.gitignore` (L-070, repetido por tercera slice); `gitleaks-action@v2` con Node 20; F-004 §5.7 (L-071).
4. **Otras tareas:** T-008 (MANT-002); T-004 (incluye L-112 a L-119), T-010 y T-011 (VEGU).

## Bloqueos / pendientes del usuario
- **A-001 por revisar:** foto en producción con el teclado cerrado y la frase de 100 caracteres.
- Intermitente sin explicar en los ataques del breaker-user (2 fallas en 1 corrida, luego 104 en verde): si vuelve, proponer el debugger.
- Para decidir cuando convenga: (a) regla contra invisibles (L-018, DT-026); (b) letra + tono de piel suelto (DT-027); (c) lote de mantenimiento con DT-001, DT-025, DT-017, DT-019, DT-020, DT-022 y DT-011 (b); (d) slice "Ver bien en otros tamaños"; (e) dónde se comprueban a mano el teclado y arrastrar y soltar; (f) bordes de VS-005 §6 (dictado y teclado que compone, dos dedos, teclado físico).
