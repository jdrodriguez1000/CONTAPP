# Diseño de F-006
# Diseño de feature — VS-004
**Fecha:** 2026-11-30 · **Trabajo:** Diseño de feature

## Resumen
Diseñé el aviso para el niño (componente nuevo `Notice`). Es una tarjeta con borde lleno verde (amarillo en oscuro) que aparece **encima de las fichas**, sin empujar nada. Así, al irse, la pantalla queda idéntica (CA-39). Se ve 5 s, sin botón ni animación ni sonido. El foco y el teclado se quedan en el campo vacío. Propongo el lugar (recomiendo la opción A: pegado debajo del campo, sobre la primera fila de fichas) y el texto (recomiendo la frase del usuario tal cual). No hay colores nuevos; hay un token nuevo de tamaño (`--size-card-min-height`, 104 px).

## Archivos creados o modificados
- `_project/features/F-006.md` — sección 5 completa: boceto con medidas (5.1, 5.2), comparación A/B (5.3), 3 variantes del texto con el texto exacto letra por letra (5.4), aspecto y tokens (5.5), comportamiento (5.6), 6 estados (5.7), accesibilidad y lector de pantalla (5.8), componentes (5.9). `Aprobación del diseño: Pendiente`.
- `_project/design/F-006/mockup-a.html` — opción A (recomendada): variantes del texto a 390 y 320 px, estados 1 a 6 a 390 × 844 (teclado abierto y cerrado) y 320 × 568, claro y oscuro, línea de tiempo del reinicio y una sección **"Pruébalo"** para escribir y sentir los 5 s.
- `_project/design/F-006/mockup-b.html` — opción B (alternativa): el mismo contenido, con el aviso sobre la segunda fila y un ejemplo de su riesgo.
- `_project/design-system.md` — marcado "[VS-004, pendiente de aprobación]": token `--size-card-min-height` (§4, sale de las medidas fijas), componente `Notice` (§5), primer estado de alerta (§6), texto y forma de los mensajes para el niño (§8), accesibilidad del aviso (§9) e Historial (§10).

## Cómo revisar
- Abre `_project/design/F-006/mockup-a.html` en el navegador:
  - **Sección 0:** las 3 variantes del texto, al ancho real del aviso.
  - **Secciones 2 y 4:** el aviso con el teclado abierto, también mientras el niño sigue escribiendo "sol".
  - **Sección 6:** "antes" y "después" son idénticos.
  - **Sección 7 "Pruébalo":** escribe "casa" y luego "ç" (o pega "façade"). Mira si 5 s se sienten bien y prueba las variantes y el modo oscuro.
- Abre `mockup-b.html` y compara la sección 4. En B se ven Vocales y Consonantes mientras el niño escribe, pero el aviso queda lejos del campo y cerca del teclado.
- **Lo que no pude verificar:** no tengo navegador en esta sesión, así que no abrí las maquetas dentro del marco de 390 × 844. Las alturas de F-006 §5.2 salen de cálculo, partiendo de las medidas de la foto de F-003 §5.2. Revisé el HTML a mano. Lo confirman las capturas del lote (TC-098) y la foto del iPhone (TC-099). Si al abrirla algo se ve mal, avísame.

## Preguntas para el usuario
1. **Texto del mensaje** (F-006 §5.4):
   - **Variante 1 (recomiendo):** `¡Uy! Esa letra es de otro idioma. Escribe tu palabra otra vez 😊`. Es tu frase tal cual: primero qué pasó y después qué hacer, en positivo y sin culpar. "Escribe" es la misma palabra de la etiqueta del campo.
   - **Variante 2:** `¡Uy! Esa letra es de otro idioma. Vuelve a escribir tu palabra 😊`. Dice lo mismo con otro verbo.
   - **Variante 3:** `¡Uy! La “ç” es de otro idioma. Escribe tu palabra otra vez 😊`. Dice cuál letra fue. Es más didáctica, pero el texto cambia con cada letra y trae reglas nuevas (cuál letra mostrar al pegar, letras en dos piezas, casos raros que se ven como un signo extraño). No la recomiendo para VS-004; puede venir después.
2. **Dónde va el aviso** (F-006 §5.3):
   - **A (recomiendo):** debajo del campo, encima de Vocales y Consonantes. Se nota al instante y siempre se ve con el teclado abierto, con ≈ 140 px de margen.
   - **B:** encima de Números y Otros. Deja ver Vocales y Consonantes mientras el niño escribe, pero queda a ≈ 23 px del teclado. Si el campo crece a 3 líneas con el aviso a la vista, el aviso queda detrás del teclado.

   *Contra de A:* hasta 5 s no se ven los números de Vocales y Consonantes. Las letras pintadas del campo sí se ven.
