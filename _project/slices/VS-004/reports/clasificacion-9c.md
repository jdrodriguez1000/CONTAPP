# Clasificación de hallazgos (etapa 9c) — VS-004

## Nivel de riesgo por entrega
| Entrega | Base del diff | Nivel | Archivos que lo deciden | Aprobado por el usuario |
|---|---|---|---|---|
| Revisión inicial (ronda 1) | `main...9f563fa` | **Alto** | `src/inputFilter.ts` (regla crítica: qué letra avisa y borra todo); además `src/main.ts`, `src/notice.ts`, `index.html`, `tests/e2e/**` (Normal) y `src/styles.css` (Bajo). El tester B no corre: las capturas se tomaron por lote y la CI 46710259936 está en verde. Designer C no se repite al cierre: revisó cada lote y la pantalla no cambió desde el lote 3 (`1d87a99`) | Sí, 2026-12-01 |

## Ronda 1 — hallazgos de los breakers (commit `9f563fa`)
El Manager los reprodujo el 2026-12-01, en la carpeta de cada breaker:
- `npx playwright test tests/e2e/BRK-U-vs004.spec.ts --project=iphone`: 6 en rojo (3 de BRK-U-1 y 3 de BRK-U-2) y el control en verde.
- `npx vitest run tests/unit/BRK-C-vs004.test.ts`: 4 en rojo (BRK-C-1: `expected { text: '', cursor: +0, notice: true } to strictly equal { text: 'casaa', cursor: 5 }`) y 12 en verde.
- **Comparación con `main`** (`applyInput` de `main` corrido con Node): `casa` + `a`+U+034F → `casa`; `casa` + `a`+U+E0100 → `casa`; `casa🏽` → `cas`. Es decir, antes de VS-004 esa letra ya se perdía **en silencio**. VS-004 lo agrava: ahora se borra todo y aparece el aviso.

Las reproducciones están copiadas en `evidence/breakers-repro/` (como `.txt`, para que no corran en la suite) y las capturas en `evidence/breaker-user/`. **El usuario las aprobó el 2026-12-01: las dos van a deuda**, como recomendó el Manager.

### Ficha de evaluación (skill `change-triage`, D-030)
| Cambio | Impacto | Probabilidad | Costo y riesgo | Urgencia | Veredicto | Regla |
|---|---|---|---|---|---|---|
| BRK-C-1 = BRK-U-2: un invisible raro (U+034F, U+180B–U+180D, U+E0100–U+E01EF) pegado a una letra del español borra todo con el aviso | Alto: se pierde todo y el mensaje no es cierto | Baja: el teclado del iPhone no lo produce; solo llega al pegar texto de fuentes raras | Medio: ~1 línea en `src/inputFilter.ts` (riesgo Alto) más una ronda | No | **Deuda → DT-026** | 4 |
| BRK-U-1: el tono de piel suelto (U+1F3FB–U+1F3FF) detrás de una letra borra todo con el aviso | Alto: igual | Baja: el teclado no ofrece el tono suelto (sin comprobar en el iPhone) | Medio: mismo archivo y además falta definir la regla (qué queda) | No | **Deuda → DT-027** | 4 |
| Sospechas: `µ ⁿ ℓ ʼ ˆ 々` y la ligadura `ﬁ` de un PDF avisan y borran | — | — | — | — | **Descartar**: cumplen la regla aprobada (no son letras exactas del español) | 1 |
| Sospechas: U+0E33 detrás de un emoji entra sin aviso; "a" dentro de 1️⃣ | — | — | — | — | **Descartar**: lo primero cumple el contrato (plan §5.2); lo segundo no está demostrado y Safari no deja el cursor ahí | 1 |

| # | Hallazgo | IDs | Decisión | Por qué | Capa que debió atraparlo |
|---|---|---|---|---|---|
| 1 | Un invisible raro pegado a una letra borra todo y dice "letra de otro idioma" | BRK-C-1, BRK-U-2 | **Deuda (DT-026)** | Impacto alto, probabilidad baja, costo medio (regla 4) | architect: §4 dice que "los invisibles siguen en silencio", pero ningún TC los trae **pegados a una letra**; la lista `INVISIBLE` venía de VS-001 |
| 2 | El tono de piel suelto detrás de una letra borra todo | BRK-U-1 | **Deuda (DT-027)** | Igual, y la regla aún no está definida | architect: F-006 §2 no define "letra + modificador de emoji" |
| 3 | Signos que el sistema llama letra, ligadura `ﬁ` | sospechas | Descartar | Comportamiento aprobado (D-033) | — |
| 4 | U+0E33 tras un emoji; "a" dentro de 1️⃣ | sospechas | Descartar | Contrato aprobado / no demostrado | — |

## Etapa 10 — reviewer y security (ronda 1, commit `426ee6b`)
- **Security:** 0 hallazgos. gitleaks limpio; `npm audit` 13 avisos ya registrados (DT-001, DT-005, DT-025); producción 0.
- **Reviewer:** 0 bloqueantes. Mutación: `counting.ts` 97,06 %, `inputFilter.ts` 93,55 % (solo informe). DT-011 (a) atendida.

