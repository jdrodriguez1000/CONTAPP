# Diseño de feature — VS-005
**Fecha:** 2026-12-02 · **Trabajo:** Diseño de feature (F-007, botón para borrar todo)

## Resumen
- **Debajo de las fichas no cabe:** con el teclado abierto quedan ≈ 25 px y el botón necesita 68 (56 de alto más 12 de separación).
- **Hay dos lugares que cumplen CA-60 sin romper D-021**, así que no hace falta que el usuario elija entre D-021 y el botón:
  - **A (recomendada):** en la fila del título. La página baja 14 px y con el teclado abierto quedan ≈ 10 px de margen.
  - **B:** al lado del campo. La página no baja, pero el campo se angosta: en 2 líneas caben ≈ 40 caracteres en vez de ≈ 50.
- **Texto recomendado:** `Borrar`. **Ícono recomendado:** un borrador de tablero.
- **Sin colores nuevos.** Hay 4 tokens nuevos, entre ellos `--size-touch-button`.

## Archivos creados o modificados
- `_project/features/F-007.md` — **solo la sección 5**: elecciones pendientes, 5.1 a 5.12 (por qué no va abajo, opciones A y B con bocetos y medidas, texto, ícono, cómo se ve, comportamiento, 8 estados, anchos, accesibilidad, lo que solo confirma el iPhone, componentes y transiciones). Queda `Aprobación del diseño: Pendiente`.
- `_project/design/F-007/mockup-a.html` — maqueta de la opción A: muestrario de texto e ícono (sección 0), estados 1 a 8 en claro y oscuro, a 390 × 844 (con y sin teclado), 360 × 780 y 320 × 568, y "Pruébalo" (se puede escribir, tocar el botón y ver que el aviso se queda).
- `_project/design/F-007/mockup-b.html` — el mismo archivo con `OPTION = 'b'` (al lado del campo).
- `_project/design-system.md` — marcado **"[VS-005, pendiente de aprobación]"**:
  - §4: tokens `--size-touch-button` (56), `--size-button-icon` (24), `--focus-ring-width` (3) y `--focus-ring-offset` (2). El anillo de foco se usa ahora en un segundo lugar, así que sale de las medidas fijas (D-014);
  - §5: componente `ClearButton`; §7: orden con el botón; §8: verbo "Borrar"; §9: accesibilidad; §10: historial.

## Cómo revisar
- **Abrir `mockup-a.html` y `mockup-b.html` lado a lado.**
  - Sección 3 (teclado abierto): en la A se ven las 4 fichas con la frase de 50; en la B, la frase pasa a 3 líneas y la 2.ª fila queda detrás del teclado. Ese es el costo de la B.
  - Sección 4: el aviso nunca tapa el botón, y después de tocarlo el mismo aviso sigue.
- **Sección 0:** comparar `Borrar` / `Borrar todo` y borrador / papelera a 390 y a 320.
- **Sección 9 "Pruébalo":** escribir, tocar el botón y comprobar que el cursor sigue en el campo.
- **Capturas que pido al Manager** (yo no puedo tomarlas): de cada maqueta, las secciones 0, 3, 4, 5 y 8, para comprobar que el título y el botón caben a 320 y que la frase de 50 se ve como digo.

## Preguntas para el usuario
1. **¿Dónde va el botón?**
   - **A, fila del título (mi recomendación):** el campo sigue igual de ancho (la frase de 50 en 2 líneas), el aviso nunca lo tapa y queda en un rincón fijo, fácil de encontrar. Contra: queda arriba, lejos del pulgar con una sola mano, y con el teclado abierto el margen baja a ≈ 10 px (lo confirma la foto; si no alcanza, hay una salida en F-007 §5.2).
   - **B, al lado del campo:** la página no se mueve y el botón queda junto a lo que borra. Contra: caben ≈ 40 caracteres en 2 líneas en vez de ≈ 50, y la frase de prueba de VS-002 tendría que cambiar.
2. **¿Qué dice el botón?**
   - **`Borrar` (mi recomendación):** corto, es la palabra del salón y cabe con holgura en todos los anchos.
   - **`Borrar todo`:** más exacto, pero a 320 px en la opción A queda justo y puede bajar a otra línea.
3. **¿Qué ícono lleva?**
   - **Borrador de tablero (mi recomendación):** va con la pizarra y con "Borrar".
   - **Papelera:** más conocida en los celulares, pero se lee como "botar a la basura".

## Decisiones o lecciones propuestas
- **Decisión (al aprobar):** "Diseño de VS-005: botón `ClearButton` en <lugar elegido>, texto <elegido>, ícono <elegido>; verbo 'Borrar' para toda la app; sin confirmación ni mensaje; presionado en `--color-text` / `--color-bg`; tokens `--size-touch-button`, `--size-button-icon`, `--focus-ring-width` y `--focus-ring-offset`."
- **Glosario (para el Manager):** se usa `ClearButton` / `clearButton`, como propuso el architect. Si se elige A, también `TitleRow` (la fila del título con el botón).
- **Para el planner:**
  - en la A, `KEYBOARD_LIMIT` (≤ 417) sigue sirviendo, con ≈ 7 px de sobra (fin ≈ 409,8);
  - en la B, el aviso debe colocarse debajo de la fila del campo y botón, a todo el ancho, no solo debajo del campo;
  - si la técnica que mantiene el teclado abierto impide el estado presionado, manda P-5 (F-007 §5.7).
- **Lección candidata:** "Antes de buscar sitio para un control nuevo, medir el espacio libre a los lados (fila del título, lado del campo) y no solo abajo: abajo es donde el teclado se come el espacio." Por qué: el riesgo de `VS-005.md` §5 se resolvió sin tocar D-021 al mirar a lo ancho.

## Autorrevisión
**Trabajo B — Rondas:** 2 · **Ronda 1:** 5 ❌ (puntos 3, 6, 7 y 15) → corregí:
- el símbolo "⌫" del boceto, que se confundía con la tecla de borrar una letra (punto 15);
- la frase "el ícono ya dice todo", que no era cierta (punto 3);
- faltaba cómo queda `Borrar todo` en la opción B (punto 7);
- la zona táctil sin decir con qué texto se midió (punto 7);
- faltaba el anillo de foco en la opción A, que entra 5 px en la fila de la etiqueta (punto 6).

Además, antes de la ronda corregí 2 cifras de "sobran" en §5.9 (390 y 360) que no restaban los 12 px de separación.

