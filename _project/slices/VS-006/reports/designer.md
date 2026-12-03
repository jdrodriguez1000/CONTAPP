# Diseño de feature — VS-006
**Fecha:** 2026-12-03 · **Trabajo:** Diseño de feature (F-008 y F-009)

## Resumen
La pantalla de Contapp **no cambia**: desde el ícono y sin internet se ve y se usa igual que hoy. Diseñé lo nuevo de F-008: **3 opciones de dibujo del ícono** con el estilo C2 (recomiendo la C, «a b 1» de colores), el nombre `Contapp`, la **zona de la hora** a pantalla completa (título y `Borrar` a 55 px en 390 y a 28 px en 320, con la zona de 20 px), **lo que se ve mientras abre** (pantalla lisa del fondo del modo, sin destello) y el teclado abierto. F-009 queda sin pantalla nueva: su sección 5 lista sus estados, todos iguales a los de F-008. Sin tokens ni colores nuevos; un componente nuevo, `AppIcon`.

## Archivos creados o modificados
- `_project/features/F-008.md` — sección 5 (5.1 a 5.13): ícono, nombre, zona de la hora, teclado, mientras abre, estados, anchos, textos, accesibilidad, transiciones, lista del iPhone, componentes y CA → estado. Línea `Aprobación del diseño: Pendiente`.
- `_project/features/F-009.md` — sección 5 (5.1 a 5.6): sin pantalla nueva; estados, textos (ninguno nuevo), accesibilidad, transiciones, lista del iPhone y CA → estado. Línea `Aprobación del diseño: Pendiente`.
- `_project/design/F-008/mockup-icono-a.html` — opción A «Aa 1» (pizarra verde, tiza blanca).
- `_project/design/F-008/mockup-icono-b.html` — opción B, las cuatro fichas.
- `_project/design/F-008/mockup-icono-c.html` — opción C «a b 1» de colores (recomendada).
- `_project/design/F-008/mockup.html` — pantalla completa: secciones 1 a 6 y 8 (F-008) y 7 (F-009).
- `_project/design-system.md` — `AppIcon` en §5, abrir desde el ícono en §7, contraste en §9, fila en §10 (todo marcado "[VS-006, pendiente de aprobación]"); fecha de la cabecera.

## Cómo revisar
- **Para elegir el ícono:** abre `mockup-icono-c.html` (la recomendada). La sección 1 muestra las 3 opciones lado a lado a 60 px. La sección 3 las muestra en la pantalla de inicio junto a otros íconos, la 4 en "Agregar a inicio" y la 5 a 40 y 29 px. Las otras dos opciones tienen el mismo recorrido en `mockup-icono-a.html` y `mockup-icono-b.html`.
- **Para la pantalla:** abre `mockup.html`. Las líneas rosadas marcan dónde termina la zona de la hora y dónde empieza el título. La sección 5 muestra lo que se ve mientras abre, y a la derecha lo que **no** debe pasar. La sección 6 muestra 320 con el teclado abierto (es la pregunta 2). La sección 7 muestra la app sin conexión (F-009).

**Archivos de maqueta que debe capturar el Manager (etapa 2a)**, cada uno de página completa:
1. `_project/design/F-008/mockup-icono-a.html`
2. `_project/design/F-008/mockup-icono-b.html`
3. `_project/design/F-008/mockup-icono-c.html`
4. `_project/design/F-008/mockup.html`, que además pide marcos fijos: secciones 1 a 4 y 7 a 390 × 844, sección 6 a 320 × 568 y 360 × 780, sección 5 a 390 × 844. Los marcos ya miden eso por dentro, así que basta la captura de la página completa.

## Hallazgos (solo en revisión visual)
No aplica (trabajo B).

## Preguntas para el usuario
- **P-D1. ¿Cuál dibujo del ícono? (P-2)**
  - **(C) «a b 1» de colores: mi recomendación.** Dice qué hace Contapp (pinta cada letra con el color de su grupo, como en el campo) y se reconoce pequeño. Contra: depende del color; con los íconos "tintados" del iPhone queda «ab1» de un solo tono.
  - (A) Pizarra «Aa 1»: la más simple, con el verde del título. Contra: «Aa» se parece a muchas apps de letra o de texto.
  - (B) Las cuatro fichas: la más parecida a la pantalla. Contra: la más cargada; cada dibujo mide ≈ 15 px en la pantalla de inicio.
