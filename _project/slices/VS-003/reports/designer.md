# VS-003 — Diseño de F-004
**Fecha:** 2026-11-29 · **Trabajo:** Diseño de feature (B)

## Resumen
Cada carácter que se cuenta se pinta en el propio campo con el token de su grupo. Los emojis conservan sus colores y los espacios no llevan nada. **Pintar solo cambia el color de la letra**, así que la disposición de F-003 no cambia (CA-30) y no hay pregunta sobre ella. Lo único nuevo que se ve es el **cursor en `--color-text`**, en vez del azul del iPhone, que se confunde con el azul de Consonantes. El anillo de foco y la selección del iPhone se quedan como están. Sin tokens nuevos y sin textos nuevos. Los 4 colores pasan 4,5:1 sobre el fondo del campo en los dos modos (recalculado). Con texto seleccionado, el contraste estimado baja a 3,9–4,4:1 en cinco casos (pregunta 3).

## Archivos creados o modificados
- `_project/design/F-004/mockup.html` — maqueta nueva:
  - muestrario de las palabras de clase pintadas, en claro y en oscuro;
  - estados 1 a 8 a 390 × 844 y a 320 × 568, en claro y en oscuro;
  - el campo del estado 5 se puede desplazar;
  - el estado 8 tiene un botón que cambia de modo sin recargar;
  - vista de cerca del cursor (el de hoy y el propuesto), del foco y de la selección.
- `_project/features/F-004.md` — **solo §5**: la línea "Aprobación del diseño: Pendiente" y las subsecciones 5.1 a 5.11. Se conserva la lista de necesidades del architect.
- `_project/design-system.md` — agregados marcados "[VS-003, pendiente de aprobación]", sin borrar nada:
  - §1: excepción del principio 4 (a la espera de la decisión del Manager);
  - §2: contraste recalculado, cursor y letra a medio componer en `--color-text`;
  - §3: Andika tampoco entra en VS-003;
  - §5: variante "con letras pintadas" de `TextField`;
  - §9: accesibilidad de las letras pintadas;
  - §10: fila del Historial.

## Cómo revisar
- Abre `_project/design/F-004/mockup.html` en el navegador (doble clic).
  - **Sección 0 (muestrario):** confirma, como experto, que cada letra de "pingüino", "Ñandú", "chorro", "rey", "a1b2", "¿?¡!" y las demás queda en su grupo.
  - **Estado 4:** cómo se ve una letra a medio componer.
  - **Estado 5:** desplaza el campo con la rueda del ratón y comprueba que los colores no se corren.
  - **Estado 8:** toca "Cambiar modo".
  - **Sección 9:** compara el cursor azul de hoy con el propuesto.
- En el computador la letra no es la del iPhone, así que las líneas pueden partirse en otro lugar. Para ver los colores y la estructura sirve igual.

## Preguntas para el usuario
1. **1️⃣ se ve con sus propios colores en el iPhone, no en morado.** El iPhone dibuja 1️⃣ como un emoji a color (una tecla azul), y a un emoji no le llega el color de la letra. F-004 §2, §4 (C-015) y TC-069/TC-071 lo ponen en `--color-other`.
   - **Recomiendo** la regla "lo que el iPhone dibuja como emoji conserva sus colores, aunque sea 1️⃣". Sigue sumando 1 en Otros, como los demás emojis.
   - **Contra:** el architect tiene que ajustar §2, §4 y TC-069/TC-071. La prueba de color de 1️⃣ deja de mirar el morado.
   - **Suposición:** en Safari del iPhone, 1️⃣ (con su selector de emoji) siempre se dibuja como emoji. Se confirma con una foto en TC-082. Puede pasar lo mismo con ©, ® o ™ si se pegan con el selector de emoji; sin selector se ven como letra y van en morado.
   - Toca secciones del architect: lo reporto y no lo cambio.
2. **Cursor en `--color-text` en vez del azul del iPhone.**
   - **Recomiendo** sí: junto a una "l" o una "t" azules, el cursor azul parece otra consonante (sección 9 de la maqueta).
   - **Contra:** se aparta del aspecto normal del iPhone. Además, en Safari del iPhone, `caret-color` podría teñir también el resaltado y las agarraderas de la selección.
   - **Suposición:** el iPhone respeta `caret-color` en el campo. Se confirma con una foto de una selección en TC-082.