**Ronda 2:** 0 ❌. Lo que queda abierto son las 3 elecciones del usuario.

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | Cada CA visible tiene su elemento o estado | ✅ | CA-49 → 5.4, 5.5, 5.6, estado 1 · CA-50 y CA-51 → estado 6 · CA-52 → estado 6 y "Pruébalo" · CA-53 → estado 6 (cursor y teclado) · CA-54 → 5.7 (segundo toque) · CA-55 → estado 2 · CA-56, CA-58 y CA-59 → el resultado es el estado 6 o 2 (no tienen nada propio en pantalla) · CA-57 → estado 4 · CA-60 → estados 3 y 8, 5.2, 5.3 y 5.9 · CA-61 → 5.10 · CA-62 → 5.11 |
| 2 | Todos los estados con su disparador y dónde están dibujados | ✅ | Tabla 5.8: 8 estados con "Qué lo provoca" y sección de maqueta; cargando y error no existen (C-010); el éxito es el estado 6 |
| 3 | Textos exactos | ✅ | `Borrar` / `Borrar todo` deletreados en 5.4; aviso sin cambios (F-006 §5.4); demás textos de F-003 §5.6. CA-49 pide "el texto exacto aprobado": queda fijo cuando el usuario elija |
| 4 | Mismo verbo en toda la app | ✅ | Grep de `Borrar`/`Limpiar`/`Eliminar` en `_project/features`: solo aparece en F-007. No hay otros botones; §8 fija "Borrar" |
| 5 | Solo tokens en la maqueta | ✅ | Grep de `\d+(px\|em)` y `#hex` en `mockup-a.html`: dentro de la pantalla (sección 3 del CSS) solo aparecen medidas aprobadas: 480 px, 2 px número–nombre, la fórmula del campo con 1,3em y los altos de línea. Todo lo demás está en la página de la maqueta (marco, Safari, dedo) o en las definiciones de tokens. `stroke-width` 2,4 es parte del dibujo del ícono, como los SVG de `GroupImage`. `mockup-b.html` es el mismo CSS |
| 6 | Contraste, 44 px, etiquetas, nunca solo color, foco | ✅ | Texto e ícono sobre el fondo 6,54:1 en claro (recalculado: L verde 0,1105) y 12,6:1 en oscuro · fondo contra la pantalla 6,5 / 12,6 · presionado 16,65:1 en claro (recalculado: L 0,01305) y 15,4:1 en oscuro · anillo 6,5 / 12,6. Zona ≥ 56 × 56. Nombre = texto visible, ícono `aria-hidden`. Texto e ícono, nunca solo color. Anillo de 3 px |
| 7 | Anchos 320, 360 y 390 | ✅ | §5.9: A sobran ≈ 116 / 86 / 52 (`Borrar todo` a 320: ≈ 7, "puede"); B campo ≈ 272 / 242 / 207. Maqueta sección 8 con 320 y 360 |
| 8 | Lo que depende del ancho de la letra dice "puede" con los dos casos | ✅ | §5.9: `Borrar todo` a 320 (cabe / baja de línea); frase de 50 en B (2 / 3 líneas); margen de A (≈ 10 a 17); §5.6: el anillo puede rozar la etiqueta |
| 9 | Cada transición dice qué la comprueba | ✅ | §5.12: tocar → vacío (E2E y capturas 1 y 6), presionado (`mouse.down()` y foto), foco al campo (TC-105), teclado abierto (foto TC-114), aviso que se queda (TC-109), alto del campo (TC-102) |
| 10 | Lo que solo confirma el iPhone real, listado | ✅ | §5.11: 6 puntos (teclado abierto, margen de A o líneas de B, presionado y gris, zoom y toque largo, CA-62, VoiceOver) |
| 11 | Formato de los valores del dominio | ✅ | Los conteos siguen siendo "0" (design-system §6); el botón no muestra valores |
| 12 | Componentes nuevos en `design-system.md` y avisados | ✅ | `ClearButton` (§5), `TitleRow` (opción A, en §5 de `design-system.md` y F-007 §5.12), 4 tokens (§4), marcados como pendientes; avisados arriba |
| 13 | Solo la sección 5; nada fuera de la slice | ✅ | Ediciones en F-007 entre "## 5." y "## 6."; ninguna función ni pantalla nueva (el zoom y el toque largo quedan como bordes de §6) |
| 14 | `Aprobación del diseño: Pendiente` | ✅ | F-007 §5, primera línea |
| 15 | El tester y el coder pueden trabajar sin preguntar | ✅ | Estados 1 a 8: sí. Cada uno tiene disparador, aspecto con tokens, medidas y maqueta. Las dos opciones están completas, así que lo único abierto son las 3 elecciones del usuario |
| 16 | Prueba del usuario real | ✅ | "El maestro (o el niño) termina una palabra, toca una vez el botón verde 'Borrar' y escribe la siguiente sin tocar nada más: un toque." Cumple el principio 1 (pocos toques) y el 4 (poco texto, nada ambiguo: ícono más palabra) |

STATUS: DONE

# Respuestas del usuario y limpieza
**Fecha:** 2026-12-02 · **Trabajo:** Diseño de feature (cierre de las elecciones)

## Resumen
El usuario eligió la **opción A** (botón en la fila del título), el texto **`Borrar`** y el ícono **borrador de tablero**, y aprobó el diseño de F-007. En esta sola entrega dejo cada archivo con solo lo elegido. No toqué la línea `Aprobación del diseño: Pendiente` de F-007 §5: la escribe el Manager.

## Archivos modificados
- `_project/features/F-007.md` — **solo §5**:
  - "Elecciones pendientes" pasa a "Elecciones del usuario (2026-12-02)", y la maqueta del diseño es `mockup-a.html`;
  - §5.1 habla solo del lugar elegido; §5.2 lleva el título "Dónde va: en la fila del título". La salida si la foto muestra la 2.ª fila cortada ya no es "pasar a la opción B", sino quitar los 8 px de arriba y, si tampoco alcanza, volver a preguntar al usuario;
  - §5.3 se reduce a "Descartada: opción B", con su motivo;
  - §5.4 queda solo con `Borrar` (`Borrar todo` va en la lista de descartados); §5.5 queda solo con el borrador (la papelera, descartada), con el dibujo exacto `ICONS.eraser`;
  - §5.6, §5.9, §5.10, §5.11 y §5.12: se quitan las columnas, cifras y casos de la opción B y de `Borrar todo`. §5.9 queda con 390 / 360 / 320 de la fila del título.