- **P-D2. A 320 px con el teclado abierto, ¿basta con que se vean `Borrar` y la línea donde se escribe?** CA-65 nombra 390 y 320, pero a 320 × 568, con el teclado, quedan ≈ 288 px para la página y la pantalla pide ≈ 409. Las 4 fichas no caben, igual que hoy en Safari, y D-021 habla solo del iPhone de referencia.
  - **(a) Sí: con el teclado, a 320 basta ver `Borrar` y la línea; las 4 fichas se exigen en 390 (como ya prueba TC-117). Mi recomendación.** Contra: en un iPhone pequeño con zoom, el niño no ve los conteos mientras escribe; los ve al cerrar el teclado.
  - (b) Exigir las 4 fichas también a 320: habría que achicar letras, imágenes y fichas en ese ancho (cambia D-010 y D-022), con otra ronda de diseño.
  - Si eliges (a), el architect ajusta la redacción de CA-65. No es mi sección.

## Decisiones o lecciones propuestas
- **Al architect (TC-117, no es mi sección):** el límite de 532 px (542 − 10) supone que a pantalla completa no aparece la barra del teclado (⌃ ⌄ Listo, 46 px). En Safari sí aparece (F-007 §5.2), y lo probable es que también aparezca a pantalla completa. Propongo **486 px** (496 − 10). La pantalla cumple los dos límites (2.ª fila ≈ 464 con la letra del iPhone), pero 532 dejaría pasar un diseño que quedara tapado por esa barra. La foto de TC-121 dirá si la barra aparece.
- **Al planner (verificar en la documentación vigente):**
  - **Cómo lograr la zona de la hora de 5.3:** hora oscura en claro y clara en oscuro, con la página debajo. El estilo que pone la hora siempre blanca no sirve en claro.
  - **Si el iPhone muestra un color fijo mientras abre:** si no se puede elegir por modo, la salida es una imagen de arranque lisa de `--color-bg` por modo (5.5).
  - **Tamaño del ícono:** si hace falta un tamaño además de 180 × 180, es el mismo dibujo a escala.
- **Glosario (`project-context`), además de lo que propuso el architect:**
  - "Zona de la hora" (la barra de estado del iPhone) → `statusBar` (código).
  - "Mientras abre" (lo que se ve antes de la pantalla) → `launchScreen` (código).
- **Decisión a registrar cuando el usuario elija:** "Dibujo del ícono de Contapp: opción X (F-008 §5.1)", junto con la aprobación del diseño de F-008 y F-009.