3. **Contraste con texto seleccionado.** Con el resaltado del iPhone (estimado), cinco valores quedan entre 3,9 y 4,4:1: vocal en claro y en oscuro, consonante y número en claro, otro en oscuro. Eso está por debajo de la regla de 4,5 del proyecto y por encima de los 3:1 de WCAG para letra grande (la del campo, 24 px y peso 600, cuenta como grande).
   - **Recomiendo** dejar el resaltado del iPhone. Es un estado de un momento y no cambia los colores de los grupos.
   - **Contra:** no cumple, en ese momento, la regla de 4,5 que el proyecto se puso.
   - **Alternativa:** un color de selección propio, que pide un token nuevo `--color-selection` y `::selection`. Su contra es que Safari del iPhone puede no respetarlo en los campos y que cambia el aspecto normal.
   - **Suposición:** el resaltado del iPhone es azul con ≈ 20 % de opacidad en claro y ≈ 30 % en oscuro. Si la foto muestra que se lee mal, va al borde que espera "Texto seleccionado" (`VS-003.md` §6).

## Para el architect y el Manager (no los decido yo)
- **TC-082:** propongo agregar a la lista de fotos "seleccionar una palabra pintada, en claro y en oscuro" y "1️⃣ escrito". Así se resuelven las suposiciones de las preguntas 1 a 3.
- **TC-079:** el contraste se mide sin selección, porque el resaltado lo pone el iPhone y no se puede leer en la página.
- **Glosario (project-context §2):** propongo el término "Letra pintada (carácter del texto en el color de su grupo) → `char--<grupo>` (CSS)", si el planner mantiene esos nombres.

## Decisiones o lecciones propuestas
- **Decisión:** excepción al principio 4 de `design-system.md` §1 solo para las letras del campo (ya pedida en F-004 §8; el texto propuesto está en `design-system.md` §1). Así queda registrado por qué el campo usa solo color.
- **Decisión (si el usuario aprueba la pregunta 2):** el cursor del campo va en `--color-text` (`caret-color`). Evita que el cursor se lea como una consonante.
- **Lección:** antes de pintar texto con colores de grupo, revisar los colores que pone el sistema encima (cursor, selección, emojis que el sistema dibuja a color). El azul del cursor del iPhone chocaba con un color de grupo y nadie lo había listado.

STATUS: DONE

# VS-003 — Respuestas aplicadas
**Fecha:** 2026-11-29 · **Trabajo:** Diseño de feature (B), ajuste tras las respuestas del usuario

## Resumen
Apliqué las 3 respuestas del usuario (las 3 aprobadas como las recomendé) a F-004 §5, a la maqueta y a `design-system.md`. Cada cambio queda marcado como aprobado por el usuario el 2026-11-29. La excepción del principio 4 sigue pendiente de la decisión del Manager. La línea "Aprobación del diseño: Pendiente" no cambia.

## Archivos creados o modificados
- `_project/features/F-004.md` — **solo §5**:
  - 5.2: la fila de emojis incluye todo lo que el iPhone dibuja como emoji (1️⃣, y ©, ®, ™ con selector), y la nota de 1️⃣ pasa a aprobada (el architect ajusta §2, §4 y TC-069/TC-071);
  - 5.3: cursor en `--color-text` y selección del iPhone, aprobados;
  - 5.5 y 5.10: se deja el resaltado del iPhone; si la foto muestra que se lee mal, pasa al borde "Texto seleccionado";
  - 5.11: lista de qué está aprobado, qué espera la aprobación del diseño y qué espera la decisión del Manager.
- `_project/design/F-004/mockup.html`:
  - el encabezado marca como aprobados el cursor, la selección y los emojis (se agrega 1️⃣ al ejemplo);
  - el aviso de contraste pasa a decisión tomada;
  - la nota de 1️⃣ en el muestrario y la vista de cerca ("APROBADO: cursor en --color-text") quedan actualizadas;
  - el comentario de `caret-color` en el CSS dice "aprobado".
- `_project/design-system.md`:
  - §2: lista de lo aprobado (cursor, selección, emojis);
  - §5: fila de `TextField` con los emojis y el `caret-color` aprobados;
  - §9: cursor aprobado;
  - §10: fila nueva en el Historial.
  - Siguen marcados como pendientes: la excepción del principio 4 (§1, §9) y la variante de `TextField` con el contraste recalculado (a la espera de la aprobación del diseño).

