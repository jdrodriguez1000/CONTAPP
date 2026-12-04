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

# Revisión visual lote 1 — VS-006
**Fecha:** 2026-12-04 · **Trabajo:** Revisión visual (lote 1: P-1 a P-3, F-008) · **Commit revisado:** 2bb32d2

## Resumen
El lote 1 coincide con el diseño aprobado de F-008. Revisé las 32 capturas `f008-…` (estados 4, 5, 6, 7 y 9; claro y oscuro; 390, 360 y 320) y no encontré **ningún bloqueante**. El ícono (`src/appIcon.svg` y `public/apple-touch-icon.png`) es igual, trazo por trazo, a la opción C de `mockup-icono-c.html:170-176`. Los dos `theme-color` de `index.html` son iguales a `--color-bg` de cada modo. Dejo **1 mejora futura**: es de mi propio texto, no del código. Lo que una captura no puede mostrar quedó en la lista para el iPhone.

## Archivos revisados
- 32 capturas en `_project/slices/VS-006/evidence/capturas/lote-1/*/f008-*.png`.
- `src/appIcon.svg`, `public/apple-touch-icon.png`, `index.html` (`<head>`), `public/manifest.webmanifest`, `src/styles.css` (tokens y comentario de la línea 2).
- Diseño aprobado: F-008 §5 (5.1 a 5.12) y `_project/design/F-008/mockup-icono-c.html:170-176`. Como referencia de "igual que en Safari", usé las capturas `f006-estado-4-aviso-y-sol-390x844-claro` y `estado-2b-frase-50-320x568-claro`.

## Cómo revisar
- Ícono: abra `public/apple-touch-icon.png`. Se ve «ab1» (a coral, b azul, 1 naranja) sobre la pizarra, de borde a borde y con las esquinas cuadradas.
- Pantalla: las capturas muestran solo la **página**, porque la pantalla completa es simulada (plan §3, "Pantalla completa (simulada)"). La franja de la hora **no aparece** en ellas. El borde de arriba de cada captura es el borde de abajo de esa franja.

## 1. El ícono (P-1, "Terminado cuando")
| Qué se compara | Diseño (`mockup-icono-c.html:170-176`, F-008 §5.1) | Construido | Resultado |
|---|---|---|---|
| Cuadrícula | `viewBox 0 0 180 180` | `width/height 180`, `viewBox 0 0 180 180` | ✅ |
| Pizarra a sangre | `rect` 180 × 180, `--color-bg` oscuro #142017 | `rect width=180 height=180 fill=#142017` | ✅ |
| Trazo | 15, puntas y uniones redondas, `translate(4 -2)` | Igual | ✅ |
| «a» | círculo (40, 112) r 20 + palo `M60 92v40`, `--color-vowel` #FF7B72 | Igual, `#ff7b72` | ✅ |
| «b» | palo `M82 52v80` + círculo (102, 112) r 20, `--color-consonant` #82B1FF | Igual, `#82b1ff` | ✅ |
| «1» | `M138 66 152 52v80`, `--color-digit` #FFB74D | Igual, `#ffb74d` | ✅ |
| PNG | 180 × 180, sin transparencias, esquinas cuadradas, dibujo a ≥ 12 px de los bordes | La imagen se ve completa, con la pizarra hasta las 4 esquinas y el dibujo lejos de ellas. Las medidas y el alfa los mide TC-115, que está en verde | ✅ |
| Colores nuevos | Ninguno | Los 4 colores son tokens del modo oscuro (`styles.css:39, 49-51`) | ✅ |

