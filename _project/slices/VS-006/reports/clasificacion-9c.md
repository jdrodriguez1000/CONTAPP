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