## Cómo revisar
- Abre `_project/design/F-004/mockup.html`. Mira el encabezado (fila de emojis y nota de selección), la nota de 1️⃣ en el muestrario (sección 0) y la sección 9 (cursor aprobado). Nada más cambió.

## Preguntas para el usuario
- Ninguna nueva. Falta la aprobación del diseño de F-004 §5 completa.

## Decisiones o lecciones propuestas
- **Decisión:** cursor del campo en `--color-text` (`caret-color`); selección con el resaltado del iPhone; lo que el iPhone dibuja como emoji conserva sus colores y suma en Otros. Todo aprobado por el usuario el 2026-11-29 y listo para que lo registre el Manager.
- **Pendiente para el architect** (no lo toco): ajustar F-004 §2, §4 (C-015) y TC-069/TC-071 para 1️⃣; y, si lo acepta, sumar a TC-082 las fotos de una palabra pintada seleccionada y de 1️⃣.

STATUS: DONE

# Lote 2 — Revisión visual — VS-003
**Fecha:** 2026-11-30 · **Trabajo:** Revisión visual · **Commit revisado:** 9a08589 (CI 46437659454 en verde)

## Resumen
Revisé las 28 capturas del lote 2 (P-3, letras pintadas) contra F-004 §5, `_project/design/F-004/mockup.html` y `_project/design-system.md`. **No encontré ningún hallazgo bloqueante ni menor.** Cada letra tiene el color de su grupo en claro y en oscuro, el emoji conserva sus colores, los espacios quedan sin color, los conteos coinciden con las letras pintadas y el campo y las fichas quedan donde estaban en VS-002. Hay 3 hallazgos "Para después": se confirman con las fotos del iPhone o con las capturas del lote 3.

## Archivos creados o modificados
- `_project/slices/VS-003/reports/designer.md` — esta sección, agregada al final.

## Cómo revisar
- Carpeta `_project/slices/VS-003/evidence/capturas/lote-2/`. Pon una al lado de la otra `estado-3-con-texto-390x844-claro.png` y `estado-3-con-texto-390x844-oscuro.png`: es el ejemplo del diseño ("¡Hola, 2026! 😀", con 2 / 2 / 4 / 4).
- Para el teclado: `estado-2b-teclado-frase-50-390x427-claro.png`. Las 4 fichas terminan arriba del borde de abajo de la imagen, que es donde empezaría el teclado.

## Qué revisé (fila por fila, design-system §9)
| # | Qué se compara | Resultado | Capturas |
|---|---|---|---|
| 1 | Estructura y orden | ✓ Título → etiqueta → campo → cuadrícula de 2 × 2 (Vocales, Consonantes / Números, Otros), igual que en VS-002. No aparece ninguna vista aparte con el texto ni un texto repetido | Las 28 |
| 2 | Textos exactos | ✓ Solo `Contapp`, `Escribe una palabra o frase`, `Vocales`, `Consonantes`, `Números`, `Otros` y los números. No hay leyenda de colores, ayuda ni aviso (CA-19) | Las 28 |
| 3 | Estados del lote | ✓ Están los estados 1, 2 (con "pingüino" y con la frase de 50), 3, 6 y 7 ("ç" con "casa"). El 4 y el 5, el "faade" del 7 y el 8 son de los lotes 3 y 4 (plan §4). En el estado 6, la captura muestra la parte de arriba del campo, sin desplazar, como se acordó (el desplazamiento es de P-5) | Ver abajo |
| 4 | Color de cada carácter y conteos | ✓ Revisé letra por letra los textos de ejemplo:<br>• "pingüino": p n g n en azul; i ü i o en rojo → 4 / 4 / 0 / 0.<br>• Frase de 50: la "y" en azul (C-003) y el "." en morado → 17 / 20 / 0 / 1.<br>• "¡Hola, 2026! 😀": ¡ , ! en morado; H l en azul; o a en rojo; 2 0 2 6 en naranja; el emoji con sus colores, sin morado → 2 / 2 / 4 / 4.<br>• Texto de 100: ñ en azul (C-002); ó en rojo (C-001); 7 2 5 en naranja; . ¡ ! en morado → 35 / 40 / 3 / 3.<br>• "casa" tras intentar "ç": igual, sin aviso → 2 / 2 / 0 / 0.<br>En todos, los espacios quedan sin color ni marca. El rojo de cada letra es el mismo del número de Vocales, y lo mismo pasa con los otros 3 colores | estados 2, 2b, 3, 6 y 7 |
| 5 | Tokens | ✓ Los colores coinciden a simple vista con los 4 tokens de grupo de cada modo. Fondo, borde, esquinas, anillo de foco (3 px en `--color-focus`, separado del campo) y fichas sin cambios. El valor exacto de cada color lo mide TC-079 en las pruebas | Las 28 |
| 6 | Accesibilidad | ✓ Anillo de foco visible en los estados con el campo activo (2, 2b, 7). El contraste lo mide TC-079 en verde. El "solo color" de las letras del campo es la excepción aprobada (D-027); las fichas siguen con nombre e imagen. **No se puede revisar en las capturas:** el color del cursor (`--color-text`), porque Playwright oculta el cursor al tomarlas. Lo cubre la prueba del `caret-color` del plan §5 y la foto TC-082 | estados 2, 2b y 7 |
| 7 | Anchos, sin desbordes | ✓ A 390 y a 320 px no hay desplazamiento horizontal. "Consonantes" cabe en su ficha a 320 px. El campo mide lo mismo que en VS-002: ≈ 80 px vacío y con 1 o 2 líneas, y ≈ 175 px con 5 líneas. Pintar no cambió el alto ni los espacios (CA-30). Con el teclado (390 × 427), las 4 fichas terminan a ≈ 395 px, con margen (CA-30, TC-081) | Las 28 |
| 8 | Detalles finos | Ver los hallazgos "Para después" | — |

