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
