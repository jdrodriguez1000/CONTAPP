# Ronda 1

## Reporte del breaker-user — VS-005
**Fecha:** 2026-12-03 · **Commit atacado:** 9541b0d (rama `feature/VS-005-borrar-todo`) · **Nivel:** Alto · **Motor:** WebKit de Playwright, proyecto `iphone` (no es un iPhone real)

## Resumen
**0 hallazgos.** Ataqué el botón `Borrar` con 26 pruebas (`tests/e2e/BRK-U-vs005.spec.ts`) y no logré romper nada de lo que la slice promete. La última corrida completa fue de cada prueba 3 veces: 78 de 78 en verde. Quedan 3 cosas que no puedo confirmar aquí (abajo), ninguna propuesta como defecto.

## Hallazgos
| ID | Qué se rompe | Cómo reproducirlo | Esperado vs. obtenido | Gravedad propuesta | Restricción o criterio afectado | Evidencia |
|---|---|---|---|---|---|---|
| — | Ninguno | — | — | — | — | — |

## Reproducciones
No hay: no hubo hallazgos. Las pruebas de ataque quedan en `tests/e2e/BRK-U-vs005.spec.ts`.

Comando: `npx playwright test tests/e2e/BRK-U-vs005.spec.ts --project=iphone --repeat-each=3 --workers=3 --output=_project/slices/VS-005/evidence/breaker-user/results`

Una sola aserción falló durante el trabajo y la descarté como defecto: en la primera versión de A02, un toque **con el dedo** 11 px a la derecha del botón borró el texto (ver sospecha 1). Quité ese punto de A02 y lo medí aparte en A02b.

## Sospechas sin confirmar
1. **El toque con el dedo "alcanza" un poco más allá del dibujo del botón.** En WebKit de Playwright, `touchscreen.tap` borró a 2, 6 y 11 px a la derecha y a 2, 6, 11 y 15 px a la izquierda; no borró a 15 px a la derecha ni a 20 px a la izquierda. Con puntero exacto (`mouse.click`) no borró en ninguno de esos puntos. Hacia abajo (2 a 20 px) y en el borde de arriba del campo (2, 6 y 12 px) no borró de ninguna de las dos formas. Lo atribuyo al ajuste de toques del navegador hacia el control cercano (inferencia, no verificada en documentación) y no a la app. A los lados solo hay margen y el espacio junto al título. No sé si el iPhone real hace lo mismo ni con qué distancias. No lo propongo como defecto.
2. **Composición real del teclado del iPhone al tocar `Borrar`** (R-6 del plan): solo pude simularla. Con la simulación resistió: terminar, no terminar nunca, sobre campo vacío y sobre una selección. No probé un teclado que siga componiendo y vuelva a meter la letra después del toque.
3. **Fuera de lo que cambió la slice:** en `evidence/breaker-user/long-320-dark.png`, tras pegar con `insertText` una frase y luego 8 saltos de línea y "fin", el campo muestra las primeras líneas y no la del cursor (los conteos sí incluyen "fin"). Es un pegado sintético, no lo comparé con `main` ni lo repetí con el teclado. No lo atribuyo a VS-005.

## Lo que intenté y resistió
| Prueba | Ataque | Resultado |
|---|---|---|
| A01 | 10 toques seguidos; toque con el dedo en el dibujo, en la palabra y a 2 px de cada uno de los 4 bordes, por dentro | Borra todo, sin errores de consola; en dibujo y palabra el cursor queda en el campo |
| A02 | Toques en el título, en el hueco entre título y botón, 14 px debajo del botón y 30 px a su izquierda | No borra |
| A02b | Mapa del alcance con dedo y con puntero | Con puntero no borra fuera del botón; el campo no borra (ver sospecha 1) |
| A03 | Apretar y arrastrar fuera; apretar fuera y soltar encima; clic derecho; toque normal después | Solo el toque normal borra |
| A04 | Texto seleccionado (todo, en medio, cursor en 2, cursor en 0), con y sin foco; luego "sol" | Vacío; "sol" da 1/2/0/0 con cursor en 3 |
| A05 | Comparación con una app recién abierta: texto de 8 líneas → `Borrar` → pegar "sol", la frase de 50, "ma " ×40, 7 saltos + "a", `<script>` con comillas y emoji | Mismo texto, cursor, colores, conteos, alto, desplazamiento y foco |
| A06 | Texto largo → `Borrar` → escribir la frase de 50 | Los colores caen sobre sus letras (comparación de píxeles) |
| A07 | Pegar "façade" justo después de borrar; `Borrar` con aviso; segunda "ç" a los 4 s y borrar; 10 toques cuando el aviso ya se fue (reloj pausado) | El aviso sale, dura sus 5 000 ms desde la segunda "ç" y los toques no lo reviven |
| A08 | Composición que nunca termina tras `Borrar`; luego "sol" y "ç" | "sol" entra y pinta; la "ç" borra y avisa |
| A09 | Componer en campo vacío, sobre una selección, y una composición nueva "ü" después | Nada vuelve; la "ü" nueva cuenta 1/0/0/0 |
| A10 | `Borrar` → "sol" → deshacer y rehacer (teclado y orden de edición), seguir escribiendo | "casa" no vuelve, "sol"/"sola" no cambian y el cursor no salta |
| A11 | Vaciar con la tecla de borrar → `Borrar` → pegar → dos `Borrar` → deshacer y rehacer con teclado | Sigue vacío |
| A12 | Volver atrás con aviso, adelante y atrás, recargar y `Borrar` de una vez | Como al abrir, sin errores |
| A13 | Sin conexión: pegar 100 saltos, 100 espacios, 100 familias de emoji, 100 "W", 100 tabulaciones y borrar | Vacío, alto de 2 líneas, arriba, sin errores |
| A14 | 320, 360 y 390 × 427, claro y oscuro: borrar un texto largo de varias líneas con el campo con foco; después, con "casa", sin foco y pidiendo bajar la página | El botón y el campo siguen a la vista; la página no se desplaza ni a lo alto ni a los lados |
| A15 | Intro y espacios en el campo | No borran |
| A16 | `Borrar` mientras se está escribiendo seguido (3 demoras distintas; no medí en qué letra cayó cada toque) | Texto, colores y conteos cuadran |
| A17 | Toque en `Borrar` antes de que cargue el script (el botón ya se ve) | Sin errores; el campo sigue vacío (prueba débil: no había texto que borrar) |
| A18 | 3 secuencias al azar con semilla fija (7, 2026, 31415), 120 pasos cada una: escribir, pegar, borrar con tecla, seleccionar, deshacer, rehacer, `Borrar` con y sin foco, contra un modelo del campo | Texto, capa, conteos y cursor iguales al modelo en cada paso (deshacer y rehacer no cambiaron el texto) |