3. **El emoji y el lector de pantalla** (F-006 §5.8): **recomiendo dejar que VoiceOver lo lea** (dirá algo como "cara sonriente con ojos sonrientes" al final), para que lo que se oye sea lo mismo que se ve (CA-42).
   - *Alternativa:* que el lector no lo diga. Es más corto de oír, pero el texto anunciado ya no sería igual al visible y habría que ajustar CA-42.

## Decisiones o lecciones propuestas
- **Decisión de diseño (al aprobarse):** "Aviso para el niño (VS-004, F-006): tarjeta `Notice` encima de las fichas (opción elegida), borde lleno `--color-primary`, fondo `--color-bg`, sin animación ni botón, 5 s (A-002); texto exacto aprobado; región de anuncio `role="status"` siempre presente y vacía sin aviso." — *Por qué:* fija el texto que comprueban las pruebas de rechazo (`engineering-proyecto.md`).
- **Token nuevo `--size-card-min-height` = 104 px.** `CountCard` pasa a usarlo sin cambiar su alto. — *Por qué:* la regla de `design-system.md` §4 dice que una medida fija usada en un segundo lugar se vuelve token.
- **Notas para el planner (no son decisiones):**
  - El aviso **no ocupa alto**: sugiero ponerlo dentro de `.field-box`, que ya tiene posición relativa, con `top: calc(100% + var(--space-3))`. Así baja solo si el campo crece.
  - Una región de anuncio con `display: none` mientras está vacía puede no anunciarse al llenarse en algunos lectores. Conviene que la región exista siempre sin dibujar nada (y decidirlo junto con `expectNoNotice`).
  - Con una segunda letra ajena, el lector debe decirlo otra vez sin que la pantalla parpadee (p. ej., vaciar la región y volverla a llenar).
  - El cambio de modo con el aviso a la vista (borde de `VS-004.md` §6) no pide nada al diseño, porque el aviso usa solo tokens. Puede que su prueba sea barata.
- **Sin animación de entrada a propósito:** así el borde "Reducir movimiento" de `VS-004.md` §6 queda **resuelto como "no aplica"**. Una entrada suave (aparecer poco a poco en ≈ 150 ms, apagada con Reducir movimiento) queda como **mejora futura** si en el iPhone el aviso se siente brusco.
- **Sugerencia fuera de alcance:** la variante 3 (decir cuál letra fue) como mejora futura, si al usuario le interesa para enseñar.

STATUS: BLOCKED — el usuario debe elegir el texto del mensaje (pregunta 1), el lugar del aviso (pregunta 2, A o B) y confirmar si VoiceOver lee el emoji (pregunta 3); en las tres dejo mi recomendación

# Respuestas del usuario
**Fecha:** 2026-11-30 — el usuario aceptó las tres recomendaciones.

| Pregunta | Respuesta | Queda en el diseño |
|---|---|---|
| 1 — Texto | Variante 1 | `¡Uy! Esa letra es de otro idioma. Escribe tu palabra otra vez 😊` (63 caracteres, el emoji cuenta como 1) |
| 2 — Lugar | Opción A | Debajo del campo, encima de Vocales y Consonantes; no ocupa alto y baja con el campo si crece |
| 3 — Emoji y VoiceOver | Sí lo lee | El lector anuncia una vez el texto visible completo, también el emoji |

## Cambios hechos
- **`_project/features/F-006.md` §5:**
  - nota de entrada con las 3 elecciones; la maqueta del diseño es `mockup-a.html`, y `mockup-b.html` queda solo como registro;
  - §5.1 y §5.2 sin la opción B (la tabla de medidas queda con una sola columna);
  - §5.3 dice el lugar elegido, el porqué, el costo aceptado y la opción B descartada;
  - §5.4 deja un solo texto exacto, con las variantes 2 y 3 como descartadas (la 3, posible mejora futura);
  - §5.8: el emoji se lee (elección del usuario);
  - se quitaron todas las marcas **[pregunta]**.
  - La línea `Aprobación del diseño: Pendiente` **no se tocó**.
- **`_project/design-system.md`:**
  - §5 `Notice` con un solo lugar (sin variantes A/B) y una sola maqueta;
  - §8 texto marcado como elegido por el usuario;
  - §9 emoji leído (elección del usuario);
  - §10, fila nueva en el Historial.
  - Las marcas "[VS-004, pendiente de aprobación]" **se mantienen**: se quitan cuando el Manager registre la aprobación del diseño.
- **`_project/design/F-006/mockup-a.html`:** etiqueta, título y encabezados dicen "elegida". La sección 0 (variantes) y el selector de "Pruébalo" se quedan como registro, con la nota "se construye SOLO la variante 1".
- **`_project/design/F-006/mockup-b.html`:** etiqueta "Opción B DESCARTADA · Solo registro: NO se construye". No cambia nada más.