- `_project/design-system.md`:
  - sin marcas "[VS-005, pendiente]";
  - §4: los 4 tokens quedan como VS-005. El anillo de foco **sale de la lista de medidas fijas** (D-014) y su nota usa los tokens. El uso de `--space-2` ya no dice "título → etiqueta": la etiqueta va pegada a `TitleRow`;
  - §5: `TitleRow` y `ClearButton` pasan a la **tabla de componentes**, solo con lo elegido. `AppTitle` dice que vive dentro de `TitleRow`. La regla de botones ya habla del token como existente;
  - §7: un solo orden (título y botón → etiqueta → campo → fichas);
  - §8: verbo "Borrar" y texto exacto `Borrar`;
  - §9: el botón en "Zonas táctiles" y en "Foco visible"; el alto del campo pasa de "≈ 90 px" a "≈ 82 px", el valor vigente desde VS-002 (F-003 §5.3), que estaba desactualizado;
  - §10: una fila nueva; también la fecha de "Última actualización".
- `_project/design/F-007/mockup-a.html`:
  - encabezado y título marcados "elegida", con la etiqueta "Se construye SOLO 'Borrar' + borrador";
  - la sección 0 queda como registro, con `Borrar todo` y la papelera marcados como descartados (también en el selector de "Pruébalo" y en la pantalla de 320 de la sección 8).
- `_project/design/F-007/mockup-b.html` — **sin borrarlo**: título, aviso al inicio de la página, etiqueta y comentario dicen "Opción B DESCARTADA · Solo registro: NO se construye".

## Cómo revisar
- En F-007 §5, buscar "opción B", "recomend", "papelera" y "`Borrar todo`": solo aparecen en las líneas que dicen que están descartados (§5.3, §5.4, §5.5) o que los elige (línea de elecciones).
- En `design-system.md`, buscar "VS-005, pendiente": solo queda en la fila de historial del primer cambio (2026-12-02), que no se reescribe porque el historial solo se agrega.
- Abrir `mockup-a.html` (encabezado "elegida") y `mockup-b.html` (aviso amarillo arriba).

## Preguntas para el usuario
- Ninguna.

## Decisiones o lecciones propuestas
- **Decisión para registrar:** "Diseño de VS-005: `ClearButton` con el texto `Borrar` y un borrador de tablero, en la fila del título (`TitleRow`, la etiqueta pegada a la fila); verbo 'Borrar' para toda la app; sin confirmación ni mensaje; presionado en `--color-text` / `--color-bg`; tokens `--size-touch-button`, `--size-button-icon`, `--focus-ring-width` y `--focus-ring-offset`; opción B (al lado del campo) descartada."
- **Glosario (Manager):** `ClearButton` / `clearButton` y `TitleRow`.

## Autorrevisión
**Trabajo B (limpieza) — Rondas:** 1 · **Ronda 1:** 0 ❌. Uso los puntos que cambian con la limpieza; los demás siguen como en la autorrevisión anterior.

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 3 | Textos exactos | ✅ | Solo `Borrar` (F-007 §5.4, `design-system.md` §8) |
| 5 | Solo tokens en la maqueta | ✅ | Solo cambiaron textos de la página de la maqueta y comentarios; el CSS de la pantalla no se tocó |
| 7 | Anchos | ✅ | §5.9: sobran ≈ 116 / 86 / 52 a 390 / 360 / 320 |
| 8 | "Puede" en lo que depende de la letra | ✅ | §5.9: margen con el teclado (≈ 10 a 17) y la fila del título a 320 (cabe / baja de línea) |
| 12 | Componentes en `design-system.md` | ✅ | `TitleRow` y `ClearButton` en la tabla de §5, sin marcas |
| 13 | Solo §5 de F-007 | ✅ | Las ediciones van entre "## 5." y "## 6."; §2, §6 y §7 sin tocar |
| 14 | Línea de aprobación | ✅ | Sigue `**Aprobación del diseño:** Pendiente`, sin tocar (la cambia el Manager) |
| 15 | El tester y el coder pueden trabajar sin preguntar | ✅ | Ya no queda ninguna elección abierta: un lugar, un texto, un ícono y el dibujo exacto (`ICONS.eraser`) |

STATUS: DONE

# Revisión visual — lote 1
**Fecha:** 2026-12-02 · **Trabajo:** Revisión visual · **Lote:** 1 (paso P-1) · **Commit:** a735c75

## Resumen
Revisé las **26 capturas de F-007** del lote 1 contra F-007 §5 (aprobado, D-050), `mockup-a.html` y `design-system.md`, y 12 capturas de regresión de VS-001 a VS-004. **Ningún bloqueante, ninguna pega menor y ninguna sugerencia.** El botón `Borrar` con el borrador queda en la fila del título, en el lugar, el tamaño, los colores y el orden aprobados, en claro y en oscuro, a 390, 360 y 320 px. Con el teclado abierto se ven las 4 fichas, y con el aviso a la vista el botón no queda tapado. El botón no rompe ninguna pantalla anterior. Lo único de §5.9 que todavía no está en el código (`flex-wrap` en la fila y `nowrap` en el botón) está planeado en **P-7 (lote 3)**, así que no es un hallazgo de este lote.

## Archivos creados o modificados
- `_project/slices/VS-005/reports/designer.md` — esta sección (agregada al final).

## Cómo revisar
- Abrir `f007-estado-1-con-texto-390x844-claro.png` al lado de la sección 1 de `_project/design/F-007/mockup-a.html`: botón verde `Borrar` arriba a la derecha, la etiqueta pegada debajo y las fichas igual que antes.
- Abrir `f007-estado-3-teclado-frase-50-390x427-claro.png` / `-oscuro.png`: la 2.ª fila de fichas termina en ≈ 409 px de 427 (§5.2 decía ≈ 409,8).
- Abrir `f007-estado-5-presionado-390x844-claro.png` / `-oscuro.png`: el botón casi negro con la letra blanca en claro, y casi blanco con la letra verde pizarra en oscuro.

