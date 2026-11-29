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
