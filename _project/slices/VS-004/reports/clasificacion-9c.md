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