## Qué medí en las capturas (contra §5.2, §5.4 y §5.6)
| Medida | Diseño | Captura | Resultado |
|---|---|---|---|
| Botón a 390: arriba, alto, ancho, borde derecho | 8 · 56 · ≈ 115 · 374 (margen 16) | ≈ 8–64 · 56 · ≈ 116 · ≈ 374 (`f007-estado-1-…-390x844-claro`) | ✅ |
| Botón a 320 (letra de 18 px) | ≈ 109 de ancho | ≈ 110 (194–304) (`f007-estado-8-angosto-320x568-claro`) | ✅ |
| Botón a 360 | Letra de 20 px, sobran ≈ 86 | ≈ 116 de ancho (228–344), en la misma fila del título (`f007-estado-8-angosto-360x780-claro`) | ✅ |
| Inicio del campo | 95,4 | ≈ 96 | ✅ |
| Fin de la 2.ª fila de fichas (teclado, frase de 50) | ≈ 409,8 | ≈ 409, dentro de los 427 visibles (`f007-estado-3-teclado-frase-50-390x427-*`) | ✅ |
| Botón → campo | 31,4 (≥ 12) | ≈ 32 (64 → 96) | ✅ |
| Título centrado en la fila | Centro en 36 | ≈ 37 | ✅ |
| Anillo de foco: 3 px separado 2 px, sin salirse de la página | Sobresale 5 px; cabe en los márgenes de 8 y 16 | Arriba llega a ≈ 3 px y a la derecha a ≈ 379 px; abajo no toca las letras de la etiqueta (`f007-estado-7-foco-390x844-*`) | ✅ (el "puede rozar" de §5.6 no pasa con esta letra) |

En el código (`src/styles.css`, `index.html`), solo para confirmar lo que se ve: el ícono es exactamente `ICONS.eraser` de la maqueta (mismos 3 trazos, `stroke-width` 2,4, puntas redondeadas, `aria-hidden="true"`). `.clear-button` y `.title-row` usan **solo tokens**: `--size-touch-button`, `--size-button-icon`, `--space-2`, `--space-3`, `--radius-input`, `--color-primary`, `--color-on-primary`, `--color-text`, `--color-bg`, `--color-focus`, `--focus-ring-width` y `--focus-ring-offset`. Lo único sin token es el alto de línea 1,3, una medida fija ya aprobada (§4). El botón quita el gris del iPhone y no tiene hover.

## Matriz de la revisión (fila del skill design-system §9 × estado × ancho)
Capturas: `_project/slices/VS-005/evidence/capturas/lote-1/…/f007-estado-<n>-*.png`. **C** = claro, **O** = oscuro. ✅ = coincide con lo aprobado.

| Estado (§5.8) → captura | 1 Estructura | 2 Textos | 3 Estado construido | 4 Valores | 5 Tokens | 6 Accesibilidad | 7 Anchos | 8 Detalles finos |
|---|---|---|---|---|---|---|---|---|
| 1 Con texto · 390×844 C / O | ✅ | ✅ `Borrar` | ✅ | ✅ 2/2/0/0 | ✅ | ✅ | ✅ | ✅ |
| 1 Con texto · 320×568 C / O | ✅ | ✅ | ✅ | ✅ 2/2/0/0 | ✅ letra de 18 px | ✅ | ✅ sin desplazamiento | ✅ |
| 2 Vacío · 390×844 C / O | ✅ igual que en el 1 | ✅ | ✅ | ✅ 0/0/0/0 | ✅ | ✅ | ✅ | ✅ |
| 2 Vacío · 320×568 C / O | ✅ | ✅ | ✅ | ✅ 0/0/0/0 | ✅ | ✅ | ✅ | ✅ |
| 3 Teclado · vacío · 390×427 C / O | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ anillo del campo | ✅ las 4 fichas a la vista | ✅ |
| 3 Teclado · "casa" · 390×427 C / O | ✅ | ✅ | ✅ | ✅ 2/2/0/0 | ✅ | ✅ | ✅ | ✅ |
| 3 Teclado · frase de 50 · 390×427 C / O | ✅ | ✅ | ✅ | ✅ 17/20/0/1 | ✅ | ✅ | ✅ termina en ≈ 409 | ✅ |
| 4 Aviso a la vista · 390×844 C / O | ✅ el aviso sobre la 1.ª fila, el botón sin tapar | ✅ texto del aviso exacto | ✅ (antes de tocar; el 4b es del lote 2) | ✅ | ✅ | ✅ | ✅ | ✅ |
| 4 Aviso a la vista · 320×568 C / O | ✅ | ✅ (el aviso en 3 líneas, como en VS-004) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 5 Presionado · 390×844 C / O | ✅ | ✅ | ✅ | ✅ | ✅ `--color-text` / `--color-bg` | ✅ 16,7:1 / 15,4:1 | ✅ | ✅ sin anillo con el toque |
| 7 Con foco · 390×844 C / O | ✅ | ✅ | ✅ | ✅ | ✅ `--color-focus` | ✅ anillo visible | ✅ el anillo cabe | ✅ |
| 8 Angosto · 360×780 C / O | ✅ en una fila | ✅ | ✅ | ✅ | ✅ letra de 20 px | ✅ | ✅ | ✅ |
| 8 Angosto · 320×568 C / O | ✅ en una fila | ✅ | ✅ | ✅ | ✅ letra de 18 px | ✅ | ✅ | ✅ |
| 6 Después de tocarlo · 4b | — | — | Lote 2 (no se revisa aquí) | — | — | — | — | — |

**Contraste (fila 6):** no hay colores nuevos. Los pares son los de §5.6, ya calculados: el texto y el ícono sobre el botón 6,5:1 / 12,6:1; el botón contra la pantalla 6,5:1 / 12,6:1; presionado 16,7:1 / 15,4:1; el anillo 6,5:1 / 12,6:1. Las capturas muestran esos tokens: verde `#1F6B33` con la letra blanca, amarillo `#FFDD55` con la letra verde pizarra, y presionado `#112211` / `#F5F5EE`. **Zona táctil:** 56 de alto y ≥ 110 de ancho en todos los anchos. **Nunca solo color:** el ícono va siempre con la palabra `Borrar`.

**Regresión (VS-001 a VS-004, solo ver que el botón no rompe nada):** revisé `f006-estado-2-aviso-teclado-abierto-390x427-claro`, `f006-estado-3-aviso-teclado-cerrado-320x568-oscuro`, `estado-5-ocho-lineas-abajo-320x568-claro`, `estado-6-limite-100-320x568-oscuro`, `estado-2b-teclado-frase-50-390x427-oscuro` y `estado-4b-letra-en-espera-320x568-claro`. En todas, el botón queda en la fila del título y no se cruza con el título, la etiqueta ni el campo. El campo de 5 líneas, el límite de 100 y el aviso a 320 se ven completos. Las fichas solo bajan los 14,4 px previstos, y con el teclado abierto siguen dentro de los 427 px. ✅

