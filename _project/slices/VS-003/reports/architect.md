# VS-003 — Definición

# Reporte del architect — VS-003
**Fecha:** 2026-11-29

## Resumen
Definí VS-003 "Ver cada letra en su grupo" con una sola feature, F-004: cada carácter que se cuenta se ve en el color de su grupo, con las mismas reglas del conteo. Entra el borde de VS-002 "Cambio de modo claro u oscuro con la app abierta". No hay botones nuevos y los bordes de tamaño se quedan fuera. Dejé 11 criterios (CA-22 a CA-32), 18 casos de prueba (TC-065 a TC-082), un esbozo de 10 pasos (3 se quitan según las respuestas) y 8 preguntas. Las 3 primeras deciden el diseño.

## Archivos creados o modificados
- `_project/slices/VS-003.md` — objetivo, feature, dependencias, fuera de alcance, riesgos, bordes que esperan, pruebas viejas que cambian (Grep en `tests/`, 2026-11-29), esbozo de pasos con "Aprobación del esbozo: Pendiente" y nivel de riesgo.
- `_project/features/F-004.md` — feature completa menos la sección 5 (`Pendiente — designer`, con sus necesidades de pantalla).
- `_project/slices/VS-003/reports/architect.md` — este reporte.

## Esbozo de pasos (resumen)
- **10 pasos**, uno de cada naturaleza:
  - 1: pruebas de DT-010;
  - 2: el grupo de cada carácter (reglas);
  - 3: letras pintadas;
  - 4: los colores siguen al editar;
  - 5: largo, vacío y volver atrás;
  - 6: cambio de modo;
  - 7: marca sin color;
  - 8: disposición con el teclado;
  - 9: punta a punta publicada;
  - 10: iPhone.
- **Primer paso con valor funcional:** el 3.
- **Pasos condicionales:**
  - el 1 se quita si DT-010 no entra;
  - el 7 se quita si no se pide marca;
  - el 8 se quita si el color va en el propio campo y no suma alto.
  - Lo más probable son 7 u 8 pasos.
- **Recortado:** nada de la fila del roadmap.
- **Quedan fuera (bordes que esperan):** tamaños, copiar con colores, ajustes del celular y VoiceOver.
- **Respuesta a "¿qué puede esperar?":**
  - el paso 7 (marca), si el usuario no tiene niños con dificultad para distinguir colores;
  - el paso 1 (DT-010), que no agrega nada visible;
  - el desplazamiento dentro del campo con más de 5 líneas, si el usuario prefiere (pregunta 7).
- **Nivel de riesgo esperado:** Alto, por (2) reglas críticas y validación de entradas. Pintar usa la clasificación del conteo y se engancha al flujo que filtra y reescribe el campo (`src/main.ts`).

## Trazabilidad de restricciones duras
| Restricción | Feature | Casos de prueba |
|---|---|---|
| C-001 Vocales | F-004 | TC-065, TC-067, TC-074 |
| C-002 La ñ | F-004 | TC-068 |
| C-003 La y | F-004 | TC-068 |
| C-004 Dígrafos | F-004 | TC-068 |
| C-005 Mayúsculas | F-004 | TC-067 |
| C-006 Dígitos | F-004 | TC-069, TC-074, TC-075 |
| C-007 Otros | F-004 | TC-065, TC-069, TC-074 |
| C-008 Espacios | F-004 | TC-065, TC-070 |
| C-009 Sin IA | F-004 | TC-080 |
| C-010 Sin datos ni login | F-004 | TC-077, TC-080 |
| C-011 Solo español | F-004 | TC-072, TC-076 |
| C-012 Vacío | F-004 | TC-070, TC-077, TC-081 |
| C-013 Idioma | F-004 | TC-080 (+ revisión del reviewer) |
| C-014 Dos piezas | F-004 | TC-071 |
| C-015 Raros | F-004 | TC-071 |
| C-016 Pegar mezclado | F-004 | TC-072 |