**Alineación de las letras:** no se ven letras dobles, sombras ni colores corridos respecto de su letra, ni siquiera en las 5 líneas del estado 6 a 320 px ni en el emoji (riesgo R-3 del plan). El `font-kerning: none` aprobado el 2026-11-30 no se nota a simple vista: los espacios entre letras se ven parejos ("Mateo", "cuentos", "camita"). Lo que cuenta en el iPhone es la foto (riesgo R-1).

## Hallazgos
| # | Pantalla | Hallazgo | Severidad |
|---|---|---|---|
| 1 | Estado 6, 320 px (`estado-6-limite-100-320x568-claro.png` / `-oscuro.png`) | El diseño (F-004 §5.7) dice que a 320 px el texto de 100 "pasa de 5 líneas y se desplaza". En la captura (WebKit de Windows, con otra letra) cabe justo en 5 líneas y no se desplaza. No es un error de la construcción: depende del ancho de la letra (L-010). Con SF Pro, en el iPhone, lo más probable es que pase a 6 líneas. Se confirma con la captura del estado 6 desplazado del lote 3 (P-5), o con una foto si el usuario tiene un celular de 320 px | Para después |
| 2 | Modo oscuro, todas (p. ej. `estado-2-pinguino-390x844-oscuro.png` frente a `-claro.png`) | En oscuro, las letras del campo **se ven** un poco más delgadas que en claro. Lo más seguro es que sea por cómo Windows dibuja una letra clara sobre un fondo oscuro, porque la prueba de geometría compartida exige `font-weight: 600` en el campo y en la capa (plan §5). Pido que la foto de TC-082 en oscuro lo confirme: las letras deben verse tan gruesas como en claro | Para después |
| 3 | Estado 3 (`estado-3-con-texto-*.png`) | El emoji se ve con la cara de Windows (la forma del iPhone es otra, como se avisó). Se ve con sus colores, sin morado, y ocupa un lugar. Falta confirmar en el iPhone que no se dibuja dos veces ni corrido (R-3). Lo cubren la foto de "¡Hola, 2026! 😀" de la comprobación temprana (plan §2.5) y TC-082 | Para después |

**Bloqueantes: 0 · Menores: 0 · Para después: 3.**

## Lo que no revisé (y quién lo cubre)
- **Las 3 fotos del usuario en el iPhone** (plan §2.5): son aparte. Son las que de verdad dicen si los colores quedan sobre su letra con SF Pro y con el relleno de Safari (riesgo R-1). Esta revisión no las reemplaza. Cuando lleguen, puedo revisarlas con los mismos criterios.
- **Color del cursor:** no aparece en las capturas (ver la fila 6).
- **Estados 4, 5 y 8 y el "faade" del estado 7:** son de los lotes 3 y 4.