## Para el Manager
- Registrar la decisión de diseño propuesta arriba ("Decisiones o lecciones propuestas") con estas elecciones.
- Al registrar la aprobación del diseño:
  - escribir la línea de aprobación en F-006 §5;
  - quitar las marcas "[VS-004, pendiente]" de `design-system.md` (me puedes pedir esa limpieza);
  - mover "Alto mínimo de la ficha" de las medidas fijas (§4) al token `--size-card-min-height`.

STATUS: DONE

# Limpieza tras la aprobación
**Fecha:** 2026-11-30 — el usuario aprobó el alcance y el diseño de VS-004; el Manager escribió la línea de aprobación en F-006.

## Cambios en `_project/design-system.md` (único archivo tocado)
- **Marcas "[VS-004, pendiente de aprobación]" quitadas** de §4 (token), §5 (`Notice`), §6 (estado de alerta), §8 (mensaje para el niño) y §9 (accesibilidad del aviso). En §5, la línea de "componentes que llegan después" dice ahora que el aviso tiene "diseño aprobado".
- **§4:** la fila "Alto mínimo de la ficha" (104 px) salió de "Medidas fijas aprobadas". El valor vive en el token `--size-card-min-height`, y la fila `CountCard` de §5 ya lo nombra en vez de "104 px".
- **§10:** fila nueva con la aprobación del 2026-11-30.
- **Sin cambiar a propósito:** las filas anteriores del Historial conservan su marca "[VS-004, pendiente]", porque son registro de lo que pasó (igual que las de VS-003).
- **Nota para el coder:** en `src/styles.css`, `.count` usa hoy `min-height: 104px`. Al construir `Notice` debe definir `--size-card-min-height: 104px` en `:root` y usarlo en `.count` y `.notice` (F-006 §5.9). Es parte del plan, no de esta limpieza.

STATUS: DONE

# Revisión visual — lote 2
**Fecha:** 2026-12-01 · **Trabajo:** Revisión visual · **Lote:** 2 (P-4 el mensaje, P-5 se va solo a los 5 s) · **Commit revisado:** 2c1b438

## Resumen
Las 22 capturas de F-006 coinciden con el diseño aprobado (F-006 §5, `mockup-a.html`): el texto es exacto, el aviso va debajo del campo y encima de la primera fila de fichas, y usa el borde lleno `--color-primary`, el fondo opaco `--color-bg`, las esquinas `--radius-card` y la letra de `--font-size-group` (20 px; 18 px a 320). Todo eso funciona igual en claro y en oscuro. No encontré **ningún bloqueante**. Dejo 1 pega menor (una palabra sola en la última línea a 320 px) y 1 sugerencia. Lo que asoma de "Vocales" y "Consonantes" debajo del aviso es **esperado, P-6** (alto mínimo de 104 px en el lote 3). Las 52 capturas de VS-003 no cambiaron fuera del aviso.

## Archivos revisados
- `_project/slices/VS-004/evidence/capturas/lote-2/` — las 22 `f006-estado-*` (estados 1, 3, 4, 5 y 6 a 390×844 y 320×568; estado 2 a 390×427; todos en claro y en oscuro).
- Capturas de VS-003 en `lote-2/`: comparé con sus gemelas de `lote-1/` las de `estado-2-teclado-pinguino-390x427-claro` y `estado-5-ocho-lineas-abajo-320x568-oscuro`. Son idénticas. En las 22 de F-006 también vi el estado vacío y el que tiene "casa" escrito, que son la base de VS-003. **Nota:** comparé a ojo solo una muestra de las 52, no las 52 píxel por píxel. Si el Manager quiere certeza total, conviene que haga una comparación automática de las imágenes (no es trabajo del designer).
- Lo que se ve del código, solo para la fila 5 (tokens): `src/styles.css` líneas 159–187 (`.notice`), `src/notice.ts` (texto) e `index.html:15` (`role="status" aria-atomic="true"`).

## Cómo revisar
- Pon una al lado de la otra `f006-estado-2-aviso-teclado-abierto-390x427-claro.png` y la sección 2 de `_project/design/F-006/mockup-a.html`: es el mismo lugar, el mismo borde y el mismo texto.
- Mira `f006-estado-3-aviso-teclado-cerrado-320x568-claro.png`: el mensaje ocupa 3 líneas y "vez 😊" queda sola en la tercera (pega menor 1).

