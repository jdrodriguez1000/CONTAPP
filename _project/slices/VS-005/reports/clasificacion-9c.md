# VS-005 — Clasificación de hallazgos (etapa 9c) y nivel por entrega

## Nivel de riesgo por entrega
| Entrega | Diff (`git diff --name-only main...HEAD`, sin `_project/`) | Nivel | Aprobado |
|---|---|---|---|
| Revisión inicial (ronda 1), commit `9541b0d` | `index.html`, `src/main.ts`, `src/styles.css`, `tests/e2e/{captures,clear-button,didactic-screen,field-helpers,notice,published,screen}` | **Alto (2)**: `clearAll` en `src/main.ts` vacía el texto aceptado que alimenta el conteo y el filtro | Usuario, 2026-12-03 |

## Ronda 1 — breakers (commit `9541b0d`)
- **breaker-user:** 0 hallazgos; 26 ataques (A01 a A18), 78/78 en 3 corridas. Copia del archivo de ataques en `evidence/breaker-user/BRK-U-vs005.spec.ts.txt`.
- **breaker-code:** 0 hallazgos; 12 sondas unitarias sobre `main.ts` con un DOM falso, 12/12 en 3 corridas (código completo en su reporte).
- **Verificación del Manager:** sondas del breaker-code 12/12. Ataques del breaker-user: la 1.ª corrida dio **2 fallas que no se identificaron** (salida sin detalle) y 24 en verde; luego 26/26 y 78/78 (`--repeat-each=3`). No se repitieron en 104 corridas más. Quedan como **intermitente sin explicar** de las pruebas de ataque (no de la suite del proyecto): si vuelve a aparecer, se propone el debugger (`debugging-method`).

## Sospechas sin confirmar (ficha `change-triage`, D-030)
| Cambio | Impacto | Probabilidad | Costo y riesgo | Urgencia | Veredicto | Regla |
|---|---|---|---|---|---|---|
| S-1 (breaker-user): en WebKit de Playwright, un toque con el dedo hasta ≈ 11–15 px **al lado** del botón también borra (con puntero exacto, no) | Alto si pasara: se pierde el texto | Baja: solo simulado; en el iPhone real no se confirmó y el usuario no lo vio en P-9 | Sin arreglo conocido de la app (es el ajuste de toques del navegador) | No | **Descartar**: ya es el riesgo "Toque accidental" que aceptó el usuario (VS-005.md §5), con su propio disparador | 1 |
| S-2 (los dos breakers): si un teclado **sigue componiendo** después de `Borrar`, la letra vuelve y, si es "ç", sale el aviso sin motivo | Medio: el campo queda con una letra o sale el aviso; nada que el niño escribió se pierde | Baja: el teclado español del iPhone no deja letras en espera (toque largo); pasa con teclados chinos o japoneses y el dictado | Sin arreglo verificado; prueba solo en el iPhone con un teclado que componga | No | **Borde que espera**, junto al del dictado (VS-005.md §6, "la elige el usuario"). Disparador: si se usa otro teclado o el dictado | 5 |
| S-3 (breaker-user): tras pegar una frase con 8 saltos y "fin", el campo muestra las primeras líneas y no la del cursor | Medio: se ve otra parte del texto; los conteos están bien | Baja: pegado sintético, no visto con el teclado | Fuera de lo que cambió la slice; no comparado con `main` | No | **Descartar** por ahora: no es de VS-005 ni está confirmado. Si se ve con el teclado real, entra como deuda | 1 y 5 |
| Propuesta del designer (lote 3): captura del botón en dos líneas | Bajo | Baja | Bajo | No | **Descartar** (decidido por el usuario el 2026-12-03): TC-112 ya lo mide | 5 |