## 2. La zona de la hora (`theme-color`, F-008 §5.3)
| Modo | `--color-bg` (`styles.css`) | `theme-color` (`index.html`) | Resultado |
|---|---|---|---|
| Claro | `#ffffff` (l. 5) | `#ffffff`, `media="(prefers-color-scheme: light)"` (l. 8) | ✅ |
| Oscuro | `#142017` (l. 39) | `#142017`, `media="(prefers-color-scheme: dark)"` (l. 9) | ✅ |
- No hay `apple-mobile-web-app-status-bar-style` ni `viewport-fit`, así que la página empieza **debajo** de la hora, como pide §5.3 (no se usa el estilo de hora siempre blanca, que el diseño no acepta). `color-scheme: light dark` está presente. El comentario de `styles.css:2` avisa que `--color-bg` también vive en `index.html`.
- El manifiesto no lleva `background_color` ni `theme_color`, que son de un solo color y podrían dar el destello que prohíbe §5.5. ✅

## 3. Matriz de la revisión visual (design-system §9, filas 1 a 8)
Capturas por estado (C = claro, O = oscuro):
- **E4 recién abierta:** 390 × 797 C/O · 320 × 548 C/O (4)
- **E5 con texto "casa":** 390 × 797 C/O · 320 × 548 C/O (4)
- **E6 teclado abierto (vacío, "casa", frase de 50):** 390 × 449 C/O · 320 × 288 C/O (12)
- **E7 aviso a la vista:** sin teclado 390 × 797 C/O y 320 × 548 C/O; con teclado 390 × 449 C/O y 320 × 288 C/O (8)
- **E9 angosto ("casa"):** 320 × 548 C/O · 360 × 733 C/O (4)

Total: 32 ✅

| # | Fila | E4 | E5 | E6 | E7 | E9 |
|---|---|---|---|---|---|---|
| 1 | Estructura y orden | ✅ Título, `Borrar`, etiqueta, campo vacío, 2 × 2 fichas en 0 con su imagen y sin aviso, en los 4 | ✅ Igual, con "casa" | ✅ Mismo orden y campo con foco (doble borde) en los 12 | ✅ El aviso queda encima de la 1.ª fila de fichas (Números y Otros siguen debajo), igual que `f006-estado-4` | ✅ Igual que E5 |
| 2 | Textos exactos | ✅ `Contapp`, `Borrar`, `Escribe una palabra o frase`, `Vocales`, `Consonantes`, `Números`, `Otros` | ✅ | ✅ | ✅ `¡Uy! Esa letra es de otro idioma. Escribe tu palabra otra vez 😊`, con ¡ ! y emoji. A 320 se parte en 3 líneas, igual que en Safari | ✅ |
| 3 | Estados construidos | ✅ | ✅ | ✅ Vacío, "casa" y frase de 50 | ✅ Con y sin teclado | ✅ 320 y 360 |
| 4 | Valores del dominio | ✅ "0" en las 4 | ✅ 2 / 2 / 0 / 0, con "c a s a" pintada consonante/vocal | ✅ 0/0/0/0 · 2/2/0/0 · frase 17 / 20 / 0 / 1 (los conté a mano: 17 vocales, 20 consonantes, el "." en Otros) | ✅ "sol" pintado; 0 / 0 en Números y Otros | ✅ 2 / 2 / 0 / 0 |
| 5 | Solo tokens | ✅ Mismos colores que VS-005, en C y O | ✅ | ✅ Foco en `--color-primary` (C) y amarillo (O), como en F-007 | ✅ Borde del aviso como en `f006-estado-4` | ✅ |
| 6 | Accesibilidad | ✅ `Borrar` con icono y texto, de ≈ 56 de alto. Etiqueta visible. Grupos con nombre, imagen y color | ✅ | ✅ Foco visible | ✅ Aviso con texto, no solo color | ✅ |
| 7 | Anchos y sin desbordes | ✅ La fila del título empieza a 8 px de la página: 55 px de pantalla a 390 y 28 a 320. Nada se sale a la derecha | ✅ | ✅ **390:** `Borrar`, la línea y las 4 fichas completas; la 2.ª fila termina en ≈ 408, por debajo del límite de 439. **320:** `Borrar` y la línea completos. La frase de 50 ocupa 3 líneas y el campo termina en ≈ 212, por debajo de 278. La 1.ª fila de fichas queda cortada, como permite P-D2 a | ✅ **390:** todo a la vista. **320:** `Borrar`, la línea y el texto del aviso completos; el borde de abajo del aviso toca el final de la ventana, como permite P-D2 a | ✅ 320 y 360 sin desbordes; `Borrar` en la misma fila que el título |
| 8 | Detalles finos | ✅ | ✅ | ✅ | ✅ | ✅ |