## Hallazgos
| # | Pantalla | Hallazgo | Severidad |
|---|---|---|---|
| — | — | Ninguno | — |

**Nota (no es hallazgo):** el código todavía no tiene `flex-wrap: wrap` en `.title-row` ni `white-space: nowrap` / `flex: none` en `.clear-button`. Es la salida de §5.9 para una letra mucho más ancha. Está planeado en **P-7 (lote 3)**, según `plan.md`. En las capturas de este lote no se nota, porque el botón cabe en la fila en los 3 anchos. Lo reviso en el lote 3.

## Lo que la captura no puede mostrar (para el iPhone real, TC-114)
1. **La letra:** las capturas se tomaron con la letra de respaldo del motor de pruebas, no con SF Pro. El ancho del botón (≈ 116 / 110) y el margen con el teclado (≈ 18 px en la captura) pueden variar entre ≈ 10 y ≈ 17 px con SF Pro (§5.9). Lo confirma la foto (§5.11, punto 2).
2. **El estado presionado en Safari** y que no aparezca el gris del iPhone (§5.11, punto 3). La captura se tomó con `mouse.down()`.
3. **El teclado sigue abierto** después de tocar el botón (P-5), que es del lote 2, y el **zoom con dos toques seguidos** (P-6).
4. **VoiceOver** dice "Borrar, botón" y no lee el ícono.
5. Que el borrador se **entiende** al tamaño real (24 px) y que se acierta al primer toque (CA-62).

## Preguntas para el usuario
- Ninguna.

## Decisiones o lecciones propuestas
- Ninguna nueva. (Acierto que se puede anotar si el Manager lo ve útil: medir en la captura las cotas de la tabla de §5.2, como el inicio del campo y el fin de la 2.ª fila, confirma el diseño con cifras y no "a ojo".)

## Autorrevisión
**Trabajo C — Rondas:** 1 · **Ronda 1:** 0 ❌

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | Revisé cada fila del skill (§9) en cada estado y cada ancho, con la matriz completa | ✅ | Matriz de arriba: las 8 filas × 13 combinaciones de estado y ancho (26 capturas, claro y oscuro). El estado 6 / 4b queda marcado "lote 2" |
| 2 | Cada hallazgo cita la captura y lo que dice el diseño aprobado | ✅ | No hay hallazgos. Cada ✅ de la tabla de medidas cita su captura y su cifra de §5.2 / §5.4 / §5.6 |
| 3 | Ningún "Bloqueante" se basa en algo fuera del diseño aprobado | ✅ | 0 bloqueantes. Lo de `flex-wrap` / `nowrap` sí está en el diseño aprobado, pero también en el plan (P-7, lote 3), así que no se marca en este lote |
| 4 | Lo que la captura no puede mostrar quedó listado para el iPhone real | ✅ | 5 puntos en "Lo que la captura no puede mostrar", alineados con §5.11 y TC-114 |

STATUS: DONE

# Revisión visual — lote 2
**Fecha:** 2026-12-03 · **Trabajo:** Revisión visual · **Lote:** 2 (pasos P-2 a P-4) · **Commit:** 8d5333f

## Resumen
Revisé las **8 capturas nuevas** del lote 2 contra F-007 §5 (aprobado, D-050), las secciones 4 y 6 de `mockup-a.html` y `design-system.md`:
- **4b**: el aviso a la vista después de tocar `Borrar`.
- **6**: la pantalla después de tocar `Borrar`.

Las revisé a 390 × 844 y a 320 × 568, en claro y en oscuro. **No encontré ningún bloqueante, ninguna pega menor ni ninguna sugerencia.**
- **Estado 6:** después de tocar, el campo queda vacío, en 2 líneas y activo (con el anillo de foco del campo). Las 4 fichas quedan en 0 y no hay aviso. El botón vuelve a su color normal, sin anillo y sin el color de presionado.
- **Estado 4b:** el campo queda vacío y el aviso es **el mismo**: mismo texto, mismo lugar encima de la 1.ª fila, mismas líneas (2 a 390 y 3 a 320). El botón no queda tapado.

El resto de F-007 y la regresión de VS-001 a VS-004 se ven iguales al lote 1, como se esperaba: el lote solo tocó `src/main.ts`.

## Archivos creados o modificados
- `_project/slices/VS-005/reports/designer.md` — esta sección (agregada al final).

## Cómo revisar
- Abre `lote-2/…/f007-estado-6-despues-de-tocar-390x844-claro.png` junto a la sección 6 de `mockup-a.html`. Tiene que verse: campo vacío con el doble borde verde (activo), fichas en 0, sin aviso y el botón verde normal.
- Abre `lote-2/…/f007-estado-4b-aviso-despues-de-tocar-390x844-claro.png` junto a `f007-estado-4-aviso-a-la-vista-390x844-claro.png`. Tiene que verse: el mismo aviso en el mismo lugar; solo cambia el campo, de "sol" a vacío.

## Qué comparé en las capturas nuevas (contra §5.7 y §5.8)
| Punto del diseño | Diseño | Captura | Resultado |
|---|---|---|---|
| Campo vacío y en 2 líneas | §5.7 y §5.8 estado 6 | El campo va de ≈ 96 a ≈ 178 (≈ 82 px), el mismo alto que el estado 2 vacío del lote 1. Sin letras ni capa pintada (`f007-estado-6-*` y `f007-estado-4b-*`) | ✅ |
| Campo activo después de tocar | "con el anillo de foco del campo" (§5.7) | Doble borde en `--color-focus`: verde en claro y amarillo en oscuro, en las 8 capturas. En los estados 1 y 8, sin foco, el borde es simple | ✅ |
| Fichas en 0 / 0 / 0 / 0 | §5.8 estado 6 | Las 4 en "0" con su color de grupo (`f007-estado-6-*`). En el 4b, las 2 que se ven (Números y Otros) están en 0, y el aviso tapa la 1.ª fila, como en el estado 4 | ✅ |
| Sin aviso en el 6 | §5.8 estado 6 | No aparece | ✅ |
| El **mismo** aviso en el 4b | §5.7 "no cambia, no se mueve ni vuelve a empezar" y §5.8 estado 4 | El texto es el mismo, letra por letra ("¡Uy! Esa letra es de otro idioma. Escribe tu palabra otra vez 😊"). El borde está en el mismo lugar (≈ 190–292 a 390). Ocupa 2 líneas a 390 y 3 a 320, igual que el estado 4 del lote 2 y el `f006-estado-3` a 320 | ✅ |
| El botón en su color normal | §5.7 "no se queda con el foco ni con el aspecto presionado" | Tiene `--color-primary` con `--color-on-primary`, sin anillo y sin `--color-text` (al compararlo con `f007-estado-5-presionado` y con `f007-estado-7-foco`) | ✅ |
| El botón sin tapar y en su lugar | §5.2 y §5.6 | Está en la fila del título, con el mismo tamaño que en el lote 1 (≈ 116 × 56 a 390 y ≈ 110 × 56 a 320) | ✅ |
| Sin mensaje ni diálogo | §5.7 | No hay ningún elemento nuevo en la pantalla | ✅ |

