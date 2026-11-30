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
