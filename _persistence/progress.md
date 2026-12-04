# Progreso del proyecto
**Última actualización:** 2026-12-04 · **Versión del producto:** 0.009.000

> **Reglas del archivo:** gerencial, no acumulativo: se **reemplaza** en cada cierre (historial en git). Máx. **50 líneas**. Estructura fija: Última actualización · Dónde estamos · Última sesión · En curso · Próximos pasos (desde `tasks.md`) · Bloqueos / pendientes del usuario.

## Dónde estamos
- **Fase 0 ✓ · VS-001 a VS-006 ✓ (6 de 6): el roadmap está completo.** Producción: `https://contapp-tawny.vercel.app` (v0.009.000, etiqueta `v0.009.000`, merge `ef48994`, PR #7). Se agrega a la pantalla de inicio del iPhone y funciona sin internet. Página de avance: `https://claude.ai/artifact/GkYgfLAmdVDan5trEmSDhE` (D-019).
- Sin ramas ni carpetas de slice abiertas; sin paneles de agentes ni procesos E2E vivos.

## Última sesión
- **2026-12-04 (31.ª):** VS-006 terminada y en producción (D-061):
  - lote 4 (P-9): tester A; rojo del Manager contra la preview del lote 1 (22/1, "no active service worker") y verde (23/23); commit `b7d79af`, CI en verde;
  - revisión de cierre, nivel Alto, una ronda: breakers con los mismos 4 hallazgos → DT-029, DT-030, DT-031 y un borde (red siempre lenta); reviewer 0 bloqueantes (mutación `offlineCopy.ts` 52/52) y security 0 Crítica/Alta/Media → DT-032 y notas en DT-004, DT-019, DT-020, DT-022 y DT-031;
  - P-10 en el iPhone (iOS 26): 14 sí, 12 no se pudo, 15 no aplica; versión nueva con "Contapp 2" temporal (`84e363a` → `36e3890`);
  - aceptada en `929fee9`; `test:published` 23/23 en producción; F-008 §5.4 corregida (frase de 50 en 3 líneas a 320); métricas y retrospectiva sin cambios a los agentes.
- L-136 a L-144 (L-136 repite L-134).

## En curso
- Nada. El roadmap D-002 (VS-001 a VS-006) está terminado.

## Próximos pasos (desde tasks.md)
1. **Decidir con el usuario qué sigue** (no hay slice definida): (a) lote de mantenimiento: DT-029, DT-030, DT-032 (antes de publicar otra versión), deudas de pruebas DT-017/019/020/022 y DT-001, DT-025; (b) slice "Ver bien en otros tamaños"; (c) pasar a `1.000.000` cuando la app se use con los niños (regla del CHANGELOG); (d) bordes que esperan de VS-002 a VS-006.
2. **Pendientes del Manager:** análisis por punto de la autorrevisión con 3 slices (VS-004 a VS-006; pregunta 2 de la retrospectiva); glosario de `project-context` (VS-003 a VS-006: copia de la app, ayudante, `APP_NAME`); `edge-cases` §3 y §5 con C-018; resumir los índices de `lessons.md` y `decisions.md`.
3. **Para decidir con el usuario (con ficha):** `z-index` (propuesta: descartar); `test:e2e:fresh` y `.last-run.json` en `.gitignore` (L-070); `gitleaks-action@v2` con Node 20; F-004 §5.7 (L-071); `npx knip` en la guarda del coder (L-132).
4. **Otras tareas:** T-008 (MANT-002); T-004 (incluye L-112 a L-144), T-010 y T-011 (VEGU).

## Bloqueos / pendientes del usuario
- Fotos y grabaciones de P-10: siguen en el iPhone; copiarlas a `_project/slices/VS-006/evidence/iphone/` si el usuario las pasa.
- **A-001 por revisar:** foto en producción con el teclado cerrado y la frase de 100 caracteres.
- Para decidir cuando convenga: (a) regla contra invisibles (L-018, DT-026); (b) letra + tono de piel suelto (DT-027); (c) dónde se comprueban a mano el teclado y arrastrar y soltar; (d) bordes de VS-005 §6 y VS-006 §6.