## Autorrevisión
**Trabajo B — Rondas:** 2 · **Ronda 1:** 1 ❌ → punto 11: la sección 5 no decía en forma explícita que el formato de los conteos no cambia; agregué la línea en F-008 §5.8 · **Ronda 2:** 1 ❌, por decisión del usuario (punto 15 → P-D1 y P-D2)

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | Cada CA visible tiene su elemento o estado | ✅ | F-008 §5.13: CA-63 → 5.1, 5.2 y estados 1 y 2; CA-64 → estado 4 y 5.3; CA-65 → 5.3, 5.4 y estados 4, 6 y 9; CA-66 → estados 5 y 7; CA-67 → estados 4 y 8; CA-68 → nada visible y estado 4; CA-69 → 5.11. F-009 §5.6: CA-70 → 1 y 7; CA-71 → 5; CA-72 → no se ve; CA-73 → 3, 4 y 5.2; CA-74 → 2; CA-75 → 6; CA-76 → 5.5 |
| 2 | Todos los estados, con su disparador y su dibujo | ✅ | F-008 §5.6: 10 estados más error y éxito (no hay), cada uno con su disparador y su sección de maqueta. Cargando = estado 3 (`mockup.html` §5). F-009 §5.1: 7 estados (cargando = 2, error = 7, que es del iPhone y no se diseña; éxito no hay) |
| 3 | Textos exactos, iguales a los CA | ✅ | Único texto nuevo: `Contapp` (CA-63: "exactamente `Contapp`"). Los demás, copiados letra por letra de `design-system.md` §8 y de `index.html`: `Borrar`, `Escribe una palabra o frase`, `Vocales`, `Consonantes`, `Números`, `Otros` y el aviso `¡Uy! Esa letra es de otro idioma. Escribe tu palabra otra vez 😊` |
| 4 | Mismo verbo para la misma acción | ✅ | No hay acciones nuevas. Grep de `Limpiar\|Eliminar\|Actualizar\|Cargando\|Sin conexión"` en F-008, F-009 y las maquetas: 0 resultados. Sigue solo `Borrar` |
| 5 | Solo tokens en la maqueta | ✅ | Grep de `#hex` y `\d+px` en `mockup.html`: dentro de la parte de la app (sección 3 del CSS) solo aparecen `480px` y `2px`, que están en la lista de medidas fijas aprobadas (`design-system.md` §4). Lo demás está en la parte 1 (marcos, zona de la hora del iPhone, teclado, líneas de medida) o en la copia de los tokens. En los íconos, los colores salen de los tokens con `.theme-light` o `.theme-dark`, y las cifras del SVG son coordenadas del dibujo, como en `GroupImage` |
| 6 | Contraste calculado, 44 px, etiquetas, nunca solo color, foco | ✅ | Calculé con la fórmula WCAG 2.x. Hora: negro sobre #FFFFFF 21:1 y blanco sobre #142017 16,8:1 (L = 0,0124). Ícono A: #FFFFFF sobre #1F6B33 6,5:1. Ícono B: dibujos sobre #1C2E20 5,7 · 6,6 · 8,3 · 6,0 y bordes sobre #142017 6,7 · 7,8 · 9,7 · 7,0. Ícono C: 6,7 · 7,8 · 9,7. Todos ≥ 4,5. No hay controles nuevos (`Borrar` sigue de 56 × 56). VoiceOver lee "Contapp" en el ícono. No hay regiones de anuncio nuevas. El foco no cambia |
| 7 | Anchos 320, 360 y 390 | ✅ | F-008 §5.7. 390: zona 47, título a 55, sobran ≈ 116 px y todo se ve con el teclado. 360: sobran ≈ 86 px y la zona **puede** tener otro alto. 320: zona 20, título a 28, sobran ≈ 52 px; con el teclado solo se ven `Borrar` y la línea (P-D2). `mockup.html` §6 tiene marcos de 320 × 568 y 360 × 780 |
| 8 | Lo que depende de la letra dice "puede" | ✅ | F-008 §5.7 (margen con el teclado, la fila del título a 320, la 1.ª fila de fichas a 320 con el teclado), §5.4 (la barra del teclado puede aparecer o no), §5.1 (detalle a 29 px), §5.3 (alto de la zona con isla dinámica) |
| 9 | Cada transición dice qué la comprueba | ✅ | F-008 §5.10: abrir sin destello → grabación de pantalla del iPhone; cerrar y reabrir → TC-119 y foto; volver de otra app → TC-119 y foto; teclado → TC-117 y foto; agregar a inicio → TC-115 y foto. F-009 §5.4: conexión que se va o vuelve → TC-126; sin internet → TC-122 y TC-123; red que no responde → TC-127; versión nueva → TC-128 |
| 10 | Lista de lo que solo confirma el iPhone | ✅ | F-008 §5.11 (9 puntos, para TC-121) y F-009 §5.5 (5 puntos, para TC-129) |
| 11 | Formato de los valores del dominio | ✅ | F-008 §5.8: conteos sin cambios (cifras simples, 0 como "0", `design-system.md` §6). F-009 no muestra valores nuevos |
| 12 | Componente nuevo agregado y avisado | ✅ | `AppIcon` en `design-system.md` §5 (con sus 3 opciones), §9 y §10, y avisado en este reporte. Sin tokens nuevos |
| 13 | Solo la sección 5 y nada fuera de la slice | ✅ | En F-008 y F-009 solo cambié la sección 5. Agregué al final de la lista de necesidades del architect, que se queda igual. No toqué los CA, los TC ni la DoR: las propuestas sobre CA-65 y TC-117 van en este reporte. No agregué pantallas, avisos ni controles (P-3, P-4) |
| 14 | `Aprobación del diseño: Pendiente` | ✅ | F-008 línea 48 y F-009 línea 49 |
| 15 | El tester y el coder pueden trabajar sin preguntar | ❌ (decisión del usuario) | **Sí:** estados 3 a 10 de F-008 (medidas 55/28, colores de la zona, pantalla lisa, textos) y los 7 de F-009. **No hasta que respondas:** el dibujo del ícono (estados 1 y 2, TC-115) → P-D1; 320 con el teclado (CA-65) → P-D2. El límite de TC-117 queda como propuesta al architect |
| 16 | Prueba del usuario real | ✅ | "El maestro toca el ícono de Contapp **una vez** y la app abre lista para escribir, con o sin internet, sin barra de Safari y sin ningún aviso". Cumple el principio 1 (ver el resultado sin tocar nada más) y el 4 (poco texto, nada ambiguo) |

STATUS: DONE

# Ajuste tras la elección — VS-006
**Fecha:** 2026-12-03 · **Trabajo:** Diseño de feature (ajuste con lo elegido por el usuario)