- **Capturas de slices anteriores:** el lote 1 solo cambió el `<head>` de `index.html`, el manifiesto y un comentario de `styles.css`. Comparé `f006-estado-4-aviso-y-sol-390x844-claro` con `f008-estado-7-aviso-teclado-390x449-claro`, y `estado-2b-frase-50-320x568-claro` con `f008-estado-6-teclado-frase-50-320x288-claro`: dibujan lo mismo. `color-scheme` no cambió ningún color visible, porque todos salen de tokens.
- Nota: `f008-estado-7-aviso-390x797` (sin teclado) muestra el campo sin foco. Es la variante "teclado cerrado" de F-006 (estado 3) y es correcta.

## Hallazgos
| # | Pantalla | Hallazgo | Severidad |
|---|---|---|---|
| 1 | F-008 §5.4 y §5.6, estado 6 (texto del diseño) | Mi texto habla de "la frase de 50 en 2 líneas" y de un campo que "termina en ≈ 197" a 320. A 320 la frase ocupa **3 líneas** y el campo termina en ≈ 212 (`f008-estado-6-teclado-frase-50-320x288-*`), igual que en Safari desde F-007 (`estado-2b-frase-50-320x568-claro`). Sigue dentro de lo exigido: `Borrar` y la línea completos, ≤ 278. No hay que tocar el código; conviene corregir el texto para que diga "2 líneas a 390; **puede** ser 3 a 320" (L-071) | Mejora futura |

## Lo que la captura no puede mostrar (para la comprobación del usuario en su iPhone, plan §2.6 y F-008 §5.11)
1. **La zona de la hora:** en claro, blanca con la hora **negra**; en oscuro, la pizarra (o negra, aceptable) con la hora **blanca**. La isla o la muesca no tapan el título ni `Borrar`. Que el iPhone pinte la zona con `theme-color` en modo app **no está verificado** en la documentación (plan §2.4).
2. **Destello al abrir** en oscuro (grabación de pantalla). Si hay destello blanco, se consulta (R-3).
3. **La barra ⌃ ⌄ Listo** con el teclado abierto: anotar si aparece. Con ella, la frase de 2 líneas y las 4 fichas deben verse a 390.
4. **La letra real del iPhone:** que la fila del título siga en una línea y que el margen con el teclado (≈ 32 a 39 px) alcance.
5. **"Agregar a inicio":** propone `Contapp` y el dibujo «a b 1». En la pantalla de inicio el nombre no se corta y el ícono se reconoce a 60 y 40 px.
6. Sin barra de Safari con "Abrir como app web" encendido; con el interruptor apagado, abre en Safari.

## Preguntas para el usuario
- Ninguna para este lote.

## Decisiones o lecciones propuestas
- Ninguna nueva. El hallazgo 1 ya está cubierto por L-071, que pide escribir "puede" en lo que depende del ancho de la letra. Fue un descuido mío al aplicarla en §5.4.

## Autorrevisión
**Trabajo C — Rondas:** 1 · **Ronda 1:** 0 ❌

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | Cada fila de §9 en cada estado y cada ancho, con la matriz completa | ✅ | La matriz de la sección 3: filas 1 a 8 × E4, E5, E6, E7, E9, con las 32 capturas listadas por ancho y modo |
| 2 | Cada hallazgo cita la captura y lo que dice el diseño | ✅ | Hallazgo 1: `f008-estado-6-teclado-frase-50-320x288-*` contra F-008 §5.4 y §5.6 |
| 3 | Ningún bloqueante sale de algo que no estaba en el diseño | ✅ | No hay bloqueantes. El único hallazgo es "Mejora futura" |
| 4 | Lo que la captura no puede mostrar quedó listado para el iPhone | ✅ | La lista de 6 puntos (zona de la hora, destello, barra ⌃ ⌄ Listo, letra del iPhone, hoja y pantalla de inicio, interruptor) |