## Esperado, P-6 (no son hallazgos)
- **Asoman "Vocales" y "Consonantes", y el borde punteado de la primera fila**, por debajo del aviso, en todas las capturas de los estados 2 a 5. El aviso mide hoy ≈ 70 px de alto a 390 y ≈ 88 px a 320, y le falta el alto mínimo `--size-card-min-height` (104 px). Llega en P-6.
- **La posición exacta** (12 px bajo el campo, el ancho de la cuadrícula) se mide en el lote 3. A ojo, el aviso empieza donde empezaba la primera fila de fichas (≈ 175 px) y tiene el mismo ancho que la cuadrícula (16 → 374 a 390; 16 → 304 a 320).

## Hallazgos
| # | Pantalla | Hallazgo | Severidad |
|---|---|---|---|
| 1 | Estados 3, 4 y 5 a 320×568, claro y oscuro (p. ej. `f006-estado-3-aviso-teclado-cerrado-320x568-claro.png`) | El mensaje se parte en 3 líneas: "¡Uy! Esa letra es de otro / idioma. Escribe tu palabra otra / vez 😊". "vez 😊" queda sola en la última línea, y el corte "otra / vez" separa una frase corta. El diseño (§5.2 y §5.4) dice que el texto se parte solo según el ancho, sin salto forzado, y que a 320 px ocupa 3 líneas, "a veces 4". **Esto coincide con lo aprobado**, así que no es bloqueante. Hay que verlo otra vez con SF Pro en el iPhone (TC-099), porque la letra de las capturas no es SF Pro y corta distinto. Si en el iPhone también queda una palabra sola, se puede mejorar con `text-wrap: balance` (reparte las líneas parejas), sin cambiar el texto ni las medidas. | Pega menor |
| 2 | `src/styles.css:168` | `.notice` usa `z-index: 1` (pone el aviso encima de las fichas). No es un color, un tamaño ni un espacio del sistema, así que no rompe la fila 5. Lo anoto para que, si algún día hay más capas apiladas, el orden se defina como token. Hoy no hace falta (PI-2). | Sugerencia |

## Matriz de la revisión (filas 1 a 7 de `design-system` §9, por estado, ancho y modo)
Leyenda: ✅ coincide · "P-6" = esperado, llega en el lote 3 · "—" = no aplica en ese estado.

| Estado (captura) | Ancho | Modo | 1 Estructura y orden | 2 Textos exactos | 3 Estado construido | 4 Formato de los conteos | 5 Tokens | 6 Accesibilidad | 7 Sin desbordes |
|---|---|---|---|---|---|---|---|---|---|
| 1 Sin aviso | 390×844 | claro | ✅ campo, fichas a 12 px, sin recuadro | ✅ textos de F-003 §5.6 | ✅ | ✅ 2/2/0/0 con "casa" | ✅ | ✅ región vacía, no dibuja nada | ✅ |
| 1 Sin aviso | 390×844 | oscuro | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 1 Sin aviso | 320×568 | claro | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 1 Sin aviso | 320×568 | oscuro | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 2 Aviso, teclado abierto | 390×427 | claro | ✅ campo vacío con foco (anillo doble), aviso debajo, Números y Otros en 0 a la vista · P-6 (asoma la 1.ª fila) | ✅ texto exacto, 2 líneas | ✅ | ✅ 0/0 a la vista | ✅ borde `--color-primary` verde, fondo `--color-bg` | ✅ letra oscura sobre blanco (16,7:1 aprobado); no es control | ✅ todo dentro de los 427 px, sobra margen abajo |
| 2 Aviso, teclado abierto | 390×427 | oscuro | ✅ · P-6 | ✅ | ✅ | ✅ | ✅ borde amarillo; fondo más oscuro que el de las fichas | ✅ 15,4:1 aprobado | ✅ |
| 3 Aviso, teclado cerrado | 390×844 | claro | ✅ campo sin foco (borde fino) · P-6 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 3 Aviso, teclado cerrado | 390×844 | oscuro | ✅ · P-6 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 3 Aviso, teclado cerrado | 320×568 | claro | ✅ · P-6 | ✅ 3 líneas (hallazgo 1) | ✅ | ✅ | ✅ letra de 18 px (`--font-size-group` a < 360) | ✅ | ✅ completo, sin desplazamiento horizontal |
| 3 Aviso, teclado cerrado | 320×568 | oscuro | ✅ · P-6 | ✅ (hallazgo 1) | ✅ | ✅ | ✅ | ✅ | ✅ |
| 4 Aviso y "sol" | 390×844 | claro | ✅ "sol" pintado (s y l azul, o rojo), aviso igual · P-6 | ✅ | ✅ | ✅ Números/Otros 0; Vocales y Consonantes tapadas (costo aceptado, §5.3) | ✅ colores de grupo de VS-003 | ✅ | ✅ |
| 4 Aviso y "sol" | 390×844 | oscuro | ✅ · P-6 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 4 Aviso y "sol" | 320×568 | claro | ✅ · P-6 | ✅ (hallazgo 1) | ✅ | ✅ | ✅ | ✅ | ✅ |
| 4 Aviso y "sol" | 320×568 | oscuro | ✅ · P-6 | ✅ (hallazgo 1) | ✅ | ✅ | ✅ | ✅ | ✅ |
| 5 Otra letra con el aviso | 390×844 | claro | ✅ "sol" borrado, **un solo** aviso en el mismo lugar · P-6 | ✅ | ✅ (que el tiempo vuelve a empezar no se ve en una captura: lo prueba TC-092) | ✅ | ✅ | ✅ | ✅ |
| 5 Otra letra con el aviso | 390×844 | oscuro | ✅ · P-6 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 5 Otra letra con el aviso | 320×568 | claro | ✅ · P-6 | ✅ (hallazgo 1) | ✅ | ✅ | ✅ | ✅ | ✅ |
| 5 Otra letra con el aviso | 320×568 | oscuro | ✅ · P-6 | ✅ (hallazgo 1) | ✅ | ✅ | ✅ | ✅ | ✅ |
| 6 Después de que se va | 390×844 | claro | ✅ idéntico a la app vacía: campo en el mismo alto, fichas en su lugar, sin rastro | ✅ | ✅ | ✅ 0/0/0/0 | ✅ | ✅ | ✅ |
| 6 Después de que se va | 390×844 | oscuro | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 6 Después de que se va | 320×568 | claro | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 6 Después de que se va | 320×568 | oscuro | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| VS-003 (muestra de las 52) | 390×427 y 320×568 | claro y oscuro | ✅ iguales a `lote-1/` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |

