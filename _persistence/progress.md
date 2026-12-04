# Progreso del proyecto
**Última actualización:** 2026-12-04 · **Versión del producto:** 0.008.000

> **Reglas del archivo:** gerencial, no acumulativo: se **reemplaza** en cada cierre (historial en git). Máx. **50 líneas**. Estructura fija: Última actualización · Dónde estamos · Última sesión · En curso · Próximos pasos (desde `tasks.md`) · Bloqueos / pendientes del usuario.

## Dónde estamos
- **Fase 0 ✓ · VS-001 a VS-005 ✓ (5 de 6) · VS-006 "Instalar y usar sin internet" en construcción: lotes 1 y 2 de 4 terminados ✓ (CI `47370141535` en verde, designer sin bloqueantes); sigue el lote 3 (P-7 y P-8, riesgo Alto (1) y (5)).** Producción: `https://contapp-tawny.vercel.app` (v0.008.000). Página de avance: `https://claude.ai/artifact/GkYgfLAmdVDan5trEmSDhE` (D-019).
- Rama `feature/VS-006-instalar-sin-internet` en `../CONTAPP-VS-006`, subida en `349282f`. Preview estable: `https://contapp-git-feature-vs-00-9c11c6-jdrodriguez1000-8207s-projects.vercel.app`. No hay paneles abiertos ni procesos E2E vivos.

## Última sesión
- **2026-12-04 (29.ª):** lote 2 de VS-006 completo:
  - usuario: **sí hay destello blanco** al abrir en oscuro → ficha D-030 → **borde que espera** (D-058, `VS-006.md` §6, `3f07857`); **sí aparece** la barra ⌃ ⌄ Listo (solo se anota);
  - tester A: 39 unitarias, `offline.spec.ts` (9, TC-126 control), `app-server.ts`, `waitForOfflineCopy`, `expectNothingStored` D-055, TC-025, 12 capturas F-009; verificado por el Manager (rojos por "no active service worker" y módulo inexistente); 2 ajustes del plan P-5/P-6 aprobados (`solid`, `Safari`; D-059, `0b76757`); commit en rojo `199db84`;
  - coder: `feat(P-4)` `8939a0f`, `feat(P-5)` `cb5094c`, P-6 sin código; `src/` +108 (estimado ~80, +35 %), total +122; `knip` corrido por el Manager: sin `serviceWorker.ts` sin uso;
  - CI `47370141535` sobre `16ac1dc` en verde: 667 unitarias, 502 E2E + 27 `fixme`; **Q-1 cerrada:** el ayudante corre en WebKit sobre Linux (`b7baacf`);
  - designer C sin bloqueantes (`349282f`); 1 mejora futura: las capturas `f009-estado-1-*` salen con el campo enfocado por la prueba (falta `blur()`), va al tester A del lote 3 (D-059).
- L-131 a L-133.

## En curso
- T-012 (VS-006): lote 3 listo para empezar. Nada a medio escribir.

## Próximos pasos (desde tasks.md)
1. **Lote 3 (P-7, P-8), tester A** (plan §4 fila 3): `offline-copy.test.ts` (+ tiempo, + borrado), `offline.spec.ts` (+ TC-127, TC-128); capturas del lote 2 otra vez (iguales por hash, L-095). El paquete **cita** el plan (L-129) y además incluye:
   - (a) `await app.field.blur()` en el `reach` del estado 1 de `OFFLINE_STATES` (`captures.spec.ts`, mejora del designer, D-059);
   - (b) observaciones del coder (reporte lote 2, pendientes 3 y 4) como pregunta abierta: una versión que cambie **solo** el manifiesto o el ícono con el mismo HTML seguiría dando el viejo ("primero la copia"); y si `install` debe exigir también tipo `basic` y misma dirección (R-5).
2. Luego verificar los 15 puntos, commit en rojo, coder (P-7, P-8), CI, designer C con las capturas por hash. `knip` lo corre el Manager (L-132).
3. **Al cerrar el lote 3:** lote 4 (P-9 `test:published`, P-10 lista del iPhone del usuario). Al final de la slice: breakers, reviewer (mutación con `offlineCopy.ts`) y security (riesgo Alto). Tras cada agente con E2E, revisar procesos colgados (L-128). Al cerrar: corregir F-008 §5.4 (frase de 50 a 320 en 3 líneas).
4. **Pendientes del Manager:** glosario de `project-context` (VS-003 a VS-006); `edge-cases` §3 y §5 con C-018; resumir los índices de `lessons.md` y `decisions.md`.
5. **Para decidir con el usuario (con ficha):** `z-index` (propuesta: descartar); `test:e2e:fresh` y `.last-run.json` en `.gitignore` (L-070); `gitleaks-action@v2` con Node 20; F-004 §5.7 (L-071); `npx knip` en la guarda del coder (L-132).
6. **Otras tareas:** T-008 (MANT-002); T-004 (incluye L-112 a L-133), T-010 y T-011 (VEGU).

## Bloqueos / pendientes del usuario
- Lote 4, P-10: la lista completa en el iPhone (30 min, con fotos y grabaciones; incluye el modo avión real y la versión nueva).
- **A-001 por revisar:** foto en producción con el teclado cerrado y la frase de 100 caracteres.
- Para decidir cuando convenga: (a) regla contra invisibles (L-018, DT-026); (b) letra + tono de piel suelto (DT-027); (c) lote de mantenimiento con DT-001, DT-025, DT-017, DT-019, DT-020, DT-022 y DT-011 (b); (d) slice "Ver bien en otros tamaños" (también las 4 fichas a 320 con teclado); (e) dónde se comprueban a mano el teclado y arrastrar y soltar; (f) bordes de VS-005 §6 y VS-006 §6 (incluido el destello en oscuro).