## Revisión de cierre — reviewer y security (ronda 1, commit `f2e25cc`)
| Cambio | Impacto | Probabilidad | Costo y riesgo | Urgencia | Veredicto | Regla |
|---|---|---|---|---|---|---|
| H1 (reviewer): `openUntouched` (`clear-button.spec.ts:420-432`) copia `openApp` (`field-helpers.ts:49-61`) | Bajo: solo pruebas | Baja | Bajo | No | **Deuda**: se suma a DT-022 (lote de mantenimiento de pruebas) | 5 |
| H2 (reviewer): líneas corridas de DT-019 y DT-022 | Bajo | — | Bajo | No | Se actualizan en `tech-debt.md` al cerrar | — |
| 3 sugerencias de estilo (comentario de `isHistoryStale`, `window` → `viewport`, usar `BUTTON`) | Bajo | — | Bajo | No | Pegas menores: no abren ronda ni `DT` (explicadas al usuario) | — |
- Security: 0 hallazgos; gitleaks limpio; `npm audit` 13 = 13 de VS-004 (producción 0).
- Aceptación del usuario: 2026-12-03 — commit `f6b08c2` (CI 47135562278 en verde). Fusión `2b13652` (PR #6); `test:published` 19/19 en producción.

## Métricas de la slice
| Rondas | Nivel por entrega | Breakers (corregidos · bordes · descartados) | Reviewer bloqueantes | Security Crítica/Alta | Designer bloqueantes | Mutación | Debugger |
|---|---|---|---|---|---|---|---|
| 1 | Alto | 0 · 1 (S-2) · 2 (S-1, S-3) | 0 | 0 | 0 (lotes 1, 2 y 3) | counting 97,06 % · inputFilter 93,55 % (igual a VS-004) | No se usó |

- **Duración:** del 2026-12-02 (`ee41f17`, definición) al 2026-12-03 (v0.008.000 en producción): 2 días y 4 sesiones (22.ª a 25.ª).
- **Por lote** (suite E2E en la CI · líneas estimadas contra reales en `src/` + `index.html`):
  - Lote 1: 3,0 min (427 E2E, `a735c75`) · ~60 → +59/−4 (**−2 %**)
  - Lote 2: 4,6 min (449 E2E, `8d5333f`) · ~20 → +16 (**−20 %**)
  - Lote 3: 3,8 min (469 E2E, `7f756a5`) · ~5 → +4 (**−20 %**)
  - Total: ~85 → +79 (**−7 %**). VS-004 se desvió +13 %; la corrección de +15 % que el planner aplicó a los lotes 1 y 2 acertó en el lote 1 y sobró en el 2.
- **Autorrevisión** (❌ en la ronda 1):
  - architect 3 (definición) y 1 (respuesta a preguntas); designer B 5, limpieza 0, C 0 · 0 · 0; planner 6.
  - tester A 3 · 2 · 2 (lotes 1, 2 y 3); coder 1 · 0 · 0.
  - reviewer 2, security 1, breaker-user 1, breaker-code 1.
  - Puntos no confirmados por el Manager en 1a, 2a, 4a y 7a: 0 en esta sesión (las anteriores están en git).
- **Comparación:** VS-004 cerró en 1 ronda con 3 deudas de los breakers; VS-005 cerró en 1 ronda sin hallazgos de breakers. Las autorrevisiones de definición y plan marcaron más ❌ (architect 0 → 3, planner 1 → 6), y no hubo escapes tardíos. Ficha D-030: 0 Ahora, 1 Deuda (H1 → DT-022), 1 borde (S-2), 3 Descartar (S-1, S-3, captura del designer).

## Retrospectiva de agentes
1. **¿Qué se escapó y quién debió atraparlo?** Ningún defecto llegó a los breakers, al reviewer, al security, al designer C, a la CI ni a la aceptación. Hubo dos tropiezos dentro de las etapas:
   - **La prueba de presionado del lote 1 contradecía P-2.** El tester la corrigió en el lote 2 (L-108), antes del coder.
   - **TC-110 (b) se planeó en rojo y no podía estarlo.** El historial ya estaba viejo por el aviso. Debió verlo el planner: en el "Rojo de verdad" de P-6 no dijo en qué camino el historial sigue vivo (lección propuesta por el tester, amplía L-072).
2. **¿Qué punto no sirvió?** Sin historia suficiente: solo VS-004 y VS-005 tienen autorrevisión (hacen falta 3 slices).
3. **¿El cambio anterior funcionó?** Sí, en las tres:
   - **R-1 (architect, "en silencio" con caso pegado):** no hubo escapes de este tipo.
   - **R-2 (tester, conservar el borde de una prueba reescrita):** el tester lo aplicó en el lote 2, con una tabla "Antes / Después" de la prueba de presionado.
   - **R-3 (planner, "E2E completa" al cierre del lote):** el plan lo dijo en §4 y el coder la corrió en los 3 cierres. L-090 no volvió.

**Cambios propuestos a las definiciones:** ninguno. El tropiezo de TC-110 (b) costó una pregunta del tester, sin escape ni ronda: queda como lección (amplía L-072), no como punto nuevo de la lista.