**Detalle de las filas 2, 5 y 6:**
- **Fila 2:** el texto de `src/notice.ts` es `\u{00A1}Uy! Esa letra es de otro idioma. Escribe tu palabra otra vez \u{1F60A}`, igual letra por letra a §5.4: "¡" de apertura, punto después de "idioma", espacio antes del emoji y sin punto final. Las capturas muestran lo mismo.
- **Fila 5:** `.notice` usa solo tokens (`--space-3`, `--space-2`, `--color-text`, `--color-bg`, `--color-primary`, `--border-width-input`, `--radius-card`, `--font-size-group`, `--font-weight-group`). Su alto de línea 1,3 está aprobado en `design-system.md` §3 y §4. No hay colores ni medidas sueltas. El `z-index: 1` es la sugerencia 2.
- **Fila 6:** no hay pares de colores nuevos; los contrastes son los aprobados en §5.5. "Nunca solo color" se cumple, porque el aviso es texto y además tiene borde lleno, distinto del punteado de las fichas. No hay zonas táctiles nuevas. La región existe siempre con `role="status"` y `aria-atomic="true"`, y está vacía cuando no hay aviso, como en §5.8. Sin animación (§5.6): no se ve ninguna en las capturas.

## Lo que la captura no puede mostrar (para el iPhone real, TC-099)
- **Cuántas líneas ocupa el mensaje con SF Pro**, a 390 y a 320. Las capturas usan otra letra (2 líneas a 390, 3 a 320). Hay que confirmar si "vez 😊" queda sola (hallazgo 1).
- **El cursor que parpadea** en el campo vacío con el teclado real abierto (CA-41). La captura muestra el foco, pero no el cursor.
- **Que el teclado real siga abierto** al aparecer el aviso, y que el aviso y la línea donde se escribe se vean sobre él.
- **Los 5 segundos contados a mano**, y que el tiempo vuelva a empezar con otra letra (estado 5).
- **Que VoiceOver diga el mensaje una sola vez**, con "cara sonriente con ojos sonrientes" al final.
- **Cómo se ve el emoji 😊 de Apple** dentro del recuadro, en claro y en oscuro.

## Preguntas para el usuario
- Ninguna en este lote. Si en el iPhone ves "vez 😊" sola en la última línea a 320 px y te molesta, mi recomendación es repartir las líneas parejas (hallazgo 1). No cambia el texto.

## Decisiones o lecciones propuestas
- **Lección propuesta:** al revisar un texto que se parte solo según el ancho, las capturas de Playwright en Windows no usan SF Pro y pueden cortar distinto que el iPhone. Por eso el número de líneas se describe con "puede" (L-071) y se confirma en la foto (L-010). — Pasó aquí: 2 líneas en la captura a 390, contra 3 estimadas con SF Pro.