STATUS: DONE

# Revisión visual lote 2 — VS-006
**Fecha:** 2026-12-04 · **Trabajo:** Revisión visual (lote 2: P-4 y P-5, F-009 sin conexión) · **Commit revisado:** b7baacf (CI 47370141535 en verde)

## Resumen
Sin internet, la app **se ve igual que con internet**. Revisé las 12 capturas `f009-…`: estados 1 y 5, a 390 × 797 y 320 × 548, en claro y en oscuro. Las comparé una por una con sus pares de F-008 del lote 1 y **no hay bloqueantes**. Título, `Borrar`, etiqueta, campo, las 4 fichas con su imagen, los colores de cada modo, las letras pintadas y el aviso coinciden. No aparece ningún texto de conexión ni de versión nueva. Hay **una sola diferencia visible**: el doble borde de foco en el campo de las 4 capturas del estado 1. No viene de la app sino de la prueba que toma la captura, y la dejo como **mejora futura** (hallazgo 1).

## Archivos revisados
- 12 capturas en `_project/slices/VS-006/evidence/capturas/lote-2/*/f009-*.png`.
- Pares del lote 1: `f008-estado-4-recien-abierta-*`, `f008-estado-5-con-texto-*` y `f008-estado-7-aviso-*`, a 390 × 797 y 320 × 548, en claro y en oscuro. Como referencia del foco aprobado, `f008-estado-6-teclado-vacio-390x449-claro`.
- Diseño aprobado: F-009 §5.1 (estados 1 y 5), §5.2 y §5.3; F-008 §5; `design-system.md` §8 y §9 (por medio de la matriz del lote 1).
- Para saber de dónde sale el foco: `tests/e2e/captures.spec.ts:497-579` (`OFFLINE_STATES` y `openWithoutInternet`) y `src/main.ts:109-118`.
- **No verificado por mí:** que el lote 2 no cambió pantallas, textos ni CSS. No tengo acceso a `git diff`, así que me baso en lo que dijo el Manager. Las capturas son consistentes con eso: mismas medidas, mismas posiciones y mismos colores que las del lote 1.

## Cómo revisar
- Abra lado a lado `f009-estado-1-sin-conexion-vacio-390x797-claro.png` (lote 2) y `f008-estado-4-recien-abierta-390x797-claro.png` (lote 1). Solo cambia el borde del campo: doble y verde en la primera, simple y gris en la segunda.
- Abra `f009-estado-5-sin-conexion-pinguino-390x797-claro.png` junto a `f008-estado-5-con-texto-390x797-claro.png`. Cambia solo la palabra ("pingüino" o "casa") y sus conteos.