## Preguntas para el usuario
- Ninguna. Recomiendo seguir con las 3 fotos del iPhone (plan §2.5) antes del lote 3, como dice el plan. Al tomarlas, mira además que las letras en modo oscuro se vean tan gruesas como en claro (hallazgo 2).

## Decisiones o lecciones propuestas
- **Lección propuesta (pruebas visuales):** Playwright oculta el cursor en las capturas, así que el color del cursor no se puede revisar en ellas. Cuando el diseño fija algo del cursor, se respalda con una prueba del estilo calculado (`caret-color`) y con una foto del dispositivo, no con capturas. Por qué: evita que el designer dé por revisado algo que la captura no muestra.

STATUS: DONE

# Lote 3 — Revisión visual — VS-003
**Fecha:** 2026-11-30 · **Trabajo:** Revisión visual · **Commit revisado:** b30c380 (CI 46448587807 en verde: 461 unitarias, 295 E2E)

## Resumen
Revisé lo que cambió desde el lote 2: los estados nuevos 4a, 4b y 4c (letra a medio componer), 5 (8 líneas: arriba, en medio y abajo) y 7b (pegar "façade"). Son 28 capturas a 390 × 844 y a 320 × 568, en claro y en oscuro. Comparé contra F-004 §5, `_project/design/F-004/mockup.html` y `_project/design-system.md`. También confirmé que las 28 capturas de antes no cambiaron. **Bloqueantes: 0 · Menores: 0 · Para después: 2.** Los hallazgos 2 y 3 del lote 2 quedan cerrados con las fotos del iPhone. El hallazgo 1 queda reducido a una precisión de redacción.

## Archivos creados o modificados
- `_project/slices/VS-003/reports/designer.md`: esta sección, agregada al final.

## Cómo revisar
- Carpeta `_project/slices/VS-003/evidence/capturas/lote-3/`.
- **Letra a medio componer:** pon en fila `estado-4a-manteniendo-la-u-390x844-claro.png`, `estado-4b-letra-en-espera-…` y `estado-4c-entra-la-u-…`. Se ve "ping" con Vocales 1, luego "ping¨" con la "¨" en el color normal del texto y Vocales 1, y al final "pingü" con la "ü" en rojo y Vocales 2.
- **Más de 5 líneas:** compara `estado-5-ocho-lineas-arriba-…`, `-medio-…` y `-abajo-…`. El campo no crece y el texto se mueve por dentro. Las letras cortadas arriba y abajo conservan su color.

## Qué revisé (fila por fila, design-system §9)
| # | Qué se compara | Resultado | Capturas |
|---|---|---|---|
| 1 | Estructura y orden | ✓ Título → etiqueta → campo → cuadrícula de 2 × 2, igual que en el lote 2. En el estado 5 el campo se queda en 5 líneas (≈ 175 px) y las fichas no se mueven | Las 28 nuevas |
| 2 | Textos exactos | ✓ Solo los textos aprobados (CA-19). La letra en espera, el desplazamiento y el rechazo de la "ç" no muestran ningún aviso ni texto nuevo | Las 28 nuevas |
| 3 | Estados del lote | ✓ Están el 4 (sus tres momentos), el 5 (arriba, en medio y abajo escribiendo) y el 7 con "façade". El estado 8 (cambio de modo) es del lote 4 | 4a, 4b, 4c, 5, 7b |
| 4 | Color de cada carácter y conteos | ✓ Revisé letra por letra:<br>• **4a:** "ping": p n g azules, i roja → 1 / 3 / 0 / 0. No aparece nada nuevo, como en el iPhone (F-004 §5.4).<br>• **4b:** "ping¨": la "¨" en espera va en `--color-text` (casi negra en claro, casi blanca en oscuro), sin color de grupo y sin sumar en Otros → 1 / 3 / 0 / 0 (CA-33).<br>• **4c:** "pingü": la "ü" en rojo y Vocales en 2 en la misma captura → 2 / 3 / 0 / 0.<br>• **5:** "mamá / papá / 1, 2, 3 / sol / luna / ¡hola! / niño / 😀 fin": á, ñ, ¡ ! y las comas, cada una en su grupo; el emoji con sus colores → 12 / 14 / 3 / 5 (lo conté a mano y coincide).<br>• **7b:** "faade": f d azules, a a e rojas → 3 / 2 / 0 / 0 (C-016).<br>Los espacios y saltos de línea quedan sin color | 4a, 4b, 4c, 5, 7b |
| 5 | Tokens | ✓ Los 4 colores de grupo y `--color-text` coinciden a simple vista con los de cada modo. El anillo de foco aparece donde el campo está activo (4a a 4c, 5 abajo y 7b) y no aparece donde el campo está sin foco (5 arriba y en medio) | Las 28 nuevas |
| 6 | Accesibilidad | ✓ Foco visible. La "¨" en espera se distingue de las letras pintadas porque no tiene color de grupo, que es lo que pide el diseño. El "solo color" es la excepción aprobada (D-027). El cursor no sale en las capturas (lección del lote 2), pero la foto 4 del iPhone lo muestra en `--color-text` (blanco en oscuro), no en el azul del iPhone | 4b; foto `4-modo-oscuro.jpeg` |
| 7 | Anchos, sin desbordes | ✓ Sin desplazamiento horizontal a 390 ni a 320 px. En el estado 5, el campo mide lo mismo en los dos anchos. En "abajo", la última línea ("😀 fin") se ve completa y pintada, con su margen de abajo (CA-34) | 5 abajo |
| 8 | Detalles finos | Ver los hallazgos | — |