## Autorrevisión
**Trabajo C — Rondas:** 1 · **Ronda 1:** 0 ❌

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | Revisé cada fila de la tabla de §9 (1 a 7) en cada estado, ancho y modo, y muestro la matriz completa | ✅ | Matriz de arriba: 22 capturas de F-006 × filas 1–7, más la muestra de VS-003 (con su nota de alcance) |
| 2 | Cada hallazgo cita la captura y lo que dice el diseño aprobado | ✅ | Hallazgo 1 → captura a 320 y F-006 §5.2/§5.4; hallazgo 2 → `styles.css:168` y la fila 5 de §9 |
| 3 | Ningún "Bloqueante" se basa en algo que no estaba en el diseño aprobado | ✅ | 0 bloqueantes. Lo que llega en P-6 quedó como "esperado, P-6" y no como hallazgo |
| 4 | Lo que la captura no puede mostrar quedó listado para el iPhone real | ✅ | Sección "Lo que la captura no puede mostrar": 6 puntos para TC-099 |

STATUS: DONE

# Revisión visual — lote 3
**Fecha:** 2026-12-01 · **Trabajo:** Revisión visual · **Lote:** 3 (P-6 alto mínimo del aviso, P-7 pageshow quita el aviso, P-8 pruebas publicadas) · **Commit revisado:** 1d87a99

## Resumen
Lo que quedó pendiente en el lote 2 ya está resuelto. El aviso **tapa completa la primera fila** (Vocales y Consonantes) en los estados 2 a 5, a 390 y a 320 px, en claro y en oscuro. Ya no asoma ningún nombre ni el borde punteado. El aviso tiene el mismo alto que una ficha (de ≈ 176 a ≈ 278 px, igual que la primera fila en el estado 1), y debajo quedan los 12 px de separación antes de Números y Otros, que siguen a la vista. A 320 px no se corta nada. El token nuevo coincide en el código y en `design-system.md` §4 y §5. **0 bloqueantes.** La pega menor del lote 2 ("vez 😊" sola en la 3.ª línea a 320) **sigue igual**: el alto mínimo no cambia cómo se parte el texto. P-7 no cambia lo que se ve.

## Archivos revisados
- `_project/slices/VS-004/evidence/capturas/lote-3/`: las 22 `f006-estado-*`, **todas** abiertas una por una (estados 1, 3, 4, 5 y 6 a 390×844 y 320×568, más el estado 2 a 390×427, en claro y en oscuro).
- Muestra de VS-003 en `lote-3/`: `estado-6-limite-100-320x568-oscuro`, que es la ficha más exigente porque lleva "Consonantes" y "40" a 320 px. La comparé con su gemela de `lote-2/` y son iguales. También revisé `estado-2-teclado-pinguino-390x427-claro`, que tiene las fichas del mismo alto que antes. **Nota:** es una muestra a ojo, no una comparación píxel por píxel de las 52. Sirve como evidencia porque `.count` pasó de `104px` a `var(--size-card-min-height)`, que vale lo mismo (104 px).
- Lo que se ve del código, solo para la fila 5 (tokens): `src/styles.css:29` (`--size-card-min-height: 104px` en `:root`), `:183–190` (`.notice:not(:empty)` con `min-height: var(--size-card-min-height)`) y `:206` (`.count` con el mismo token).
- `_project/design-system.md` §4, línea 74 (el token), y §5, líneas 102 (`CountCard`) y 105 (`Notice`, "alto mínimo `--size-card-min-height`"). `_project/features/F-006.md` §5, líneas 130, 132, 158 y 204.

## Cómo revisar
- Pon lado a lado `f006-estado-1-sin-aviso-390x844-claro.png` y `f006-estado-3-aviso-teclado-cerrado-390x844-claro.png`. El recuadro del aviso ocupa exactamente el lugar de la fila Vocales–Consonantes: empieza y termina a la misma altura.
- Abre `f006-estado-3-aviso-teclado-cerrado-320x568-claro.png`. El aviso está completo, con 3 líneas centradas de arriba a abajo, y "vez 😊" sigue sola en la 3.ª línea (pega menor 1).

## El token nuevo, comparado con lo documentado
| Dónde | Qué dice | ¿Coincide? |
|---|---|---|
| `src/styles.css:29` | `--size-card-min-height: 104px;` en `:root`, sin cambio en oscuro ni a < 360 px | ✅ |
| `design-system.md` §4, línea 74 | `--size-card-min-height` (VS-004), 104 px, alto mínimo de `CountCard` y de `Notice` | ✅ mismo nombre, valor y uso |
| `design-system.md` §5, `CountCard` (línea 102) y `Notice` (línea 105) | Los dos componentes nombran el token | ✅ `.count` (`styles.css:206`) y `.notice:not(:empty)` (`:185`) lo usan |
| F-006 §5, línea 158 | Alto mínimo de 104 px, el de una ficha, con `--size-card-min-height` | ✅ |
| Historial de `design-system.md` (línea 167) | La medida fija "Alto mínimo de la ficha" sale de la lista de §4 | ✅ ya no hay `104px` suelto fuera de `:root` |