## 1. Comparación sin conexión ↔ con conexión (plan §4, fila 2)
| Captura F-009 (sin conexión) | Par F-008 (con conexión, lote 1) | ¿Diferencia visible? |
|---|---|---|
| `estado-1-sin-conexion-vacio` 390 × 797 C/O, 320 × 548 C/O | `estado-4-recien-abierta`, mismos tamaños y modos | **Solo el campo:** en F-009 tiene el doble borde de foco (`--color-primary` en claro y amarillo en oscuro), y en F-008 el borde simple. Todo lo demás está en la misma posición y con el mismo color: título, `Borrar` de 56 de alto, etiqueta, fichas en 0 con su imagen, sin aviso. Ver hallazgo 1 |
| `estado-5-sin-conexion-pinguino` 390 × 797 C/O, 320 × 548 C/O | `estado-5-con-texto` ("casa"), mismos tamaños y modos | **Ninguna** fuera del texto: misma estructura, campo sin foco, fichas en el mismo lugar. "pingüino" se pinta p·n·g·n en consonante e i·ü·i·o en vocal, con 4 / 4 / 0 / 0 |
| `estado-5-sin-conexion-aviso` 390 × 797 C/O, 320 × 548 C/O | `estado-7-aviso`, mismos tamaños y modos | **Ninguna** en el aviso: misma caja, mismo borde por modo, mismo texto y mismo corte de línea (2 líneas a 390, 3 a 320). Solo cambia el campo: vacío en F-009 y con "sol" en F-008. Es así por la secuencia de la captura (la foto es justo después de la "ç", sin escribir "sol"), y el campo vacío con el aviso es el estado aprobado de F-006 (estado 3, teclado cerrado). No es una diferencia de la app |

## 2. Matriz de la revisión visual (design-system §9, filas 1 a 8)
Capturas (C = claro, O = oscuro):
- **E1 abierta sin conexión (vacío):** 390 × 797 C/O · 320 × 548 C/O (4)
- **E5a "pingüino" sin conexión:** 390 × 797 C/O · 320 × 548 C/O (4)
- **E5b aviso tras "ç" sin conexión:** 390 × 797 C/O · 320 × 548 C/O (4)

Total: 12 ✅ (E1 con la mejora futura del hallazgo 1)

| # | Fila | E1 · 390 C/O | E1 · 320 C/O | E5a · 390 C/O | E5a · 320 C/O | E5b · 390 C/O | E5b · 320 C/O |
|---|---|---|---|---|---|---|---|
| 1 | Estructura y orden | ✅ Título, `Borrar`, etiqueta, campo vacío, 2 × 2 fichas en 0 con su imagen, sin aviso (F-009 §5.1 estado 1) | ✅ Igual | ✅ Igual que F-008 E5 | ✅ | ✅ El aviso queda encima de la 1.ª fila de fichas, y Números y Otros siguen debajo, como en F-008 E7 | ✅ |
| 2 | Textos exactos | ✅ `Contapp`, `Borrar`, `Escribe una palabra o frase`, `Vocales`, `Consonantes`, `Números`, `Otros`. **Ningún** "Sin conexión", "Sin internet", "Hay una versión nueva" ni "Actualizar" (§5.2) | ✅ | ✅ | ✅ | ✅ `¡Uy! Esa letra es de otro idioma. Escribe tu palabra otra vez 😊`, con ¡ ! y emoji, sin texto de conexión | ✅ Partido en 3 líneas, igual que F-008 E7 a 320 |
| 3 | Estados construidos | ✅ Estado 1 | ✅ | ✅ Estado 5 (escribir) | ✅ | ✅ Estado 5 (aviso) | ✅ |
| 4 | Valores del dominio | ✅ "0" en las 4 | ✅ | ✅ 4 / 4 / 0 / 0, "pingüino" pintado vocal/consonante, con la ü como vocal | ✅ | ✅ Campo vacío y 0 / 0 en Números y Otros (la "ç" borró todo) | ✅ |
| 5 | Solo tokens | ✅ Mismos colores que F-008 E4 en C y O. El foco es el token aprobado (igual que `f008-estado-6-teclado-vacio`) | ✅ | ✅ Mismos colores de letras que F-008 E5 | ✅ | ✅ Borde del aviso en verde (C) y amarillo (O), como F-008 E7 | ✅ |
| 6 | Accesibilidad | ✅ `Borrar` con icono y texto, ≈ 56 de alto. Etiqueta visible. Grupos con nombre, imagen y color. Foco visible | ✅ | ✅ | ✅ | ✅ Aviso con texto, no solo color | ✅ |
| 7 | Anchos y sin desbordes | ✅ Nada se sale a la derecha y `Borrar` está completo | ✅ `Borrar` en la fila del título; "Consonantes" cabe en su ficha | ✅ | ✅ | ✅ | ✅ El aviso completo, por encima de la 2.ª fila |
| 8 | Detalles finos | ⚠️ Doble borde de foco (hallazgo 1) | ⚠️ Igual | ✅ | ✅ | ✅ | ✅ |