## Preguntas para el usuario
1. **¿Dónde se ve el color: en el propio campo donde se escribe o en una vista aparte (debajo o encima)?**
   - **Recomendación:** en el propio campo. El niño mira un solo lugar y su palabra se pinta mientras la escribe.
   - **Contra:** es lo más difícil de construir. Un campo de texto normal del navegador pinta todo el texto de un solo color, así que el planner tiene que encontrar una forma de pintar letra por letra sin perder:
     - el teclado del iPhone;
     - el cursor y la selección;
     - pegar;
     - deshacer (DT-003, TC-044);
     - el corrector y la mayúscula automática apagados (D-009, D-010);
     - las tildes que se componen manteniendo una tecla.

     Si lo logra cambiando el campo por otro tipo de elemento, se rompen muchas pruebas de F-001 y sube el riesgo. Eso lo presenta el planner como decisión.
   - **La vista aparte** es más fácil de construir, pero:
     - suma alto, y con el teclado abierto solo quedan ≈ 25 px (F-003 §5.2), menos que una línea de 24 px. Choca con CA-20 y D-021, o con D-010 si hay que achicar otra cosa;
     - muestra el texto dos veces, lo que choca con "poco texto" (CA-19) y con los 5 lugares de las pruebas que comparan el texto visible exacto, entre ellos `expectNoNotice`, que usan casi todas las E2E;
     - obliga al niño a mirar dos lugares.
   - **Suposición:** existe una forma de pintar dentro del campo que conserva su comportamiento. La confirma el planner con documentación vigente. Si no existe, vuelve al usuario con las opciones.
2. **¿Qué color llevan los espacios, los "otros" y los emojis?**
   - **Recomendación:**
     - Espacios: sin color ni marca, porque no se cuentan (C-008) y no hay nada que pintar.
     - Otros (signos, ², ½, tildes sueltas): el morado de Otros (`--color-other`), igual que su ficha. No hay un token gris, y un gris rompería la regla de "el color de su ficha".
     - Emojis: se quedan con sus propios colores, sin marca, porque se reconocen como "otro" (carita) y no se pueden repintar sin que dejen de verse como emoji.
   - **Contra:** el emoji rompe la regla literal "cada carácter del color de su grupo". Si el usuario quiere una pista para el emoji, el designer propone una que no tape el dibujo.
   - **Suposición:** el usuario usa pocos emojis con los niños.
3. **¿Cada letra lleva además una marca para quien no distingue colores?**
   - **Recomendación:** no, en VS-003. El par más difícil (rojo de vocales y azul de consonantes) se distingue en los tipos comunes de daltonismo. El rojo y el naranja (vocal y número) se parecen más, pero un número se reconoce por su forma. Las fichas siguen con nombre e imagen.
   - **Contra:** rompe el principio 4 de `design-system.md` §1 ("nunca se distingue un grupo solo por el color") para las letras pintadas. Hace falta una decisión que lo exceptúe solo ahí. Una marca por letra (p. ej. un subrayado distinto por grupo) cuesta diseño y quizá espacio.
   - **Suposición:** ninguno de los niños del usuario tiene dificultad para distinguir colores. Si alguno la tiene, se agrega el paso 7 o una slice propia.
4. **¿De qué color se ve una letra a medio componer?** Por ejemplo, la "u" mientras se elige la "ü" manteniendo la tecla, o una tilde que espera su letra.
   - **Recomendación:** la letra toma su color cuando entra, en el mismo momento en que cambia el conteo. Mientras se compone, puede verse sin color de grupo.
   - **Contra:** un parpadeo corto, de un color neutro al color del grupo.
   - **Suposición:** el usuario casi siempre escribe con el teclado de español, donde la ñ y las tildes están a una tecla larga.
5. **¿Se vuelve a proponer la letra escolar Andika?** D-022 dejó abierta esa opción para VS-003.
   - **Recomendación:** no, en esta slice.
   - **Contra:** la "a" de un solo trazo es la que el niño ve en el cuaderno, y es justo la letra que ahora se pinta.
   - **Por qué no:** obliga a medir de nuevo el teclado (F-003 §5.2 y §5.5) y no está en la fila del roadmap.
