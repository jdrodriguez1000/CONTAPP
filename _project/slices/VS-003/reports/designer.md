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