## Hallazgos
| # | Pantalla | Hallazgo | Severidad |
|---|---|---|---|
| 1 | Estados 3, 4 y 5 a 320×568, claro y oscuro (p. ej. `f006-estado-3-aviso-teclado-cerrado-320x568-claro.png`, `f006-estado-5-otra-letra-con-el-aviso-320x568-oscuro.png`) | **Sigue del lote 2, sin cambios.** El mensaje se parte igual: "¡Uy! Esa letra es de otro / idioma. Escribe tu palabra otra / vez 😊". **El alto mínimo no cambia esto**, porque solo suma alto: el ancho del aviso y la letra son los mismos, así que el texto se corta en los mismos lugares. Lo único nuevo es que ahora las 3 líneas quedan centradas de arriba a abajo dentro de un recuadro de 104 px, con más aire arriba y abajo. Coincide con lo aprobado (F-006 §5, que admite 3 líneas, "a veces 4"). La solución sigue siendo la del lote 2: `text-wrap: balance` (reparte las líneas parejas), sin cambiar el texto ni las medidas. Se decide después de la foto con SF Pro (TC-099). | Pega menor |
| 2 | `src/styles.css:169` | `z-index: 1` en `.notice`. Es la misma sugerencia del lote 2 (antes en la línea 168). No cambia nada. | Sugerencia |

**Ya no es hallazgo:** "asoman 'Vocales' y 'Consonantes' y el borde punteado" (el "esperado, P-6" del lote 2) quedó resuelto en las 16 capturas de los estados 2 a 5.

**Margen ante el caso de 4 líneas (F-006 §5, línea 132):** con 4 líneas a 18 px y alto de línea de 1,3, el aviso mediría ≈ 4 × 23,4 + 16 de relleno + 4 de borde ≈ 114 px. Son ≈ 10 px más que la ficha, y cabrían dentro de los 12 px de separación con la segunda fila. Es decir, rozaría el borde de arriba de Números y Otros, o no llegaría a tocarlo. Coincide con lo aprobado ("tapa además ≈ 6 px… no cambia nada más"). Esto solo se puede confirmar en el iPhone.

## Matriz de la revisión (filas 1 a 7 de `design-system` §9, por estado, ancho y modo)
Leyenda: ✅ coincide · "—" = no aplica en ese estado.

| Estado (captura) | Ancho | Modo | 1 Estructura y orden | 2 Textos exactos | 3 Estado construido | 4 Formato de los conteos | 5 Tokens | 6 Accesibilidad | 7 Sin desbordes |
|---|---|---|---|---|---|---|---|---|---|
| 1 Sin aviso | 390×844 | claro | ✅ "casa", 1.ª fila de ≈ 176 a ≈ 278 (la referencia del alto) | ✅ | ✅ | ✅ 2/2/0/0 | ✅ | ✅ región vacía, no dibuja nada | ✅ |
| 1 Sin aviso | 390×844 | oscuro | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 1 Sin aviso | 320×568 | claro | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ "Consonantes" cabe |
| 1 Sin aviso | 320×568 | oscuro | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 2 Aviso, teclado abierto | 390×427 | claro | ✅ campo con foco; el aviso **tapa la 1.ª fila completa**; Números y Otros a 12 px debajo | ✅ 2 líneas | ✅ | ✅ 0/0 a la vista | ✅ borde `--color-primary`, fondo `--color-bg`, alto `--size-card-min-height` | ✅ 16,7:1 aprobado | ✅ todo dentro de los 427 px |
| 2 Aviso, teclado abierto | 390×427 | oscuro | ✅ tapa completa | ✅ | ✅ | ✅ | ✅ | ✅ 15,4:1 aprobado | ✅ |
| 3 Aviso, teclado cerrado | 390×844 | claro | ✅ tapa completa, mismo alto que la fila | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 3 Aviso, teclado cerrado | 390×844 | oscuro | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 3 Aviso, teclado cerrado | 320×568 | claro | ✅ tapa completa; 3 líneas centradas | ✅ (hallazgo 1) | ✅ | ✅ | ✅ letra de 18 px | ✅ | ✅ completo, sin desplazamiento horizontal |
| 3 Aviso, teclado cerrado | 320×568 | oscuro | ✅ | ✅ (hallazgo 1) | ✅ | ✅ | ✅ | ✅ | ✅ |
| 4 Aviso y "sol" | 390×844 | claro | ✅ "sol" pintado; tapa completa | ✅ | ✅ | ✅ Números/Otros 0; Vocales y Consonantes tapadas (costo aceptado, §5.3) | ✅ | ✅ | ✅ |
| 4 Aviso y "sol" | 390×844 | oscuro | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 4 Aviso y "sol" | 320×568 | claro | ✅ | ✅ (hallazgo 1) | ✅ | ✅ | ✅ | ✅ | ✅ |
| 4 Aviso y "sol" | 320×568 | oscuro | ✅ | ✅ (hallazgo 1) | ✅ | ✅ | ✅ | ✅ | ✅ |
| 5 Otra letra con el aviso | 390×844 | claro | ✅ "sol" borrado, **un solo** aviso; tapa completa | ✅ | ✅ (que el tiempo vuelve a empezar no se ve en una captura: lo prueba TC-092) | ✅ | ✅ | ✅ | ✅ |
| 5 Otra letra con el aviso | 390×844 | oscuro | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 5 Otra letra con el aviso | 320×568 | claro | ✅ | ✅ (hallazgo 1) | ✅ | ✅ | ✅ | ✅ | ✅ |
| 5 Otra letra con el aviso | 320×568 | oscuro | ✅ | ✅ (hallazgo 1) | ✅ | ✅ | ✅ | ✅ | ✅ |
| 6 Después de que se va | 390×844 | claro | ✅ idéntico a la app vacía; el alto mínimo no deja ningún hueco | ✅ | ✅ | ✅ 0/0/0/0 | ✅ | ✅ | ✅ |
| 6 Después de que se va | 390×844 | oscuro | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 6 Después de que se va | 320×568 | claro | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 6 Después de que se va | 320×568 | oscuro | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| VS-003 (muestra: límite de 100 a 320 oscuro, pingüino a 390×427 claro) | 320×568 y 390×427 | oscuro y claro | ✅ iguales a `lote-2/` | ✅ | ✅ | ✅ 35/40/3/3 y 4/4/0/0 | ✅ `.count` con el token, mismo alto | ✅ | ✅ |