6. **¿Entra DT-010** (4 pruebas unitarias de bordes del conteo)? `tech-debt.md` la asigna a VS-003.
   - **Recomendación:** sí, como paso 1. Son solo pruebas, sin código de la app, y protegen la misma clasificación que pinta cada letra.
   - **Contra:** un paso más.
7. **¿Entra el borde "campo con más de 5 líneas que se desplaza por dentro"?**
   - **Recomendación:** sí, si el color va en el propio campo. Es donde más fácil se descuadran colores y letras, y probarlo cuesta un caso.
   - **Contra:** agranda un poco el paso 5.
8. **Al copiar el texto de la app a otra app, ¿debe llevarse los colores?**
   - **Recomendación:** no definirlo ahora y dejarlo como borde que espera. Si se define, que sea solo el texto.
   - **Contra:** hoy nadie lo prueba.

## Supuestos, decisiones o lecciones propuestas
- **Decisión (al responder la 1):** dónde se ve el color — cambia el diseño, el plan y qué pruebas viejas se tocan.
- **Decisión (al responder la 2 y la 3):** qué se ve en espacios, otros y emojis; si se exceptúa el principio 4 de `design-system.md` para las letras pintadas — es una regla aprobada del sistema de diseño.
- **Regla de dominio para validar con el usuario (no supuesto numérico):** "el grupo de un carácter pintado sale de las mismas reglas del conteo; por cada grupo, los caracteres pintados de su color son su conteo" — la uso como CA-23. Si el usuario la confirma, el Manager puede anotarla en `constraints.md` (Conteo de caracteres).
- **Glosario (`project-context`), términos nuevos propuestos:** "Carácter" (una unidad tal como la ve una persona; un emoji de varias partes es uno) → `character`; "Texto pintado" (el texto con cada carácter en el color de su grupo) → `coloredText`. No los usé como nombres en código en la feature; los aprueba el Manager.
- **`edge-cases` §5 (pedido al Manager):** agregar a las filas C-001 a C-016 "el color de cada carácter coincide con su grupo y con el conteo".
- **A-001:** su "Revisar el" dice "Al ver las fichas con imagen de VS-002 en el celular". El paso 8 de VS-002 dio esa evidencia. El Manager verifica si quedó revisado.

## Sugerencias fuera de alcance
- Pista para el emoji (si el usuario la quiere) — VS-003 si la pide, si no, posterior.
- Que el lector de pantalla diga el grupo de cada letra — slice de VoiceOver, cuando alguien lo pida.
- Mostrar en cada ficha cuáles letras le tocaron (p. ej. "a, i, o") — no está en el roadmap; idea para después de VS-006.

STATUS: DONE

# VS-003 — Respuestas aplicadas
**Fecha:** 2026-11-29

## Resumen
Apliqué las 8 respuestas del usuario en `VS-003.md` y `F-004.md`:
- el color va en el propio campo;
- solo color, sin marca;
- los emojis conservan sus colores;
- entran DT-010, la regla de la letra a medio componer y el desplazamiento con más de 5 líneas;
- copiar a otra app se lleva solo el texto y queda como borde que espera.

El esbozo baja de 10 a **8 pasos**, numerados sin huecos. F-004 queda lista para el designer.