**Alineación de las letras al desplazar (CA-34, riesgo R-3):** en "en medio", la línea de arriba ("papá") y la de abajo ("niño") quedan cortadas por el borde. Lo que se ve de cada letra conserva su color y ningún color se sale de su letra. Lo mismo pasa en claro, en oscuro y en los dos anchos. No hay letras dobles ni sombras. Antes, en las capturas rojas del tester, la capa se quedaba atrás hasta 116 px. Ya no se ve nada de eso.

**Sin cambios frente al lote 2:** comparé lado a lado las capturas de los estados 2b con teclado (390 × 427) y 6 a 320 px de los dos lotes, y son iguales. En las capturas de los estados 1, 2, 3, 6 y 7, el texto, los colores, los conteos, la altura del campo y la posición de las fichas son los mismos del lote 2. Con el teclado, las 4 fichas siguen terminando a ≈ 395 px (CA-30). Las capturas se tomaron antes del commit b30c380, pero ese commit solo cambió pruebas, así que no afecta lo que se ve.

## Hallazgos del lote 2, cerrados
| # (lote 2) | Hallazgo | Cómo se cierra |
|---|---|---|
| 2 | Letras más delgadas en oscuro | Cerrado. En la foto `4-modo-oscuro.jpeg` del iPhone, las letras se ven tan gruesas como en claro. Era cosa de cómo dibuja Windows |
| 3 | Emoji: falta confirmar en el iPhone | Cerrado. En la foto `1-hola-2026-emoji.jpeg`, el emoji sale una sola vez, con sus colores, sin morado y en su lugar, con 2 / 2 / 4 / 4 |
| 1 | 100 caracteres a 320 px | Lo que importa está resuelto: el estado 5 muestra que, cuando el texto pasa de 5 líneas a 320 px, el campo se desplaza y los colores lo siguen. Si los 100 llegan a 6 líneas depende del ancho de la letra, no de la app. Queda solo una precisión de redacción (hallazgo 1 de abajo) |

## Hallazgos
| # | Pantalla | Hallazgo | Severidad |
|---|---|---|---|
| 1 | Estado 6, 320 px (`estado-6-limite-100-320x568-claro.png`) | F-004 §5.7 (fila 6) y la maqueta dicen que a 320 px el texto de 100 "pasa de 5 líneas y se desplaza". Eso depende de la letra del celular: aquí cabe justo en 5. Si cabe o no, la app se comporta bien, como muestra el estado 5. **Propongo** cambiar la frase a "puede pasar de 5 líneas; si pasa, se desplaza como en el estado 5". Así nadie lo toma como un error. Como el diseño está aprobado, el cambio necesita el visto bueno del usuario; no lo hice | Para después |
| 2 | Estados 4a y 4b (las 8 capturas) | La composición es simulada: no salen la burbuja del teclado (ü ú ù û ū) ni el subrayado que el sistema pone a la letra en espera. No es un error de la app: según el diseño, esas marcas son del sistema y la app no las dibuja ni las quita (F-004 §5.4). Lo que de verdad dice cómo se ve es la foto de TC-082 "pingüino" (con la ü que sale al mantener la "u"), en el iPhone. Al tomarla, mirar que mientras se mantiene la tecla no aparezca ninguna letra nueva de color y que Vocales no suba hasta soltar | Para después |