| Cambio | Impacto | Probabilidad | Costo y riesgo | Urgencia | Veredicto | Regla |
|---|---|---|---|---|---|---|
| H1: al reescribir TC-047 se perdió el borde de `findNewStart` (3 mutantes sobreviven; el código está bien, lo comprobó el Manager) | Bajo | Baja | Bajo, pero abre una ronda | No | **Deuda → DT-028** | 5 |
| H2: 2 bloques de prueba copiados (`notice.spec.ts`, TC-098 publicada) | Bajo | — | Bajo | No | **Deuda → se suma a DT-022** | 5 |
| H3 y 3 sugerencias de estilo | — | — | — | — | Filas de DT-019 y DT-022 actualizadas; estilo descartado (PI-2) | 1 |

El usuario aceptó el 2026-12-01 el commit `b7d598c`, con el mensaje de fusión y sin fotos. PR #5, fusión `cf84411`. Producción: `test:published` 17/17.

## Métricas de la slice
| Rondas | Nivel por entrega | Breakers (corregidos · bordes · descartados) | Reviewer bloqueantes | Security Crítica/Alta | Designer bloqueantes | Mutación | Debugger |
|---|---|---|---|---|---|---|---|
| 1 | Alto | 0 · 0 (2 a deuda: DT-026, DT-027) · 4 sospechas | 0 | 0 | 0 (lotes 2 y 3) | counting 97,06 % · inputFilter 93,55 % | No se usó |

- **Duración:** del 2026-11-30 (`d5252c0`, definición) al 2026-12-01 (v0.007.000 en producción): 2 días y 5 sesiones (17.ª a 21.ª).
- **Por lote** (suite E2E en la CI · líneas estimadas contra reales en `src/` + `index.html`):
  - Lote 1: 3,4 min (369 E2E) · ~30 → +33 (**+10 %**)
  - Lote 2: 3,6 min (390 E2E) · ~45 → +55 (**+22 %**)
  - Lote 3: 3,3 min (415 E2E) · ~10 → +8 (**−20 %**)
  - Total: ~85 → +96 (+13 %). Es la primera slice con estimación por lote, así que no hay contra qué comparar.
- **Autorrevisión** (❌ en la ronda 1):
  - architect 0 y designer C 0 (lotes 2 y 3).
  - planner 1 y tester A 1 en cada lote (1, 1, 1).
  - coder: 1 en el lote 1 y 0 en los lotes 2 y 3.
  - reviewer 2, security 1, breaker-user 2, breaker-code 2.
  - Puntos no confirmados por el Manager en 1a, 2a, 4a y 7a: 0 en esta sesión (las anteriores están en git).
- **Comparación:** VS-003 tuvo 2 rondas y 3 hallazgos "corregir ahora"; VS-004 cerró en 1 ronda y sin correcciones. Ficha D-030: 0 Ahora, 3 Deuda (DT-026, DT-027, DT-028), 4 Descartar más H2 sumado a DT-022.

## Retrospectiva de agentes
1. **¿Qué se escapó y quién debió atraparlo?**
   - BRK-C-1/BRK-U-2 (invisible raro pegado a una letra) · breakers · **architect**: §4 dice "los invisibles siguen en silencio", pero ningún TC los trae pegados a una letra (TC-085 y TC-089 los prueban sueltos o con un emoji). Le faltó en su lista un punto como "cada regla con 'en silencio' trae un caso pegado a lo que sí entra".
   - BRK-U-1 (tono de piel suelto) · breaker-user · **architect**: F-006 §2 no define qué pasa con "letra + modificador de emoji".
   - H1 (borde de TC-047 perdido) · reviewer (mutación) · **tester**: al reescribir una prueba vieja que pasa a "borra todo", no conservó el borde con un rechazo silencioso. Su punto 9 ("prueba de las pruebas") daña el código pero no compara qué bordes vigilaba la prueba vieja.
2. **¿Qué punto no sirvió?** No hay historia suficiente: es la primera slice con autorrevisión (D-036 a D-045).
3. **¿El cambio anterior funcionó?** L-090 ("E2E completa en verde" al cierre del lote) **se repitió**: el coder la propuso en el lote 2 y en el lote 3 la citó como "es el caso de L-090". La lección escrita no basta (§9.6): se ataja en el origen con un punto del planner.

**Cambios propuestos a las definiciones** (riesgo Alto, cadena de entrega; los aprueba el usuario y los agentes no editan su propia definición):
| Cambio | Impacto | Probabilidad | Costo y riesgo | Urgencia | Veredicto | Regla |
|---|---|---|---|---|---|---|
| R-1 · architect: punto "cada regla que dice 'en silencio' o 'sin aviso' lleva un caso pegado a lo que sí entra (letra + invisible, letra + modificador)" | Medio: hallazgos tardíos, que cuestan una ficha y una deuda | Media: VS-003 y VS-004 tuvieron escapes de este tipo | Bajo: una línea en `.claude/agents/architect.md` | No | Ahora (al cerrar), si el usuario aprueba | 4 |
| R-2 · tester: punto "al reescribir una prueba vieja cuyo resultado cambia, conservar el borde que vigilaba (con otro caso que no cambie)" | Medio | Media | Bajo: una línea en `.claude/agents/tester.md` | No | Ahora, si el usuario aprueba | 4 |
| R-3 · planner: en "Terminado cuando" de cada paso, "E2E completa en verde" se escribe al cierre del lote cuando el tester deja todo el lote en rojo (L-090, repetida) | Bajo: solo confunde al coder | Alta: se repitió en 2 lotes | Bajo: una línea en `.claude/agents/planner.md` | No | Ahora, si el usuario aprueba (regla 4: Medio/Alta; aquí el impacto es Bajo → Deuda, pero el fallo repetido obliga a atajarlo en el origen, §9.6) | 5 + §9.6 |
