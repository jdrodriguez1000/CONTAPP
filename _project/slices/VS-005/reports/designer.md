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