**Bloqueantes: 0 · Menores: 0 · Para después: 2.**

## Lo que no revisé (y quién lo cubre)
- **Estado 5 con el teclado abierto** (maqueta, figura "escribiendo al final"): no hay captura de 390 × 427 con 8 líneas. El diseño no exige las fichas a la vista con 3 o más líneas (borde que espera). Que la última línea se vea pintada sí está en la captura "abajo" sin teclado. En el iPhone lo cubre la foto de TC-082 "texto de más de 5 líneas".
- **Las fotos 2 y 3 del iPhone** (cursor en medio y palabra seleccionada): no las miré para este lote. El Manager indica que salieron bien.
- **Estado 8** (cambio de modo con la app abierta): es del lote 4.

## Preguntas para el usuario
- **¿Ajusto la frase del estado 6 a 320 px?** (hallazgo 1). **Recomiendo sí**: cambiar "pasa de 5 líneas" por "puede pasar de 5 líneas" en F-004 §5.7 y en la maqueta. **Contra:** toca un diseño ya aprobado, aunque solo sea la redacción. Se puede hacer al cerrar la slice, sin prisa.

## Decisiones o lecciones propuestas
- **Lección propuesta (diseño):** cuando el resultado depende del ancho de la letra (cuántas líneas ocupa un texto), el diseño debe decir "puede" y describir el comportamiento en los dos casos, en vez de afirmar un número de líneas. **Por qué:** con otra letra el resultado cambia, y lo que se escribió en el diseño parece un error de la construcción sin serlo (hallazgo 1 del lote 2, L-010).

STATUS: DONE

# Lote 4 — Revisión visual — VS-003
**Fecha:** 2026-11-30 · **Trabajo:** Revisión visual · **Commit revisado:** 281adbd (capturas del lote 4)

## Resumen
Revisé lo nuevo del lote 4: el **estado 8** (cambio de modo con la app abierta), antes y después, de claro a oscuro y de oscuro a claro, a 390 × 844 y a 320 × 568. Son 8 capturas. Las comparé con F-004 §5 (tablas 5.3, 5.5 y 5.7, fila 8) y con `_project/design-system.md`. También comparé una muestra de los estados 1 a 7 con el lote 3, y no cambió nada. **Bloqueantes: 0 · Menores: 0 · Para después: 1.** Con esto, los 8 estados de F-004 §5.7 están construidos y revisados.

## Archivos creados o modificados
- `_project/slices/VS-003/reports/designer.md`: esta sección, agregada al final.

## Cómo revisar
- Carpeta `_project/slices/VS-003/evidence/capturas/lote-4/`, subcarpetas `captures-TC-078-…`. Cada una tiene el par `estado-8a-antes-del-cambio-…` y `estado-8b-despues-del-cambio-…`.
- Ponlas en fila: `8a …claro-a-oscuro` → `8b …claro-a-oscuro` y `8a …oscuro-a-claro` → `8b …oscuro-a-claro`. Entre la "antes" y la "después" solo cambian los colores. El texto, su posición, el alto del campo, el anillo de foco y los números de las fichas quedan iguales.
- Truco: la `8b` de claro→oscuro se ve **igual** a la `8a` de oscuro→claro, y al revés. Eso quiere decir que cambiar el modo con la app abierta deja la pantalla tal como se ve si la app se hubiera abierto en ese modo.

