# Progreso del proyecto
**Última actualización:** 2026-12-03 · **Versión del producto:** 0.008.000

> **Reglas del archivo:** gerencial, no acumulativo: se **reemplaza** en cada cierre (historial en git). Máx. **50 líneas**. Estructura fija: Última actualización · Dónde estamos · Última sesión · En curso · Próximos pasos (desde `tasks.md`) · Bloqueos / pendientes del usuario.

## Dónde estamos
- **Fase 0 ✓ · VS-001 a VS-005 ✓ (5 de 6) · VS-006 "Instalar y usar sin internet" en curso: definida, diseñada y planeada (todo aprobado); sigue la construcción, lote 1 de 4.** Producción: `https://contapp-tawny.vercel.app` (v0.008.000). Página de avance: `https://claude.ai/artifact/GkYgfLAmdVDan5trEmSDhE` (D-019).
- No hay paneles abiertos. La rama y la carpeta de la slice **todavía no existen** (el usuario cerró la sesión antes).

## Última sesión
- **2026-12-03 (27.ª):** etapas 2 a 5 de VS-006:
  - designer (trabajo B) relanzado; 16 puntos verificados; 32 capturas WebKit en `VS-006/evidence/maquetas/`; el usuario eligió el ícono **C «a b 1»** y aprobó las fichas P-D2 (a) y TC-117 = 486 (D-056; commits 6f506d1 y 75ea26f, con el ajuste del architect);
  - planner: plan de 10 pasos en 4 lotes, ~145 líneas, sin dependencias (`plan.md`); 16 puntos verificados en disco; prueba de humo del Manager: WebKit de Playwright corre el ayudante en Windows (`evidence/humo-service-worker.md`); plan aprobado con Q-1 a Q-4 (D-057, commit 2814ab7); zona del coder con `public` y `vite.config.ts` (0dbf733).
- D-056, D-057; L-121 a L-123.

## En curso
- T-012 (VS-006): etapa 6, crear rama y carpeta. Nada a medio escribir.

## Próximos pasos (desde tasks.md)
1. **Crear la carpeta de la slice:** `git worktree add ../CONTAPP-VS-006 -b feature/VS-006-instalar-sin-internet main`, luego `npm ci` y `npx playwright install webkit` en ella.
2. **Lote 1 (P-1 a P-3):** tester A (`APP_NAME`, `home-screen.spec.ts` TC-115 a TC-120 y capturas) → verificar sus 15 puntos y commit en rojo → coder. El PNG del ícono lo genera el Manager si la guarda del coder no lo deja (plan §2.3, §2.4). Riesgo esperado Normal.
3. **Al cerrar el lote 1:** comprobación temprana en el iPhone del usuario (plan §2.6, 10 min). Título tapado → bloquea el lote 2; destello → ficha.
4. **Antes del lote 2:** `src/offlineCopy.ts` a `mutate` de `stryker.config.json` (en la rama, Q-2) y comprobar en la CI Linux que el ayudante corre (Q-1); si falla, decidir con el usuario.
5. **Pendientes del Manager:** glosario de `project-context` (VS-003 a VS-006: `ClearButton`, `TitleRow`, `clearAll`, `notice`, `appIcon`/`AppIcon`, `offlineCopy`, `serviceWorker`, `statusBar`, `launchScreen`); `edge-cases` §3 y §5 con C-018; resumir los índices de `lessons.md` y `decisions.md`.
6. **Para decidir con el usuario (con ficha):** `z-index` (propuesta: descartar); `test:e2e:fresh` y `.last-run.json` en `.gitignore` (L-070); `gitleaks-action@v2` con Node 20; F-004 §5.7 (L-071).
7. **Otras tareas:** T-008 (MANT-002); T-004 (incluye L-112 a L-123), T-010 y T-011 (VEGU).

## Bloqueos / pendientes del usuario
- Al cerrar el lote 1: 10 min en el iPhone (borrar el ícono viejo, agregar el nuevo, fotos en claro y oscuro, grabación al abrir en oscuro, teclado).
- **A-001 por revisar:** foto en producción con el teclado cerrado y la frase de 100 caracteres.
- Intermitente sin explicar en los ataques del breaker-user (VS-005): si vuelve, proponer el debugger.
- Para decidir cuando convenga: (a) regla contra invisibles (L-018, DT-026); (b) letra + tono de piel suelto (DT-027); (c) lote de mantenimiento con DT-001, DT-025, DT-017, DT-019, DT-020, DT-022 y DT-011 (b); (d) slice "Ver bien en otros tamaños" (ahora también las 4 fichas a 320 con teclado); (e) dónde se comprueban a mano el teclado y arrastrar y soltar; (f) bordes de VS-005 §6.