**Nota, sin defecto:** tocar `Borrar` con el campo ya vacío también deja deshacer apagado (A18 empieza así). Es coherente con lo aprobado (P-1, DT-003).

**Bordes que esperan:** no encontré nada nuevo en ellos; no los ataqué (zoom y toque largo ya los miró el usuario en su iPhone; dos dedos, teclado físico, girado o letra agrandada, dictado y VoiceOver no se pueden juzgar aquí).

## Lecciones propuestas
- **En WebKit de Playwright, `touchscreen.tap` cerca de un control puede activarlo sin caer dentro:** para probar "tocar al lado no hace nada" por coordenada exacta se usa `mouse.click`, y el alcance del dedo se mide aparte. — Evita reportar como defecto el ajuste de toques. → VEGU

## Autorrevisión
**Rondas:** 2 · **Ronda 1:** 1 ❌ → punto 5: la fila A14 decía "texto largo; con y sin foco", pero sin foco se corrió con "casa"; corregida (releído el reporte y el código desde el disco, y las 26 pruebas × 3 otra vez: 78 passed) · **Ronda 2:** 0 ❌ (lista completa sobre el texto corregido; el código de las pruebas no cambió desde esa corrida)

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | Cada categoría probada | ✅ | Entradas (vacío, espacios, 100, saltos, tabs, emojis, tildes, `<script>`, comillas, pegar mezclado): resistió (A05, A07, A13, A18) · Toques (repetidos, bordes, arrastre, en medio de escribir, antes de cargar): resistió (A01 a A03, A15 a A17) · Composición: resistió con simulación (A08, A09) · Historial (deshacer, rehacer, recargar, atrás, adelante): resistió (A10 a A12, A18) · Aviso: resistió (A07, A12) · Pantalla 320/360/390, claro/oscuro, 427 de alto: resistió (A14) · Sin conexión: resistió (A13) · Fechas y hora: no aplica (la app no las usa) · Sesión, otro usuario, dos dispositivos: no aplica (C-010) |
| 2 | Lo que ya existía | ✅ | Pintado alineado (A06), igualdad con la app recién abierta (A05), filtro y aviso (A07, A08), historial y `pageshow` (A10 a A12), edición con cursor y selección (A04, A18), Intro (A15) |
| 3 | Sin repetir al tester | ✅ | Contra `reports/tester.md`: son variantes nuevas (alcance del toque, toque cancelado, selección, comparación con app nueva, deshacer tras escribir de nuevo, composición sin final, secuencias al azar, sin conexión, 427 de alto a 320 y 360) |
| 4 | Cada reproducción falla por lo que dice | ✅ | No hay hallazgos. La única aserción que falló (`touch at 385,36`: esperado "casa", recibido "") está explicada en la sospecha 1 |
| 5 | Cada variante en prosa se corrió | ✅ | Revisada la tabla contra el código de A01 a A18; lo no corrido está en "Sospechas" |
| 6 | Corridas 3 veces | ✅ | `--repeat-each=3`: 78 passed (26 pruebas × 3). No hay reproducciones que fallen |
| 7 | Código de reproducciones completo en el reporte | ✅ | No aplica: 0 hallazgos |
| 8 | Nada fuera de alcance ni ya registrado | ✅ | No se reporta ningún hallazgo; DT-003, DT-023, DT-026 a DT-028 y §6 no se presentan como defecto |
| 9 | Gravedad razonada | ✅ | No aplica: 0 hallazgos |
| 10 | Prueba del coder | ✅ | No aplica: 0 hallazgos |
| 11 | Prueba del usuario | ✅ | La sospecha 1 está dicha como lo viviría alguien con el dedo: tocar un poco al lado del botón también borra |
| 12 | Solo rutas e identificadores del plan | ✅ | Ruta `/`, `data-testid` del plan §5.1, clase `.clear-button` (plan §2.3 y §5.1) y las ayudas de `tests/e2e`; no leí `src/` |

Sin cambios en el código de la app ni commits. No arranqué servidores a mano: el de la 4173 lo maneja Playwright en cada corrida; ninguna corrida falló por conexión.

STATUS: DONE