## Qué revisé (fila por fila, design-system §9)
| # | Qué se compara | Resultado | Capturas |
|---|---|---|---|
| 1 | Estructura y orden | ✓ Título → etiqueta → campo → cuadrícula de 2 × 2. El campo sigue en 2 líneas (≈ 82 px) y las fichas no se mueven entre "antes" y "después" | Las 8 |
| 2 | Textos exactos | ✓ Solo `Contapp`, `Escribe una palabra o frase`, `Vocales`, `Consonantes`, `Números`, `Otros` y los números. El cambio de modo no muestra ningún aviso (CA-19) | Las 8 |
| 3 | Estados | ✓ Está el estado 8 en las dos direcciones y en los dos anchos. Los estados 1 a 7 siguen en la carpeta | 8a, 8b |
| 4 | Color de cada carácter y conteos | ✓ "¡Hola, 2026! 😀": ¡ , ! en morado · H l en azul · o a en rojo · 2 0 2 6 en naranja · 😀 con sus colores · espacios sin nada → 2 / 2 / 4 / 4, **antes y después**. En el modo nuevo, cada letra toma el color de su grupo y no queda ninguna con el color del modo anterior. El color de cada letra coincide con el número y el borde de su ficha (CA-23, CA-28) | Las 8 |
| 5 | Tokens | ✓ En claro: rojo `#C62828`, azul `#1565C0`, naranja `#A84B00` y morado `#7B1FA2` sobre fondo blanco; anillo de foco verde. En oscuro: `#FF7B72`, `#82B1FF`, `#FFB74D` y `#CE93D8` sobre `#1C2E20`; anillo de foco amarillo. También cambian el título, la etiqueta, el fondo de la página, el fondo de las fichas, los nombres de los grupos y las imágenes. No queda ninguna pieza con un color del modo anterior (comparado a ojo) | Las 8 |
| 6 | Accesibilidad | ✓ El anillo de foco se ve en los dos modos. Los contrastes son los de la tabla 5.5, que ya pasan 4,5:1. El cursor no sale en las capturas (L-069). Su color (`--color-text` en cada modo) lo comprueba TC-078, y el tester confirmó que pasa | Las 8 |
| 7 | Anchos, sin desbordes | ✓ A 320 px el texto cabe en una línea, igual que a 390. Sin desplazamiento horizontal. Las fichas a 320 px quedan iguales a las del lote 3 | 320 × 568 |
| 8 | Detalles finos | Ver el hallazgo | — |

**Sin cambios en los estados 1 a 7:** comparé lado a lado las capturas de los lotes 3 y 4 de `estado-3-con-texto-390x844-claro`, `estado-5-ocho-lineas-medio-320x568-oscuro` y `estado-7b-pegar-facade-390x844-oscuro`. Son iguales: el texto, los colores, los conteos (2/2/4/4 · 12/14/3/5 · 3/2/0/0), el alto del campo, el corte de las líneas al desplazar y la posición de las fichas. Era lo esperado, porque el lote 4 no tocó la app (el tester lo confirmó en `reports/tester.md`, "# Lote 4 — Trabajo A").

## Hallazgos
| # | Pantalla | Hallazgo | Severidad |
|---|---|---|---|
| 1 | Estado 8, las 8 capturas (`estado-8a-…` / `estado-8b-…`) | Las fotos fijas muestran el "antes" y el "después", pero no el momento del cambio. Por eso no prueban que el cambio sea **"sin parpadeo de otro color"** (F-004 §5.7, fila 8). Tampoco pueden mostrar el cursor (L-069). En Playwright, el cambio de modo es simulado. **Propongo** que, cuando se tomen las fotos del iPhone (TC-082 o la aceptación), se cambie el modo con la app abierta (Centro de control → modo oscuro) y se mire que las letras pasen de una vez, sin quedar un momento en el color del otro modo, y que el cursor quede en el color del texto. No es un error de la app: es algo que esta evidencia no puede mostrar | Para después |

**Bloqueantes: 0 · Menores: 0 · Para después: 1.**

## Lo que no revisé (y quién lo cubre)
- **El momento del cambio** (parpadeo) y **el cursor**: ver el hallazgo 1. El cursor lo cubre TC-078 y, en el iPhone, una foto.
- **Las 56 capturas de los estados 1 a 7 una por una:** revisé una muestra de 3 (una por modo y por ancho, de estados distintos), como pidió el Manager. Ya las había revisado completas en los lotes 2 y 3.

## Preguntas para el usuario
- Ninguna nueva. Sigue abierta la del lote 3 sobre la frase del estado 6 a 320 px.

## Decisiones o lecciones propuestas
- **Lección propuesta (pruebas visuales):** cuando un estado del diseño habla de una **transición** ("sin parpadeo", "de una vez"), las capturas de antes y después no bastan. Desde el diseño se debe decir qué lo comprueba: una prueba que lea el estilo justo después del cambio, o una foto o video en el dispositivo. **Por qué:** en el estado 8 de VS-003 las capturas cumplen con todo, pero lo de "sin parpadeo" quedó sin evidencia.

STATUS: DONE