## Resumen
Dejé solo lo que eligió el usuario:
- **Ícono:** la opción C, «a b 1» de colores (P-D1). A y B quedan descartadas, con sus maquetas como registro.
- **320 px con el teclado abierto** (P-D2 a): se exigen `Borrar` y la línea donde se escribe. Las 4 fichas se exigen a 390, y que quepan a 320 queda como borde que espera para "Ver bien en otros tamaños".
- **Límite de 486 de TC-117:** está aprobado y lo aplica el architect. No toqué CA-65, TC-117 ni la línea "Aprobación del diseño".

## Archivos creados o modificados
- `_project/design-system.md`:
  - Cabecera: fecha y motivo.
  - §5: `AppIcon` queda solo con la opción C, con sus tokens y valores; A y B, en una línea como descartadas.
  - §7: sin la marca; nueva línea del teclado abierto a 320.
  - §9: sin la marca; solo el contraste de la C (6,7 · 7,8 · 9,7).
  - §10: fila nueva con la elección. Las filas viejas del Historial no se tocaron.
- `_project/features/F-008.md` (solo la sección 5):
  - **Maquetas:** la C es la que se construye; la A y la B quedan como registro.
  - **5.1:** reescrita para la opción C elegida, con tabla de partes, tokens y contraste, y el porqué con la contra aceptada. A y B en una línea como descartadas. El punto 6 ahora da la geometría exacta del dibujo.
  - **5.4:** la decisión de 320 con el teclado reemplaza la pregunta, y el límite de 486 figura como aprobado.
  - **Estados 1 y 2 (5.6):** apuntan a `mockup-icono-c.html`.
  - **5.7:** la fila de 320 refleja la decisión.
  - **5.9, 5.11 y 5.12:** quedan con la C.
- `_project/design/F-008/mockup.html` — §6: la decisión del usuario reemplaza "pregunta para el usuario".
- `_project/design/F-008/mockup-icono-c.html` — la etiqueta de arriba dice "ELEGIDA… A y B descartadas". `mockup-icono-a.html` y `mockup-icono-b.html` no cambiaron.

## Cómo revisar
- F-008 §5.1 y §5.4, y `design-system.md` §5 (fila `AppIcon`), §7 y §10.
- Si el Manager quiere capturas nuevas, basta con `mockup-icono-c.html` y la sección 6 de `mockup.html`. Lo demás no cambió a la vista.

## Preguntas para el usuario
- Ninguna.

## Decisiones o lecciones propuestas
- **Decisión a registrar (Manager):** dibujo del ícono = opción C «a b 1» de colores (F-008 §5.1). A 320 con el teclado abierto basta con ver `Borrar` y la línea donde se escribe; que quepan las 4 fichas a 320 es un borde que espera para "Ver bien en otros tamaños".
- **Al architect:** agregar esa fila a "Bordes que esperan" de `VS-006.md` §6 y ajustar CA-65 y TC-117 (486), como decidió el usuario.

## Autorrevisión
**Trabajo B (solo los puntos que tocan el ajuste) — Rondas:** 1 · **Ronda 1:** 0 ❌

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | Cada CA tiene su elemento o estado | ✅ | CA-63 → 5.1 (C) y estados 1 y 2 en `mockup-icono-c.html`. CA-65 → 5.4 y 5.7 con la decisión de 320 |
| 3 | Textos exactos | ✅ | Sin textos nuevos; el nombre sigue siendo `Contapp` |
| 5 | Solo tokens | ✅ | La fila `AppIcon` y la tabla de 5.1 usan `--color-bg`, `--color-vowel`, `--color-consonant` y `--color-digit` del modo oscuro. Las maquetas solo cambiaron en sus textos, no en el CSS |
| 6 | Contraste | ✅ | 6,7 · 7,8 · 9,7 sobre #142017, igual en `design-system.md` §9 y F-008 §5.1 y §5.9 |
| 7 | Anchos | ✅ | 5.7: la fila de 320 dice qué se exige con el teclado y que las fichas son un borde que espera |
| 8 | "Puede" | ✅ | 5.4 sigue diciendo que la 1.ª fila a 320 "puede" quedar cortada |
| 12 | Componente en el sistema de diseño | ✅ | `AppIcon` en §5 solo con la C. Grep de `\[VS-006` en `design-system.md`: solo aparece en el Historial (§10), como en VS-004 y VS-005 |
| 13 | Solo la sección 5 | ✅ | En F-008 solo cambió la sección 5. La línea "Aprobación del diseño: Pendiente" no se tocó. CA-65, TC-117 y `VS-006.md` no se tocaron. Las maquetas A y B no se borraron |
| 15 | El tester y el coder pueden trabajar sin preguntar | ✅ | El dibujo exacto está en 5.1 (punto 6, con su geometría) y en `mockup-icono-c.html`. Lo que se exige a 320 con el teclado está decidido (5.4) |

STATUS: DONE