## Qué cambió
| Respuesta | Dónde se aplicó |
|---|---|
| 1. Color en el propio campo | VS-003 §1, §3 (el planner confirma la técnica; si no hay forma segura, vuelve al usuario), §4 (vista aparte fuera), §5 (se quita el riesgo de la vista aparte; entran "colores descuadrados" y "texto que aparece dos veces para las pruebas"), §7. F-004 §1, §2, §3, §5, CA-22, CA-29 ("una sola vez") y CA-30 ("pintar no cambia el alto ni los espacios del campo") |
| 2. Espacios sin color ni marca; otros en `--color-other`; emojis con sus colores, sin marca | F-004 §2, §4 (C-007, C-008), CA-22, CA-23 (los emojis cuentan en Otros aunque no lleven el morado), CA-24, TC-069, TC-071, TC-073, TC-074 |
| 3. Sin marca extra; se quita el paso 7 | VS-003 §4, §5 y §8. F-004 §2 y §3; §4, fila del principio 4: **hace falta una decisión que lo exceptúe solo para las letras pintadas, la registra el Manager al cierre**; DoR con esa casilla |
| 4. Letra a medio componer: toma su color cuando entra | Nuevo **CA-33** y **TC-083** (E2E si el planner logra simular la composición en WebKit; si no, solo en la lista manual TC-082). Sale de "Bordes que esperan" |
| 5. No a Andika | VS-003 §4, F-004 §3 |
| 6. DT-010 entra como paso 1 | VS-003 §2 y §8 (paso 1 sin condición) |
| 7. Entra el campo con más de 5 líneas | Nuevo **CA-34** y **TC-084**; también en TC-082. Sale de "Bordes que esperan" y se suma al paso 5 |
| 8. Copiar a otra app: solo el texto | VS-003 §4 y §6 (resultado definido, sin slice elegida), F-004 §3 |
| Paso 8 (teclado) fuera | VS-003 §8. La comprobación queda en la regresión: TC-081, ampliado con el alto y los espacios del campo, y la lista "deben seguir en verde sin cambios" de §7 (TC-061, aproximación ≤ 417 px, TC-026). También en la foto del paso 8 |

**§7, pruebas viejas que cambian:**
- **Salen las filas que solo aplicaban a la vista aparte:**
  - TC-026 (orden) y TC-061 (espacios y teclado) pasan a "deben seguir en verde sin cambios";
  - se quita la razón "una vista aparte suma alto".
- **Se quedan, con su condición para el color en el campo:**
  - las que leen el texto visible exacto (`expectNoNotice`, TC-001, TC-060, TC-027 y la publicada): cambian si la técnica pone en la página una copia del texto, aunque en pantalla se vea uno solo;
  - TC-031: cambia si el campo cambia de elemento;
  - `looks` y `expectRejected`: comparan también los colores de las letras;
  - TC-052: fondo y contraste;
  - TC-044: deshacer;
  - las capturas y la carpeta de evidencia.

**§9:** sigue en **Alto (2)**. Se agrega el riesgo de descuadrar colores y letras y se quitan las menciones a los pasos quitados.

**IDs nuevos:** CA-33, CA-34, TC-083, TC-084 (los últimos usados eran CA-32 y TC-082).

## Esbozo final (8 pasos)
| Paso | Nombre | Naturaleza | Feature |
|---|---|---|---|
| 1 | Pruebas de 4 bordes del conteo | Pruebas, sin cambio de comportamiento | DT-010 |
| 2 | El grupo de cada carácter | Lógica de las reglas | F-004 |
| 3 | Las letras con su color en el campo | Pantalla: texto pintado (camino feliz) — **primer paso con valor funcional** | F-004 |
| 4 | Los colores siguen al editar (también al componer una tilde) | Pantalla: comportamiento al editar | F-004 |
| 5 | Texto largo, desplazamiento, vacío y volver atrás | Pantalla: límites | F-004 |
| 6 | Cambiar de modo con la app abierta | Pantalla: estilos | F-004 |
| 7 | Prueba de punta a punta en la versión publicada | Prueba de punta a punta | F-004 |
| 8 | Comprobación en el iPhone del usuario | Prueba manual en el dispositivo | F-004 |

**Aprobación del esbozo:** Pendiente.
**Nivel de riesgo esperado:** Alto, por (2) reglas críticas y validación de entradas. El paso 1 sería Bajo y el 6 Normal.
**¿Qué puede esperar a la siguiente slice?** El paso 1 (DT-010) no deja nada visible, pero el usuario lo pidió. TC-083 puede quedar solo como prueba manual si la composición no se puede simular. No veo nada más que recortar sin perder el valor de la slice.