**Detalle de las filas 5 y 6:**
- **Fila 5:** el único cambio visual del lote es `min-height: var(--size-card-min-height)` en `.notice:not(:empty)`, y en `.count` el mismo token reemplaza al `104px` suelto. No hay colores, tamaños ni espacios sueltos nuevos. Como `.notice:not(:empty)` es la única regla que lleva el alto mínimo, la región vacía sigue sin dibujar nada, como se ve en el estado 6.
- **Fila 6:** no hay pares de colores nuevos ni controles nuevos. El texto queda centrado de arriba a abajo (`display: flex; align-items: center`) y no se corta en ningún estado.

## Lo que la captura no puede mostrar (para el iPhone real, TC-099)
- **Cuántas líneas ocupa el mensaje con SF Pro** a 390 y a 320, y si "vez 😊" queda sola (hallazgo 1). Si salen 4 líneas a 320, hay que ver que el aviso apenas roce el borde de arriba de Números y Otros, o no lo toque.
- **Que el aviso tape completa la primera fila también en el iPhone**: allí el alto de la ficha puede cambiar un poco por la letra.
- **Que al volver a la app** (P-7, `pageshow`) no quede un aviso viejo en pantalla. Se ve saliendo de Safari y volviendo.
- Siguen vigentes los puntos del lote 2: el cursor que parpadea, el teclado real abierto, los 5 s contados a mano, VoiceOver lo dice una vez y el emoji 😊 de Apple.

## Preguntas para el usuario
- Ninguna en este lote. Lo de "vez 😊" se decide con la foto del iPhone (igual que en el lote 2).

## Decisiones o lecciones propuestas
- **Lección propuesta (acierto):** volver token una medida que comparten dos componentes (el alto de la ficha y el del aviso) garantiza que tapen exactamente lo mismo, y se comprueba con dos capturas lado a lado (estado 1 contra estado 3). — Pasó aquí: el borde de arriba y el de abajo coinciden en las 16 capturas con aviso.

## Autorrevisión
**Trabajo C — Rondas:** 1 · **Ronda 1:** 0 ❌

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | Revisé cada fila de la tabla de §9 (1 a 7) en cada estado, ancho y modo, y muestro la matriz completa | ✅ | Matriz de arriba: las 22 capturas de F-006 abiertas una por una × filas 1–7, más la muestra de VS-003 (con su nota de alcance) |
| 2 | Cada hallazgo cita la captura y lo que dice el diseño aprobado | ✅ | Hallazgo 1 → capturas a 320 y F-006 §5 (líneas 130–132); hallazgo 2 → `styles.css:169` y la fila 5 de §9; token → tabla "El token nuevo, comparado con lo documentado" |
| 3 | Ningún "Bloqueante" se basa en algo que no estaba en el diseño aprobado | ✅ | 0 bloqueantes. La pega 1 coincide con lo aprobado y queda como pega menor |
| 4 | Lo que la captura no puede mostrar quedó listado para el iPhone real | ✅ | Sección "Lo que la captura no puede mostrar": 3 puntos nuevos más los 6 del lote 2, para TC-099 |

STATUS: DONE
