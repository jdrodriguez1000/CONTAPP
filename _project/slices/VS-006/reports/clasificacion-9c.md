# VS-006 — Clasificación de hallazgos (etapa 9c) y nivel por entrega

## Nivel de riesgo por entrega
| Entrega | Diff (`git diff --name-only main...HEAD`, sin `_project/`) | Nivel | Aprobado |
|---|---|---|---|
| Revisión inicial (ronda 1), commit `b7d79af` | `index.html`, `public/{apple-touch-icon.png,manifest.webmanifest}`, `src/{appIcon.svg,main.ts,offlineCopy.ts,serviceWorker.ts,styles.css}`, `stryker.config.json`, `vite.config.ts`, `tests/e2e/{app-server,captures,field-helpers,home-screen,offline,published,typing}`, `tests/unit/offline-copy.test.ts` | **Alto (1, 5, 7)**: el ayudante guarda la copia de la app en el celular (`src/serviceWorker.ts`, `src/offlineCopy.ts`); `vite.config.ts` y `stryker.config.json` son configuración | Usuario, 2026-12-04 |

## Ronda 1 — breakers (commit `b7d79af`)
- **breaker-code:** 4 hallazgos (BRK-C-1 a BRK-C-4), 4 sondas unitarias con un ayudante cargado en Vitest con `caches`/`fetch` falsos. Pistas 2 a 4 del coder: 2 → BRK-C-1, 4a → BRK-C-2, 4b → BRK-C-4; pista 3 (`isAppPage`) resistió (partes `basic` y origen inalcanzables en HTTPS; tema del reviewer). R-5 resistió en lo publicado (TLS).
- **breaker-user:** 4 hallazgos (BRK-U-1 a BRK-U-4), 16 variantes en rojo y 9 controles en verde; los mismos 4 problemas que el breaker-code, por la vía del uso.
- **Verificación del Manager (2026-12-04):** `npx vitest run tests/unit/BRK-` → 4 failed (4) con las razones del reporte; `BRK-U-repro.spec.ts` (`--workers=1`) → 16 failed, 9 passed (3,1 min), las 16 con el nombre y razón del reporte. Sin procesos colgados después. Autorrevisiones de los dos: tablas y matrices de cobertura revisadas, sin puntos que no cuadren.

### Hallazgos unificados y ficha (skill `change-triage`) — propuesta, pendiente del usuario
| Hallazgo | Impacto | Probabilidad | Costo y riesgo | Urgencia | Veredicto | Regla |
|---|---|---|---|---|---|---|
| H1 = BRK-C-4 + BRK-U-1: dos aperturas de una versión nueva se cruzan y una falla → 0 copias, sin internet no abre | Alto | Baja | Medio (`offlineCopy.ts`, archivo Alto; cabe en un mini-lote) | No | Deuda (decide el usuario) | 4 |
| H2 = BRK-C-3 + BRK-U-2: versión nueva, llega la página y no sus archivos → esa apertura no cuenta ni pinta | Alto | Baja | Medio (`serviceWorker.ts`; qué servir es una decisión de diseño del plan §5.2) | No | Deuda (decide el usuario) | 4 |
| H3 = BRK-C-1 + BRK-U-3: abrir en Safari la dirección de un archivo → sin internet sale ese archivo en vez de la app | Alto | Baja (desde el ícono no se alcanza) | Medio (`serviceWorker.ts`) | No | Deuda (decide el usuario) | 4 |
| H4 = BRK-C-2 + BRK-U-4: red que siempre tarda > 2,5 s → la versión nueva no llega | Medio | Baja | Alto (cambia la regla 2 de §5.2 del plan) | No | Borde que espera | 5 |

**Decisión del usuario (2026-12-04):** acepta la recomendación; ninguno se corrige en la slice. H1 → DT-029, H2 → DT-030, H3 → DT-031 (`_project/tech-debt.md` en `main`); H4 → "Bordes que esperan" de `VS-006.md` §6. Disparador de DT-029, DT-030 y H4: antes de publicar una versión nueva después de VS-006. Sin ronda 2: sigue la etapa 10 (reviewer ∥ security) sobre `b7d79af`.

| Hallazgo | Decisión | Por qué | Capa que debió atraparlo |
|---|---|---|---|
| H1 (BRK-C-4, BRK-U-1) | Deuda DT-029 | Solo al publicar una versión nueva, con dos aperturas cruzadas y una falla; VS-006 es la última slice del roadmap | architect: dos aperturas a la vez solo estaban como "podría abrir la vieja o la nueva" (§6), no como pérdida de la copia |
| H2 (BRK-C-3, BRK-U-2) | Deuda DT-030 | Solo en la primera apertura de una versión nueva con red a medias; al reabrir funciona | architect: el borde del corte a mitad suponía que con copia "solo puede pasar en la primera apertura" |
| H3 (BRK-C-1, BRK-U-3) | Deuda DT-031 | Inalcanzable desde el ícono; Safari sin el ícono ya es borde que espera | ninguna: solo aparece atacando la app (el coder lo dejó como pista sin decidir) |
| H4 (BRK-C-2, BRK-U-4) | Borde que espera (§6) | El código cumple el plan; el hueco es del contrato (CA-74 frente a CA-75) | planner: la regla 2 de §5.2 descarta la respuesta tardía sin decir qué pasa con una red siempre lenta |