## Pendiente para el Manager
- Registrar al cierre la decisión que exceptúa el principio 4 de `design-system.md` §1 solo para las letras pintadas. Se puede unir con la decisión "color en el propio campo; espacios sin color; otros en `--color-other`; emojis con sus colores; letra a medio componer sin color hasta que entra; copiar lleva solo el texto".
- Siguen en pie las propuestas de la primera sección: los términos del glosario `character` y `coloredText`, la regla de coherencia para `constraints.md`, la columna de color en `edge-cases` §5 y la revisión de A-001.

STATUS: DONE

# VS-003 — Ajuste del emoji
**Fecha:** 2026-11-29

## Resumen
Apliqué la respuesta del usuario a la pregunta 1 del designer: lo que el iPhone dibuja como emoji, también 1️⃣ y ©, ®, ™ con selector de emoji, conserva sus propios colores y suma 1 en Otros. Sin selector, ©, ® y ™ se ven como letra y van en `--color-other`. Sumé a TC-082 las fotos que pidió el designer. No toqué F-004 §5 ni cambié IDs.

## Archivos modificados
- `_project/features/F-004.md`:
  - §2: 1️⃣ sale de la lista de `--color-other`; la línea de emojis incluye 1️⃣ y ©, ®, ™ con selector; ©, ®, ™ sin selector van en `--color-other`.
  - §4: filas C-007 (© con y sin selector) y C-015 (1️⃣ como emoji, suma 1 en Otros).
  - §6: CA-22 dice qué cuenta como emoji. CA-23 ya decía "más los emojis en Otros" y no cambia.
  - §7:
    - TC-069 suma "©®™" sin selector (morado) y "©️®️™️" con selector (sus colores, 1 en Otros cada uno);
    - TC-071: la prueba de 1️⃣ deja de mirar el morado; mira que suma 1 en Otros y que no se le pone `--color-other`;
    - TC-082 suma una palabra pintada seleccionada (claro y oscuro), "1️⃣" escrito y la comprobación del cursor en `--color-text`.
- `_project/slices/VS-003.md`:
  - §1: la regla del emoji;
  - §6: el borde "Texto seleccionado" se confirma con la foto de TC-082 (antes decía "revisión visual del designer");
  - §8, paso 8: la lista de fotos suma 1️⃣, la selección y el cursor. El esbozo sigue en 8 pasos y no cambia su aprobación.

## Trazabilidad de restricciones duras
Sin cambios: C-007 sigue en TC-065 y TC-069; C-015 sigue en TC-071.

## Preguntas para el usuario
- **Caracteres que el iPhone puede dibujar como emoji aunque no lleven selector** (p. ej. ❤ o ☺ sin selector, o "1" + tecla sin selector, que hoy entra según `tests/unit/round1.test.ts:114`). La regla dice "lo que el iPhone dibuja como emoji", pero la página no puede saber de antemano cómo los dibuja el iPhone.
  - **Recomiendo:** que las pruebas automáticas solo cubran los casos claros (1️⃣, ©️ con selector y © sin selector) y que estos casos dudosos sean un borde que espera, con la foto de TC-082 como primera evidencia. En cualquier caso suman 1 en Otros; solo cambia el color que se ve.
  - **Contra:** si el iPhone dibuja ❤ como emoji y la app le pone morado, no se nota (el emoji no toma color). Si lo dibuja como letra y la app no lo pinta, se vería sin morado. El riesgo es bajo y solo afecta el color.
  - No lo decido: el planner define cómo se reconoce un emoji y el usuario elige la slice del borde.

## Supuestos, decisiones o lecciones propuestas
- **Decisión** (aprobada por el usuario, 2026-11-29; la registra el Manager): "lo que el iPhone dibuja como emoji, también 1️⃣ y ©, ®, ™ con selector de emoji, conserva sus colores y suma 1 en Otros; sin selector van en `--color-other`". Se puede unir a la decisión de VS-003 sobre emojis ya pendiente.
- **Supuesto** (del designer): en Safari del iPhone, 1️⃣ con su selector siempre se dibuja como emoji. Se confirma con la foto de TC-082.

## Sugerencias fuera de alcance
- Ninguna nueva.

STATUS: DONE
