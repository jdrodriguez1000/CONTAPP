# Progreso del proyecto
**Última actualización:** 2026-12-04 · **Versión del producto:** 0.008.000

> **Reglas del archivo:** gerencial, no acumulativo: se **reemplaza** en cada cierre (historial en git). Máx. **50 líneas**. Estructura fija: Última actualización · Dónde estamos · Última sesión · En curso · Próximos pasos (desde `tasks.md`) · Bloqueos / pendientes del usuario.

## Dónde estamos
- **Fase 0 ✓ · VS-001 a VS-005 ✓ (5 de 6) · VS-006 "Instalar y usar sin internet" en construcción: lotes 1, 2 y 3 de 4 terminados ✓ (CI `47378890696` en verde sobre `79f703d`); sigue el lote 4 (P-9 y P-10, riesgo Alto).** Producción: `https://contapp-tawny.vercel.app` (v0.008.000). Página de avance: `https://claude.ai/artifact/GkYgfLAmdVDan5trEmSDhE` (D-019).
- Rama `feature/VS-006-instalar-sin-internet` en `../CONTAPP-VS-006`, subida en `79f703d`. Preview estable: `https://contapp-git-feature-vs-00-9c11c6-jdrodriguez1000-8207s-projects.vercel.app`. No hay paneles abiertos ni procesos E2E vivos.

## Última sesión
- **2026-12-04 (30.ª):** lote 3 de VS-006 completo:
  - tester A: 17 unitarias (TC-127 tiempo con reloj falso, TC-128 borrado) y 6 E2E (TC-127 ×2, TC-128 ×4, (a) es control); `blur()` del estado 1 de F-009 (D-059); 21 daños de prueba detectados; rojo verificado por el Manager (12 unitarias y 5 E2E, razones del plan); commit en rojo `a48b38c`;
  - preguntas 1 a 3 del tester (solo manifiesto o ícono; R-5 al instalarse; corte entre guardar y borrar) → **bordes que esperan** por decisión del usuario (D-060, `VS-006.md` §6, `1a62d8a`);
  - coder: `feat(P-7)` `53ebcd9`, `feat(P-8)` `6758896`; `src/` +42 −11 (estimado ~25, +68 % agregadas, +24 % neto); 684 unitarias, 508 E2E + 27 `fixme`; `knip` sin nada nuevo; capturas: cambiaron solo las 4 `f009-estado-1-*` (esperadas), 152 iguales por hash (L-095), no hace falta designer C;
  - CI `47378890696` en verde; TC-127 en Linux ≈ 4,1 s por prueba, dentro de su cota.
- L-134 y L-135.

## En curso
- T-012 (VS-006): lote 4 listo para empezar. Nada a medio escribir.

## Próximos pasos (desde tasks.md)
1. **Lote 4 (P-9, P-10), tester A** (plan §4 fila 4): `published.spec.ts` (`EVIDENCE` a `VS-006/evidence/published`, TC-115/TC-116 publicadas, sin conexión publicada). El paquete **cita** el plan (L-129) y pasa `--global-timeout` a las corridas E2E (L-128; funcionó en el lote 3: cero procesos colgados). Luego el Manager corre `test:published`: rojo contra la preview del lote 1 y verde contra la del commit a aceptar. El usuario hace P-10 (lista del iPhone).
2. **Revisión de cierre (riesgo Alto):** breakers (caja negra y blanca), reviewer (mutación con `offlineCopy.ts`) y security. Al breaker-code, además de los bordes de §6, darle los pendientes 2 a 4 del coder del lote 3 (otra ruta abierta en Safari se guarda como `/`; `isAppPage` sin prueba que lo muerda; red que responde tarde no renueva la copia; dos aperturas a la vez de versiones distintas). Tras cada agente con E2E, revisar procesos colgados (L-128). Al cerrar: corregir F-008 §5.4 (frase de 50 a 320 en 3 líneas).
3. **Pendientes del Manager:** glosario de `project-context` (VS-003 a VS-006); `edge-cases` §3 y §5 con C-018; resumir los índices de `lessons.md` y `decisions.md`.
4. **Para decidir con el usuario (con ficha):** `z-index` (propuesta: descartar); `test:e2e:fresh` y `.last-run.json` en `.gitignore` (L-070); `gitleaks-action@v2` con Node 20; F-004 §5.7 (L-071); `npx knip` en la guarda del coder (L-132).
5. **Otras tareas:** T-008 (MANT-002); T-004 (incluye L-112 a L-135), T-010 y T-011 (VEGU).

## Bloqueos / pendientes del usuario
- Lote 4, P-10: la lista completa en el iPhone (30 min, con fotos y grabaciones; incluye el modo avión real y la versión nueva).
- **A-001 por revisar:** foto en producción con el teclado cerrado y la frase de 100 caracteres.
- Para decidir cuando convenga: (a) regla contra invisibles (L-018, DT-026); (b) letra + tono de piel suelto (DT-027); (c) lote de mantenimiento con DT-001, DT-025, DT-017, DT-019, DT-020, DT-022 y DT-011 (b); (d) slice "Ver bien en otros tamaños" (también las 4 fichas a 320 con teclado); (e) dónde se comprueban a mano el teclado y arrastrar y soltar; (f) bordes de VS-005 §6 y VS-006 §6 (incluidos el destello en oscuro y los 3 del lote 3).