## Matriz de la revisión (fila del skill design-system §9 × estado × ancho)
**C** = claro y **O** = oscuro. ✅ significa que coincide con lo aprobado.

**Lo nuevo del lote (revisado a fondo):**

| Estado (§5.8) → captura | 1 Estructura | 2 Textos | 3 Estado construido | 4 Valores | 5 Tokens | 6 Accesibilidad | 7 Anchos | 8 Detalles finos |
|---|---|---|---|---|---|---|---|---|
| 4b Aviso después de tocar · 390×844 C / O | ✅ el aviso sobre la 1.ª fila, el botón sin tapar | ✅ aviso exacto, `Borrar` | ✅ | ✅ 0 / 0 en las fichas que se ven | ✅ `--color-focus` en el campo; aviso sin cambios | ✅ foco visible en el campo; el aviso tiene texto y emoji | ✅ | ✅ |
| 4b Aviso después de tocar · 320×568 C / O | ✅ | ✅ aviso en 3 líneas, como en VS-004 | ✅ | ✅ | ✅ letra del botón de 18 px | ✅ | ✅ sin desplazamiento | ✅ |
| 6 Después de tocar · 390×844 C / O | ✅ | ✅ | ✅ | ✅ 0 / 0 / 0 / 0 | ✅ botón en `--color-primary` / `--color-on-primary` | ✅ foco en el campo, no en el botón | ✅ | ✅ |
| 6 Después de tocar · 320×568 C / O | ✅ | ✅ | ✅ | ✅ 0 / 0 / 0 / 0 | ✅ letra de 18 px | ✅ | ✅ sin desplazamiento | ✅ |

**Lo que no debía cambiar (regresión de F-007, comparado contra el lote 1):**

| Estado → captura del lote 2 | Qué hice | Resultado |
|---|---|---|
| 4 Aviso a la vista · 390 C | La abrí: es igual a la del lote 1 ("sol", el aviso y el botón) | ✅ |
| 5 Presionado · 390 C | La abrí: el botón casi negro con la letra blanca, igual que en el lote 1 | ✅ |
| 3 Teclado, frase de 50 · 390×427 O | La abrí: la 2.ª fila termina en ≈ 409 de 427, igual que en el lote 1 | ✅ |
| 7 Foco · 390 O | La abrí: el anillo alrededor del botón y el campo sin foco, igual que en el lote 1 | ✅ |
| 8 Angosto · 320 O | La abrí: el botón en la misma fila que el título, igual que en el lote 1 | ✅ |
| 1, 2, 3 (vacío y "casa"), 4 (320 y O), 5 O, 7 C y 8 (360 y 320 C) | No las abrí una por una. Tienen el mismo nombre y la misma prueba que en el lote 1, y el lote no cambió CSS ni HTML. Las 5 que abrí no tienen ninguna diferencia | ✅ por muestreo; no se revisaron a ojo una por una |

**Contraste (fila 6):** no hay colores nuevos ni pares nuevos. El estado 6 usa los pares que ya estaban calculados en §5.6:
- botón: 6,5:1 en claro y 12,6:1 en oscuro;
- anillo del campo: 6,5:1 en claro y 12,6:1 en oscuro.

El aviso no cambia (F-006 §5).

**Zona táctil:** 56 de alto y al menos 110 de ancho, sin cambios. **Nunca solo color:** el botón sigue teniendo ícono y palabra, y el aviso, texto.

**Regresión de VS-001 a VS-004 (en el lote 2):** abrí estas 3 capturas:
- `f006-estado-3-aviso-teclado-cerrado-320x568-oscuro`: el aviso en 3 líneas y el campo sin foco;
- `estado-6-limite-100-320x568-oscuro`: el campo de 5 líneas completo y los conteos 35 / 40 / 3 / 3;
- `estado-5-ocho-lineas-abajo-320x568-claro`: el desplazamiento dentro del campo y los conteos 12 / 14 / 3 / 5.

Las 3 son iguales a las del lote 1, y el botón no se cruza con nada. ✅

## Hallazgos
| # | Pantalla | Hallazgo | Severidad |
|---|---|---|---|
| — | — | Ninguno | — |

**Pegas menores:** ninguna. **Sugerencias:** ninguna.

**Notas (no son hallazgos):**
1. **El cursor no aparece en las capturas del estado 6 ni del 4b.** Playwright esconde el cursor de texto al tomar capturas (opción `caret: 'hide'`, que viene por defecto). Por eso, que el campo esté activo se ve por el anillo de foco, y que el cursor esté en el campo lo comprueba TC-105. No es un defecto del lote.
2. **El teclado abierto no se puede ver en una captura de 390 × 844.** La sección 6 de la maqueta lo dibuja, pero solo lo confirma la foto del iPhone (§5.11, punto 1; TC-114).
3. **Lo de §5.9** (`flex-wrap: wrap` en `.title-row` y `white-space: nowrap` / `flex: none` en `.clear-button`) llega en **P-7, lote 3**. En estas capturas no se nota, porque el botón cabe a 320. Lo reviso en el lote 3.

## Lo que la captura no puede mostrar (para el iPhone real, TC-114)
1. **El teclado sigue abierto** después de tocar `Borrar`, y "sol" se escribe sin tocar el campo (P-5, §5.11 punto 1).
2. **El cursor parpadea** dentro del campo vacío (la captura lo esconde, nota 1).
3. **El aviso no se reinicia:** se va a los A-002 s contados desde que apareció. Lo prueba TC-109 con el reloj simulado, y en el iPhone se ve a ojo.
4. **Lo que sigue pendiente del lote 1:**
   - el estado presionado en Safari y sin el gris del iPhone;
   - el zoom con dos toques seguidos (P-6);
   - VoiceOver dice "Borrar, botón" y, al borrar, lee el campo vacío;
   - el margen con SF Pro;
   - CA-62.

## Preguntas para el usuario
- Ninguna.