## Hallazgos
| # | Pantalla | Hallazgo | Severidad |
|---|---|---|---|
| 1 | F-009 estado 1, las 4 capturas `f009-estado-1-sin-conexion-vacio-*` | F-009 §5.1 dice "igual que F-008 estado 4", y ese estado tiene el campo **sin foco** (`f008-estado-4-recien-abierta-*`, borde simple). Las capturas muestran el campo **con foco** (doble borde). **La causa es la prueba, no la app.** `openWithoutInternet` hace `field.focus()` (`captures.spec.ts:556`) y el estado 1 no hace `blur()` (`:505-508`), mientras que el estado 5 sí lo hace (`:515` y `:527`). La app no pone el foco al abrir: el único `focus()` está en `clearAll` (`main.ts:117`). Además, el campo con foco es un estado aprobado (F-008 E6). Propuesta: agregar `await app.field.blur()` en el `reach` del estado 1, para que la evidencia muestre exactamente el estado aprobado. Es una línea de la prueba, no código de la app, y puede ir en el próximo lote o al cierre | Mejora futura |

## Lo que la captura no puede mostrar (para TC-129 en el iPhone, F-009 §5.5)
1. Con **modo avión de verdad**, que la app abra desde el ícono con la pantalla completa y las 4 imágenes, en claro y en oscuro. Las capturas simulan la red caída en un servidor de prueba, no el modo avión.
2. **Mientras abre** sin internet: pantalla lisa, sin destello blanco en oscuro, y la app a la vista en 3 s o menos (grabación de pantalla).
3. Con un **wifi sin internet**, si se puede: que abra en 3 s o menos.
4. La **versión nueva** se ve en la primera apertura con internet después de publicarla.
5. En ningún momento aparece un mensaje de conexión de la app. El avión ✈ de la zona de la hora lo pone el iPhone, no la app.
6. Que el teclado real abra al tocar el campo sin conexión, igual que con conexión.

## Preguntas para el usuario
- Ninguna para este lote.

## Decisiones o lecciones propuestas
- **Lección (para el Manager):** cuando una captura debe mostrar "igual que el estado X", la prueba que la toma debe dejar el foco igual que en X: con foco o sin foco, pero siempre explícito. Si no, aparecen diferencias visibles que no son de la app y que hay que investigar. En este lote el foco quedó puesto por la preparación compartida (`openWithoutInternet`).

## Autorrevisión
**Trabajo C — Rondas:** 1 · **Ronda 1:** 0 ❌

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | Cada fila de §9 en cada estado y cada ancho, con la matriz completa | ✅ | Matriz de la sección 2: filas 1 a 8 × E1, E5a y E5b, a 390 y 320, en claro y en oscuro (12 capturas). Además, la tabla de la sección 1 compara cada captura con su par de F-008 |
| 2 | Cada hallazgo cita la captura y lo que dice el diseño | ✅ | Hallazgo 1: `f009-estado-1-sin-conexion-vacio-*` contra F-009 §5.1 ("igual que F-008 estado 4") y `f008-estado-4-recien-abierta-*`, con las líneas de la prueba y de `main.ts` |
| 3 | Ningún bloqueante sale de algo que no estaba en el diseño | ✅ | No hay bloqueantes. El hallazgo 1 es "Mejora futura": no viene de la app, y el foco es un estado aprobado (fila 8, detalle que no cambia el uso) |
| 4 | Lo que la captura no puede mostrar quedó listado para el iPhone | ✅ | La lista de 6 puntos (modo avión real, mientras abre, wifi sin internet, versión nueva, ningún mensaje, teclado real) |

STATUS: DONE
