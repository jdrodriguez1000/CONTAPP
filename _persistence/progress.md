# Progreso del proyecto
**Última actualización:** 2026-12-04 · **Versión del producto:** 0.008.000

> **Reglas del archivo:** gerencial, no acumulativo: se **reemplaza** en cada cierre (historial en git). Máx. **50 líneas**. Estructura fija: Última actualización · Dónde estamos · Última sesión · En curso · Próximos pasos (desde `tasks.md`) · Bloqueos / pendientes del usuario.

## Dónde estamos
- **Fase 0 ✓ · VS-001 a VS-005 ✓ (5 de 6) · VS-006 "Instalar y usar sin internet" en construcción: lote 1 de 4 terminado ✓ (CI en verde, designer sin bloqueantes, comprobado en el iPhone del usuario); sigue el lote 2 (P-4 a P-6, riesgo Alto).** Producción: `https://contapp-tawny.vercel.app` (v0.008.000). Página de avance: `https://claude.ai/artifact/GkYgfLAmdVDan5trEmSDhE` (D-019).
- Rama `feature/VS-006-instalar-sin-internet` en `../CONTAPP-VS-006` (con `npm ci` y WebKit), subida en `fb9e8cf`. Preview estable: `https://contapp-git-feature-vs-00-9c11c6-jdrodriguez1000-8207s-projects.vercel.app`. No hay paneles abiertos.

## Última sesión
- **2026-12-04 (28.ª):** lote 1 de VS-006 completo:
  - rama y carpeta creadas; tester A: `home-screen.spec.ts` (24 pruebas, TC-115 a TC-120), `APP_NAME` y 32 capturas F-008; 15 puntos verificados (12 rojos por la razón correcta, 12 de control); commit en rojo `c5e4284`;
  - coder: `feat(P-1)` `9050662` (manifiesto, `<link>`, `appIcon.svg`, PNG 180 que generó él) y `feat(P-2)` `16bbdcf` (`display`, `start_url`, `scope`, `<meta>`); P-3 sin código; 23 líneas (estimado ~25). El Manager detuvo una corrida colgada del coder (L-128);
  - CI `47356781018` en verde sobre `2bb32d2`: 628 unitarias, 493 E2E + 27 `fixme`; `test:published` 19/19 contra la preview;
  - designer C sin bloqueantes (`beef63f`); 1 mejora futura de su texto (F-008 §5.4: a 320 la frase de 50 ocupa 3 líneas) → se corrige al cerrar VS-006;
  - el usuario comprobó en su iPhone: ícono correcto, sin barra de Safari, funciona igual, nada tapado (`evidence/comprobacion-iphone-lote1.md`, `fb9e8cf`);
  - `src/offlineCopy.ts` en `mutate` de Stryker (`57a30c4`, Q-2).
- L-124 a L-130.

## En curso
- T-012 (VS-006): lote 2 listo para empezar. Nada a medio escribir.

## Próximos pasos (desde tasks.md)
1. **Preguntar al usuario** lo que quedó sin respuesta de la comprobación del lote 1: ¿destello blanco al abrir en oscuro? (R-3: si lo hubo, ficha y decisión antes de cerrar la slice) y ¿aparece la barra ⌃ ⌄ Listo? (solo se anota).
2. **Lote 2 (P-4 a P-6), tester A:** `app-server.ts`, `waitForOfflineCopy`, `expectNothingStored` nueva, TC-025, `offline-copy.test.ts`, `offline.spec.ts` (TC-122 a TC-126) y capturas F-009 (plan §4, fila 2). El paquete **cita** el plan (L-129). Si su sesión pesa, entrega primero `app-server.ts` + TC-122/TC-123 (plan §4). Luego verificar los 15 puntos, commit en rojo y coder.
3. **Con la primera subida del lote 2:** comprobar en la CI Linux que el ayudante corre (Q-1, `evidence/humo-service-worker.md`); si falla, decidir con el usuario.
4. **Al cerrar el lote 2:** riesgo Alto (1) y (7) → al final de la slice van breakers, reviewer (mutación con `offlineCopy.ts`) y security. Tras cada reporte de un agente con E2E, revisar procesos colgados (L-128).
5. **Pendientes del Manager:** glosario de `project-context` (VS-003 a VS-006); `edge-cases` §3 y §5 con C-018; resumir los índices de `lessons.md` y `decisions.md`.
6. **Para decidir con el usuario (con ficha):** `z-index` (propuesta: descartar); `test:e2e:fresh` y `.last-run.json` en `.gitignore` (L-070); `gitleaks-action@v2` con Node 20; F-004 §5.7 (L-071).
7. **Otras tareas:** T-008 (MANT-002); T-004 (incluye L-112 a L-130), T-010 y T-011 (VEGU).

## Bloqueos / pendientes del usuario
- Respuesta sobre el destello en oscuro y la barra ⌃ ⌄ Listo (lote 1, puntos 4 y 5).
- Lote 4, P-10: la lista completa en el iPhone (30 min, con fotos y grabaciones).
- **A-001 por revisar:** foto en producción con el teclado cerrado y la frase de 100 caracteres.
- Para decidir cuando convenga: (a) regla contra invisibles (L-018, DT-026); (b) letra + tono de piel suelto (DT-027); (c) lote de mantenimiento con DT-001, DT-025, DT-017, DT-019, DT-020, DT-022 y DT-011 (b); (d) slice "Ver bien en otros tamaños" (también las 4 fichas a 320 con teclado); (e) dónde se comprueban a mano el teclado y arrastrar y soltar; (f) bordes de VS-005 §6.