## Decisiones o lecciones propuestas
- Ninguna nueva. **Para el Manager (opcional):** si se quiere que el cursor salga en las capturas del estado 6, se puede pasar `caret: 'initial'` a la captura. No es necesario, porque TC-105 ya comprueba el foco.

## Autorrevisión
**Trabajo C — Rondas:** 1 · **Ronda 1:** 0 ❌

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | Revisé cada fila del skill (§9) en cada estado y cada ancho, con la matriz completa | ✅ | Lo nuevo (4b y 6): las 8 filas × 4 combinaciones de estado y ancho, en claro y oscuro (8 capturas abiertas). La regresión de F-007 queda en una tabla aparte: 5 capturas abiertas, y las demás dicen "por muestreo", no "revisadas" |
| 2 | Cada hallazgo cita la captura y lo que dice el diseño aprobado | ✅ | No hay hallazgos. Cada ✅ de la tabla de comparación cita su captura y su punto de §5.7 / §5.8 |
| 3 | Ningún "Bloqueante" se basa en algo fuera del diseño aprobado | ✅ | 0 bloqueantes. El cursor que no se ve es un efecto de la herramienta de captura, no del diseño (nota 1). `flex-wrap` / `nowrap` están planeados en P-7, lote 3 |
| 4 | Lo que la captura no puede mostrar quedó listado para el iPhone real | ✅ | 4 puntos en "Lo que la captura no puede mostrar", alineados con §5.11 y TC-114 |

STATUS: DONE

# Revisión visual — lote 3
**Fecha:** 2026-12-03 · **Trabajo:** Revisión visual · **Lote:** 3 (pasos P-6 y P-7; en pantalla solo cambia P-7) · **Commit:** 7f756a5

## Resumen
Revisé lo único que cambia en pantalla en este lote: P-7. Puse `.title-row` y `.clear-button` de `src/styles.css` y la prueba "TC-112 — letra más ancha" al lado de F-007 §5.9 (aprobado, D-050). **No encontré ningún bloqueante, ninguna pega menor ni ninguna sugerencia.**
- La fila del título **puede pasar a dos líneas** (`flex-wrap: wrap`).
- El botón **no se encoge** (`flex: none`) y **no parte su texto** (`white-space: nowrap`). Eso es lo que pide §5.9.
- Si baja de línea, queda **a la derecha** (`margin-left: auto`) y **debajo del título**, completo y sin desplazamiento a los lados. TC-112 lo comprueba con cifras.

En los anchos normales no cambia nada:
- las 112 capturas del lote 3 tienen los mismos nombres que las del lote 2;
- las 2 que abrí se ven como en los lotes 1 y 2, con el botón en la misma fila que el título;
- la igualdad byte a byte la comprobó el Manager con sha256 (L-095). **Yo no la recalculé**, porque no tengo cómo ejecutar comandos.

## Archivos creados o modificados
- `_project/slices/VS-005/reports/designer.md`: esta sección, agregada al final.

## Cómo revisar
- En `src/styles.css`:
  - `.title-row` tiene `flex-wrap: wrap`;
  - `.clear-button` tiene `flex: none`, `white-space: nowrap` y `margin: 0 0 0 auto`.
  - Compáralo con F-007 §5.9: "pasa a la línea de abajo, a la derecha y debajo del título, sin partir su texto ni encogerse".
- En `tests/e2e/clear-button.spec.ts`, mira la prueba "TC-112 — letra más ancha". Ensancha el título con `letter-spacing: 20px` a 320 × 568 y comprueba 4 cosas:
  1. que de verdad no caben en una fila;
  2. que el botón queda debajo del título (`button.top ≥ title.bottom`);
  3. que su borde derecho coincide con el de la fila (± 0,5 px);
  4. que el botón está entero en pantalla, mide al menos 56 × 56, tiene el texto en una línea y la página no se mueve a los lados.
- Abre `lote-3/…/f007-estado-8-angosto-320x568-claro.png`: el título y `Borrar` siguen en una sola fila, igual que en el lote 1.

## Qué comparé (P-7 contra F-007 §5.9)
| Punto del diseño (§5.9) | Código / prueba | Resultado |
|---|---|---|
| La fila puede pasar a dos líneas si no caben | `.title-row { flex-wrap: wrap }`. TC-112 "estilos fijos" lee `flexWrap = "wrap"` | ✅ |
| El botón no se encoge por debajo de 56 × 56 | `flex: none` y `min-width` / `min-height: var(--size-touch-button)`. TC-112 lee `flexShrink = "0"` y mide ≥ 56 × 56 en 320, 360 y 390, en claro y en oscuro, y también con la letra ancha | ✅ |
| El texto no se parte | `white-space: nowrap`. TC-112 comprueba que el alto del texto es de una línea y que el texto queda dentro del botón | ✅ |
| Al bajar, queda **a la derecha** | `margin: 0 0 0 auto`. TC-112 "letra más ancha" comprueba que el borde derecho del botón coincide con el de la fila (± 0,5) | ✅ |
| Al bajar, queda **debajo del título** | TC-112 comprueba `button.top ≥ title.bottom` | ✅ |
| Nunca se corta ni hay desplazamiento a los lados | TC-112 comprueba que el botón queda dentro de la ventana y que `scrollWidth − clientWidth ≤ 0` | ✅ |
| En los anchos normales no cambia nada | Las 112 capturas son iguales a las del lote 2 (hash del Manager). Abrí `f007-estado-8-angosto-320x568-claro` (una fila; botón ≈ 194–304, como en el lote 1) y `f007-estado-3-teclado-frase-50-390x427-claro` (la 2.ª fila termina en ≈ 409 de 427) | ✅ |
| Solo tokens | En `.title-row` / `.clear-button` solo hay `--space-3`, `--size-touch-button`, `--space-2`, `--radius-input` y los tokens de color y de foco ya revisados en el lote 1. Los valores nuevos (`wrap`, `none`, `nowrap`, `auto`) no son medidas ni colores | ✅ |

## Matriz de la revisión (fila del skill design-system §9 × estado × ancho)
**Estados y anchos de siempre (estados 1 a 8 de F-007 y regresión de VS-001 a VS-004, a 390, 360 y 320, en claro y en oscuro).** El CSS nuevo solo actúa cuando el título y el botón no caben juntos, y en estos anchos sí caben (sobran ≈ 116 / 86 / 52 px, §5.9). Por eso estas capturas no pueden cambiar. Las 112 son iguales byte a byte a las del lote 2 (hash del Manager, L-095), y las del lote 2 ya quedaron revisadas fila por fila. Así que las 8 filas siguen en ✅ por herencia, y lo confirman las 2 capturas que abrí.