## Ronda 1 — reviewer y security (commit `bb23582`)
- **reviewer:** 0 Bloqueantes. Mutación `offlineCopy.ts` 52/52 (100 %); `counting.ts` 97,06 % e `inputFilter.ts` 93,55 %, iguales a VS-005. knip sin nada nuevo. 3 sugerencias de estilo (pegas menores, sin ronda ni DT).
- **security:** 0 Crítica, 0 Alta, 0 Media, 1 Baja (cara de seguridad de DT-031). gitleaks limpio; `npm audit` 13 = 13 en VS-005; producción 0.
- **Decisión del usuario (2026-12-04, fichas D-030):** R1 → nota en DT-020; R2 → nota en DT-022; R3 → DT-032 (con DT-029); S1 → nota en DT-031; S2 → nota en DT-004; líneas de DT-019 y DT-022 actualizadas. Sin ronda 2.

## Métricas de la slice
| Rondas | Nivel por entrega | Breakers (corregidos · bordes · descartados) | Reviewer bloqueantes | Security Crítica/Alta | Designer bloqueantes | Mutación | Debugger |
|---|---|---|---|---|---|---|---|
| 1 | Alto | 0 · 4 (DT-029, DT-030, DT-031 y un borde en §6) · 0 | 0 | 0 (1 Baja → nota en DT-031) | 0 (lotes 1, 2 y 3) | offlineCopy 100 % (52/52) · counting 97,06 % · inputFilter 93,55 % (igual a VS-005) | No se usó |

- **Duración:** del 2026-12-03 (`5b8690e`, definición) al 2026-12-04 (v0.009.000 en producción, merge `ef48994`): 2 días y 6 sesiones (26.ª a 31.ª).
- **Por lote** (suite E2E en la CI · líneas estimadas contra reales en `src/`):
  - Lote 1: 4,9 min (493 E2E, `2bb32d2`) · ~25 → +10/−1 (**−60 %**; el resto del lote fue `index.html` y `public/`, fuera de `src/`)
  - Lote 2: 5,2 min (502 E2E, `16ac1dc`) · ~95 → +108 (**+14 %**)
  - Lote 3: 5,3 min (508 E2E, `79f703d`) · ~25 → +42/−11 (**+68 %**)
  - Lote 4: 4,3 min (508 E2E, `36e3890`) · 0 → 0
  - Total: ~145 → +160 (**+10 %**). VS-005 se desvió −7 %.
- **Autorrevisión** (❌ en la ronda 1):
  - architect 4 (definición), 0 y 0 (respuestas y ajuste); designer B 1, ajuste 0, C 0 · 0; planner 5.
  - tester A 3 · 2 · 2 · 2 (lotes 1 a 4); coder 0 · 0 · 0 (lotes 1 a 3).
  - reviewer 2, security 2, breaker-user 3, breaker-code 2.
  - Puntos no confirmados por el Manager en 1a, 2a, 4a y 7a: 0 en la 31.ª sesión (7a del lote 4: los puntos 7 y 8 del tester los corrió el Manager, rojo 22/1 y verde 23/23); las sesiones anteriores están en git.
- **Comparación:** VS-005 cerró en 1 ronda sin hallazgos de breakers; VS-006 cerró en 1 ronda con 4 hallazgos que esperan (los dos breakers encontraron los mismos 4 por caminos distintos). Primera slice con lógica de almacenamiento (Cache Storage): ahí aparecieron todos los hallazgos. Ficha D-030: 0 Ahora, 7 Deuda o nota (DT-029 a DT-032 y notas en DT-004, DT-020, DT-022), 1 borde, 0 Descartar. P-10 en el iPhone: 14 sí, 1 no se pudo (12), 1 no aplica (15); la versión nueva se probó con "Contapp 2" temporal (`84e363a`, CI en rojo esperado por el título).

## Retrospectiva de agentes
1. **¿Qué se escapó y quién debió atraparlo?** Nada llegó al reviewer, al security, al designer C, a la CI ni a la aceptación. Los 4 hallazgos de los breakers:
   - **H1 y H2 (copia perdida, apertura sin archivos) · architect:** §6 tenía "versión nueva justo mientras abre" y "corte a mitad de la primera carga", pero con su peor resultado mal estimado ("podría abrir la vieja o la nueva"; "solo en la primera apertura").
   - **H4 (red siempre lenta) · planner:** la regla 2 de §5.2 descarta la respuesta tardía sin decir qué pasa si la red es lenta siempre.
   - **H3 · ninguna capa:** solo aparece atacando; el coder lo dejó como pista y el breaker-code lo confirmó (el circuito funcionó).
2. **¿Qué punto no sirvió?** Ya hay 3 slices con autorrevisión (VS-004 a VS-006), pero el análisis por punto (qué punto nunca marcó ❌ ni dejó escapes) no se hizo en esta sesión: queda pendiente del Manager. Señal a mirar: el coder marcó 0 ❌ en la ronda 1 en 5 de sus últimos 6 lotes.
3. **¿El cambio anterior funcionó?** R-1 a R-3 de VS-004: sin escapes de su tipo en VS-006 (R-3: el coder corrió la E2E completa en los 3 cierres).

**Cambios propuestos a las definiciones:** ninguno. Los escapes de H1, H2 y H4 son propios de la primera slice con almacenamiento y el roadmap no tiene otra; quedan como lecciones (la del breaker-user sobre aperturas cruzadas y la del breaker-code sobre demoras distintas).