| Estado → capturas del lote 3 | 1 Estructura | 2 Textos | 3 Estado | 4 Valores | 5 Tokens | 6 Accesib. | 7 Anchos | 8 Detalles |
|---|---|---|---|---|---|---|---|---|
| F-007 estados 1, 2, 3, 4, 4b, 5, 6, 7 y 8 (390 / 360 / 320 / 390×427, C y O) | ✅ = lote 2 (hash) | ✅ = lote 2 | ✅ = lote 2 | ✅ = lote 2 | ✅ = lote 2 | ✅ = lote 2 | ✅ = lote 2 | ✅ = lote 2 |
| Abierta: `f007-estado-8-angosto-320x568-claro` | ✅ una fila | ✅ `Borrar` | ✅ | ✅ 2/2/0/0 | ✅ | ✅ | ✅ sin desplazamiento | ✅ |
| Abierta: `f007-estado-3-teclado-frase-50-390x427-claro` | ✅ | ✅ | ✅ | ✅ 17/20/0/1 | ✅ | ✅ anillo del campo | ✅ termina en ≈ 409 | ✅ |
| Regresión de VS-001 a VS-004 (f006 y estados 1 a 8, C y O) | ✅ = lote 2 (hash) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |

**El caso nuevo: la fila en dos líneas (letra mucho más ancha, 320 × 568).** No tiene captura; lo compruebo con TC-112 y con el CSS.

| Fila §9 | Resultado | Cómo lo sé |
|---|---|---|
| 1 Estructura y orden | ✅ | El título arriba y el botón debajo, a la derecha, como en §5.9 (TC-112: `top ≥ title.bottom`, borde derecho = fila). El orden de lectura y de foco no cambia (título → botón → etiqueta), porque el HTML es el mismo |
| 2 Textos | ✅ | `Borrar` en una sola línea (TC-112: alto del texto ≤ una línea) |
| 3 Estado construido | ✅ | Es la variante de 320 del estado 8 que describe §5.9. La prueba la provoca con `letter-spacing` en el título |
| 4 Valores | — | No se muestran valores en la fila |
| 5 Tokens | ✅ | Sin medidas nuevas (tabla de arriba) |
| 6 Accesibilidad | ✅ | ≥ 56 × 56 medido. Colores, nombre y anillo sin cambios |
| 7 Anchos, sin desbordes | ✅ | El botón queda dentro de la ventana y la página no se mueve a los lados (TC-112) |
| 8 Detalles finos | ✅ (ver nota 1) | §5.9 no fija un espacio entre las dos líneas, y el código no pone ninguno (`column-gap` solo separa a lo ancho) |

## Hallazgos
| # | Pantalla | Hallazgo | Severidad |
|---|---|---|---|
| — | — | Ninguno | — |

**Pegas menores:** ninguna. **Sugerencias:** ninguna.

**Notas (no son hallazgos):**
1. **Sin separación entre el título y el botón cuando la fila pasa a dos líneas.** El botón queda pegado debajo del título, porque `.title-row` solo tiene `column-gap`. §5.9 no pide separación, así que coincide con lo aprobado. Además, el título ya tiene su propio alto de línea (1,2), y este caso solo pasa con una letra que hoy no existe. Si algún día se ve apretado, es una mejora futura (`row-gap: var(--space-2)`), no algo de este lote.
2. **Si la fila pasa a dos líneas, la página baja ≈ 56 px** y, con el teclado abierto, la 2.ª fila de fichas quedaría detrás del teclado. §5.9 acepta ese costo a cambio de que el botón nunca se corte, porque solo pasa con una letra "mucho más ancha" que la del iPhone (con SF Pro sobran ≈ 52 px a 320). La foto de TC-114 confirma que en el iPhone real la fila no baja.

## Propuesta (no es bloqueante)
- **Una captura del caso en dos líneas**, para tener evidencia que se pueda ver y no solo cifras: `f007-estado-8b-dos-lineas-320x568-claro.png` (y `-oscuro`), con el mismo `addStyleTag` de TC-112 ("letra más ancha"). TC-112 ya comprueba lo que pide §5.9, así que no hace falta para aceptar. Es útil si el usuario quiere **ver** cómo queda.

## Lo que la captura no puede mostrar (para el iPhone real, TC-114)
1. **Que con SF Pro la fila del título no baja de línea** a 320 (si se prueba en un celular angosto) ni a 390. Que esté en una sola fila es lo que mantiene el margen de ≈ 10 a 17 px con el teclado.
2. **Lo pendiente de los lotes 1 y 2:**
   - el teclado sigue abierto después de tocar `Borrar` (P-5);
   - el cursor parpadea en el campo vacío;
   - el estado presionado se ve sin el gris del iPhone;
   - dos toques seguidos no acercan la pantalla (P-6, que llega en este lote: se ve a ojo en el iPhone);
   - VoiceOver dice "Borrar, botón";
   - el margen con SF Pro;
   - CA-62.

## Preguntas para el usuario
- Ninguna.

## Decisiones o lecciones propuestas
- Ninguna nueva.

## Autorrevisión
**Trabajo C — Rondas:** 1 · **Ronda 1:** 0 ❌

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | Revisé cada fila del skill (§9) en cada estado y cada ancho, con la matriz completa | ✅ | Hay dos matrices. (a) Los estados de siempre: ✅ por herencia del lote 2. Se apoya en el hash del Manager, que **no recalculé**, en los nombres iguales (112 = 112) y en 2 capturas abiertas. (b) El caso nuevo en dos líneas: las 8 filas, comprobadas con el CSS y con TC-112 (sin captura; está dicho) |
| 2 | Cada hallazgo cita la captura y lo que dice el diseño aprobado | ✅ | No hay hallazgos. Cada ✅ de "Qué comparé" cita §5.9 y la línea del CSS o la aserción de TC-112 |
| 3 | Ningún "Bloqueante" se basa en algo fuera del diseño aprobado | ✅ | 0 bloqueantes. Lo que §5.9 no fija (la separación entre las dos líneas) queda como nota y, si hiciera falta, como mejora futura |
| 4 | Lo que la captura no puede mostrar quedó listado para el iPhone real | ✅ | 2 puntos: la fila en una línea con SF Pro y lo pendiente de los lotes 1 y 2 |

STATUS: DONE
