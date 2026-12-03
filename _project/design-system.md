# Sistema de diseño — Contapp
**Estilo:** C2 "Pizarra con fichas" (D-010) · **Última actualización:** 2026-12-03 (`AppIcon` «a b 1» y pantalla completa de VS-006, con lo elegido por el usuario; la aprobación del diseño se registra en F-008 §5)
**Maqueta de origen:** `_project/design/propuestas/propuesta-c2.html` · **Primera pantalla:** `_project/design/F-001/mockup.html`

> Reglas del archivo: aquí viven los **valores** (colores, letra, espacios, componentes). El **cómo** se usan está en `.claude/skills/design-system/SKILL.md`. Lo escribe el designer y lo aprueba el usuario. Se amplía solo cuando una slice lo necesita, y cada cambio queda en el Historial (sección 10).
> Stack decidido en D-011: sin librería de componentes; cada componente es HTML más una clase CSS en `src/styles.css`, y los tokens se definen una sola vez en `:root` de ese archivo (el modo oscuro, con `@media (prefers-color-scheme: dark)`).

## 1. Principios
1. **Ver el resultado al instante, sin tocar nada más:** se escribe y los 4 conteos cambian solos. No hay botón de "contar".
2. **El número es lo más importante de la pantalla:** grande, grueso, siempre en el mismo lugar de su ficha.
3. **Amable y de salón de clase:** pizarra verde, tiza y fichas redondeadas, para que un niño menor de 8 años la sienta suya. Sin adornos que distraigan.
4. **Poco texto y nada ambiguo:** cada grupo lleva su nombre escrito. Nunca se distingue un grupo solo por el color ni por la posición.
5. **El celular primero:** se diseña para iPhone con Safari (D-009), 390 px de ancho, y debe funcionar desde 320 px.
6. **Lo que se ve es exactamente lo que se escribió:** el teclado no corrige, no sugiere ni cambia letras a mayúscula (D-009, D-010).
7. **Los conteos no son botones:** las fichas no tienen sombra ni relieve, porque no se tocan.

- **Excepción al principio 4 (VS-003, D-027):** las letras pintadas dentro del campo (F-004) se distinguen **solo por el color**, sin marca extra (decisión del usuario, 2026-11-29). La excepción vale solo para el campo. Las fichas siguen con su nombre escrito y su imagen.

## 2. Tokens de color
La app sigue el modo **claro u oscuro del celular**, sin botón para cambiarlo (D-010). Los valores cambian con el modo, pero los nombres son siempre los mismos.

| Token | Uso | Claro | Oscuro | Contraste verificado (claro / oscuro) |
|---|---|---|---|---|
| `--color-bg` | Fondo de la pantalla | `#FFFFFF` | `#142017` | — (es el fondo de referencia) |
| `--color-surface` | Fondo de las fichas de conteo | `#EEF5EE` | `#1C2E20` | — (fondo; se distingue por su color y por `--color-border`) |
| `--color-text` | Texto principal: nombres de los grupos y texto escrito | `#112211` | `#F5F5EE` | sobre bg 16,7:1 / 15,4:1 · sobre surface 15,0:1 / 13,1:1 · sobre input-bg 16,7:1 / 13,1:1 ✓ |
| `--color-text-muted` | Etiqueta del campo | `#445544` | `#AABBAA` | sobre bg 8,0:1 / 8,3:1 ✓ |
| `--color-primary` | Título de la app (desde VS-002, el número de cada ficha va en el color de su grupo) | `#1F6B33` | `#FFDD55` | sobre bg 6,5:1 / 12,6:1 · sobre surface 5,9:1 / 10,8:1 ✓ |
| `--color-on-primary` | Texto sobre un fondo de acento (reservado; no se usa en VS-001) | `#FFFFFF` | `#142017` | sobre primary 6,5:1 / 12,6:1 ✓ |
| `--color-border` | Reservado: en VS-001 era el borde punteado de las fichas; desde VS-002 ese borde va en el color de su grupo | `#BBCCBB` | `#3B5540` | Decorativo: no es un control y no tiene mínimo |
| `--color-input-bg` | Fondo del campo para escribir | `#FFFFFF` | `#1C2E20` | — |
| `--color-input-border` | Borde del campo en reposo | `#556655` | `#88AA88` | sobre bg 6,1:1 / 6,5:1 · sobre input-bg 6,1:1 / 5,6:1 ✓ (mín. 3:1) |
| `--color-focus` | Borde y anillo del campo activo | `#1F6B33` | `#FFDD55` | sobre bg 6,5:1 / 12,6:1 ✓ (mín. 3:1) |
| `--color-vowel` (VS-002) | Grupo Vocales: imagen, número y borde de su ficha; en VS-003, letra en el campo | `#C62828` | `#FF7B72` | sobre input-bg 5,6:1 / 5,7:1 · sobre surface 5,1:1 / 5,7:1 ✓ |
| `--color-consonant` (VS-002) | Grupo Consonantes (igual) | `#1565C0` | `#82B1FF` | sobre input-bg 5,8:1 / 6,6:1 · sobre surface 5,2:1 / 6,6:1 ✓ |
| `--color-digit` (VS-002) | Grupo Números (igual) | `#A84B00` | `#FFB74D` | sobre input-bg 5,7:1 / 8,3:1 · sobre surface 5,2:1 / 8,3:1 ✓ |
| `--color-other` (VS-002) | Grupo Otros (igual) | `#7B1FA2` | `#CE93D8` | sobre input-bg 8,2:1 / 6,0:1 · sobre surface 7,4:1 / 6,0:1 ✓ |

- El contraste se calculó con la fórmula de WCAG 2.x. Conviene volver a medirlo con una herramienta al construir.
- **Colores por grupo (VS-002):** juego 1 "Salón clásico", elegido por el usuario el 2026-11-27. Las vocales van en rojo y las consonantes en azul, como en el cuaderno. El juego 2 "Crayolas" quedó descartado. Regla: cada color de grupo debe pasar **4,5:1 como letra sobre `--color-input-bg`** y sobre `--color-surface`, en los dos modos, porque en VS-003 se pinta con él cada letra del texto. En el modo oscuro, el campo y la ficha tienen el mismo fondo (`#1C2E20`).
- **Variable local de la ficha (VS-002):** cada `CountCard` define `--group-color` (que apunta a uno de los 4 tokens) y `--group-image`. No son tokens nuevos: solo eligen cuál de los 4 usa la ficha.
- Prohibido escribir colores a mano en los componentes: si falta un color, se pide un token nuevo.
- **Letras pintadas en el campo (VS-003):** cada carácter que se cuenta va en el token de su grupo. Contraste recalculado el 2026-11-29 sobre `--color-input-bg`: claro 5,62 / 5,75 / 5,72 / 8,20 y oscuro 5,70 / 6,63 / 8,30 / 6,02 (vocal / consonante / número / otro) ✓ (F-004 §5.5). `--color-text` se usa además para la **letra a medio componer**. Sin tokens nuevos.
  - **Aprobado por el usuario el 2026-11-29:**
    - el **cursor** del campo va en `--color-text` (`caret-color`), no en el azul del iPhone;
    - la selección usa el **resaltado del iPhone**, sin color propio. Si una foto muestra que se lee mal, pasa al borde que espera "Texto seleccionado";
    - lo que el iPhone dibuja como **emoji** (también 1️⃣, y ©, ®, ™ con selector de emoji) conserva sus colores y suma en Otros.

## 3. Tipografía
**Familia** `--font-family-base`: la letra del sistema del iPhone, SF Pro, en pesos gruesos. Pila de respaldo: `-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, "Segoe UI", Roboto, sans-serif`. No se descargan fuentes. (Letra escolar Andika, con la "a" de un solo trazo: el usuario decidió que no entra en VS-002 [2026-11-27]; se puede volver a proponer en VS-003. **[VS-003]** El usuario decidió que tampoco entra en VS-003 [2026-11-29].)

| Uso | Token de tamaño | Tamaño | Peso (token) | Alto de línea |
|---|---|---|---|---|
| Título de la app | `--font-size-title` | 28 px | 800 (`--font-weight-title`) | 1,2 |
| Etiqueta del campo | `--font-size-label` | 18 px | 600 (`--font-weight-label`) | 1,3 |
| Texto escrito en el campo | `--font-size-input` | 24 px | 600 (`--font-weight-input`) | 1,3 |
| Nombre del grupo | `--font-size-group` | 20 px | 700 (`--font-weight-group`) | 1,3 |
| Número del conteo (dato destacado) | `--font-size-count` | 48 px | 800 (`--font-weight-count`) | 1,1 |

- Los números usan **cifras del mismo ancho** (`font-variant-numeric: tabular-nums`), para que la ficha no "salte" al pasar de 9 a 10.
- El texto del campo nunca baja de 16 px: en el iPhone, un campo con letra menor a 16 px hace que Safari acerque la pantalla al tocarlo.
- **Pantallas angostas (menos de 360 px de ancho):** `--font-size-group` baja a 18 px y `--font-size-count` a 44 px, para que "Consonantes" quepa en su ficha a 320 px.

## 4. Espacios y formas
| Token | Valor | Uso |
|---|---|---|
| `--space-1` | 4 px | Con menos de 360 px de ancho: separación imagen–número y relleno lateral de la ficha (VS-002). La separación número–nombre es una medida fija de 2 px, ver abajo |
| `--space-2` | 8 px | Margen superior de la pantalla; etiqueta → campo (desde VS-005 la etiqueta va pegada a `TitleRow`, sin separación); relleno de arriba y abajo del campo; relleno de la ficha; separación imagen–número (VS-002) |
| `--space-3` | 12 px | Relleno lateral del campo; campo → fichas; espacio entre fichas (VS-002) |
| `--space-4` | 16 px | Márgenes laterales de la pantalla |
| `--space-5` | 20 px | Reservado (en VS-001 era campo → fichas) |
| `--space-6` | 24 px | Reservado |
| `--size-group-image` | 44 px (con menos de 360 px de ancho: 32 px) | Ancho y alto de la imagen de cada grupo (`GroupImage`, VS-002) |
| `--size-card-min-height` (VS-004) | 104 px | Alto mínimo de `CountCard` y de `Notice` (el aviso tapa una fila de fichas completa). Antes era la medida fija "Alto mínimo de la ficha"; pasa a token porque ahora la usan dos componentes |
| `--size-touch-button` (VS-005) | 56 px | Zona táctil mínima (ancho y alto) de `ClearButton`; también el alto mínimo de `TitleRow` |
| `--size-button-icon` (VS-005) | 24 px | Ancho y alto del ícono de `ClearButton` |
| `--focus-ring-width` (VS-005) | 3 px | Grueso del anillo de foco de `TextField` y `ClearButton`. Antes era la medida fija "Anillo de foco"; pasa a token porque ahora la usan dos componentes (D-014) |
| `--focus-ring-offset` (VS-005) | 2 px | Separación del anillo de foco (igual) |
| `--radius-card` | 20 px | Esquinas de las fichas |
| `--radius-input` | 14 px | Esquinas del campo |
| `--radius-badge` | 12 px | Reservado (insignias; no se usan en VS-001) |
| `--border-width-input` | 2 px | Borde del campo y borde punteado de las fichas |

- **Por qué cambiaron los usos en VS-002:** para que los 4 grupos quepan con el teclado abierto en el iPhone (F-003 §5.3). Se ahorran ≈ 38 px sin bajar ninguna letra.
- **Sombras:** ninguna.
- **Anillo de foco:** contorno de `--focus-ring-width` (3 px) en `--color-focus`, separado `--focus-ring-offset` (2 px), en el campo y en el botón.
- **Ancho máximo del contenido:** 480 px, centrado. En celular ocupa todo el ancho; el diseño para computador y celular girado queda para VS-002.

**Medidas fijas aprobadas** (sin token, porque hoy se usan en un solo lugar; se escriben tal cual en el CSS):

| Medida | Valor | Dónde se usa |
|---|---|---|
| Separación número–nombre | 2 px | Dentro de `CountCard` |
| Ancho máximo del contenido | 480 px | Columna de la pantalla |
| Altos de línea | 1,1 (número del conteo) · 1,2 (título) · 1,3 (etiqueta, campo y nombre del grupo) | Ver la tabla de la sección 3 |

- **Regla:** solo estas medidas pueden ir sin token. Una medida fija **se vuelve token cuando se usa en un segundo lugar** (p. ej. en VS-002), y entonces se agrega a la tabla de arriba y sale de esta lista. Cualquier otra medida nueva se pide como token.

## 5. Componentes
| Componente (código) | Base en el código (D-011: HTML + clase en `src/styles.css`) | Variantes | Cuándo se usa |
|---|---|---|---|
| `AppTitle` | `<h1 class="app-title">` en `index.html` · clase `.app-title` | — | Título "Contapp" arriba de la pantalla; es el encabezado principal (h1). Desde VS-005 va dentro de `TitleRow`, sin margen debajo |
| `TitleRow` (VS-005) | Una fila (flex) con `AppTitle` a la izquierda y `ClearButton` a la derecha · alto mínimo `--size-touch-button`, título centrado en alto, separación mínima `--space-3`; si no caben, el botón baja a la línea siguiente, a la derecha (`flex-wrap: wrap`), sin partirse | — | Arriba de la pantalla. La etiqueta del campo va pegada debajo, sin separación (el título ya tiene ≈ 11 px libres). Así la página baja solo 14,4 px y con el teclado abierto se siguen viendo las 4 fichas (F-007 §5.2) |
| `ClearButton` — botón borrar todo (VS-005) | `<button type="button" class="clear-button">` con un ícono `<svg aria-hidden="true">` (borrador de tablero, dibujo de línea en `currentColor`, de `--size-button-icon`) a la izquierda del texto `Borrar`, separados `--space-2`. Fondo `--color-primary`, texto e ícono `--color-on-primary`, `--font-size-group` / `--font-weight-group`, alto de línea 1,3, esquinas `--radius-input`, relleno `0 --space-3`, zona táctil mínima `--size-touch-button` × `--size-touch-button`, sin borde ni sombra, texto sin partir. Su nombre accesible es su texto visible | reposo (igual con el campo vacío o con texto; sin estado "apagado") · presionado (`:active`: fondo `--color-text`, texto e ícono `--color-bg`; sin el gris del iPhone) · con foco (`:focus-visible`: anillo `--focus-ring-width` en `--color-focus`, separado `--focus-ring-offset`). Sin hover ni animación | Siempre a la vista, en `TitleRow` (elegido por el usuario el 2026-12-02). Al tocarlo borra todo el texto, sin preguntar ni mostrar mensaje; el foco vuelve al campo (F-007). Maqueta: `_project/design/F-007/mockup-a.html` |
| `TextField` | `<label class="field-label" for="text-field">` + `<textarea class="field" rows="2">` con `autocomplete`, `autocorrect`, `autocapitalize` en `off` y `spellcheck="false"` · clases `.field-label`, `.field`, `.field:focus-visible` · el crecimiento de 2 a 5 líneas está en `src/main.ts` (`fitHeightToText`) | reposo · activo (`:focus-visible`) | Escribir o pegar el `text`. Etiqueta visible arriba. Empieza en **2 líneas** y crece con el texto **hasta 5**; si hay más líneas (saltos de línea), se desplaza por dentro. Corrector, sugerencias, autocompletar y mayúscula automática **apagados** |
| `CountGrid` | `<dl class="counts">` · clase `.counts` | — | Agrupa las 4 fichas en **2 columnas × 2 filas**, en el orden fijo Vocales, Consonantes / Números, Otros. Es una lista de pares nombre–valor |
| `CountCard` | `<div class="count"><dt>Nombre</dt><dd>número</dd></div>` · clases `.count`, `.count dt`, `.count dd` | una por `characterGroup` (fila siguiente) | Una ficha por grupo: número arriba (48 px) y nombre debajo (en `--color-text`, 20 px), centrados; fondo `--color-surface`, borde punteado de 2 px, esquinas de 20 px, alto mínimo `--size-card-min-height` (104 px, token desde VS-004). No se toca. Desde VS-002, el número y el borde van en el color de su grupo (antes `--color-primary` y `--color-border`) |
| `CountCard` — variante por grupo (VS-002) | Clase extra en cada ficha: `count--vowel`, `count--consonant`, `count--digit`, `count--other`. Cada una define `--group-color` y `--group-image` | vowel · consonant · digit · other | Imagen, número y borde punteado en `--group-color`; nombre en `--color-text`; relleno `--space-2` (con menos de 360 px: `--space-2 --space-1`); el número sigue arriba y el nombre abajo (D-010) |
| `TextField` — con letras pintadas (VS-003) | El mismo campo. Cada carácter que se cuenta va en el token de su grupo (en la maqueta, clases `char--vowel`, `char--consonant`, `char--digit` y `char--other`). Los emojis (todo lo que el iPhone dibuja como emoji, también 1️⃣) no llevan clase y conservan sus colores (aprobado, 2026-11-29). Espacios, tabulaciones y saltos de línea: nada. `caret-color: var(--color-text)` (aprobado, 2026-11-29). La técnica para pintar dentro del campo la elige el planner | reposo · activo · desplazado por dentro · letra a medio componer (en `--color-text`) | Siempre que hay texto. **Solo cambia el color**: peso, tamaño, alto de línea, espacios, fondo, alto del campo y forma de partir las líneas quedan iguales (F-004 §5.6). Maqueta: `_project/design/F-004/mockup.html` |
| `Notice` — aviso para el niño (VS-004) | `<p class="notice">` con `role="status"` y `aria-atomic="true"`, fuera de la `<dl>` de las fichas · clase `.notice` · posición absoluta encima de las fichas, a `--space-3` del campo (no ocupa alto). Fondo `--color-bg`, borde **lleno** de `--border-width-input` en `--color-primary`, esquinas `--radius-card`, relleno `--space-2 --space-3`, alto mínimo `--size-card-min-height`, letra `--font-size-group` / `--font-weight-group` en `--color-text`, centrada. Sin sombra ni animación | — (una sola: debajo del campo, encima de la 1.ª fila de fichas, elegida por el usuario el 2026-11-30) | Solo cuando entra una letra de otro idioma (F-006). Se ve A-002 segundos y se va solo; sin botón, no se enfoca, tocarlo no hace nada. Un solo aviso a la vez. Maqueta: `_project/design/F-006/mockup-a.html` |
| `GroupImage` (VS-002) | `.count dd::before`: cuadro de `--size-group-image` con `background-color: currentColor` y la imagen SVG del grupo como máscara (`mask` y `-webkit-mask`, `center / contain no-repeat`), escrita en `src/styles.css` como `url("data:image/svg+xml,…")`. El `dd` pasa a `display: flex`, centrado, con separación `--space-2` (con menos de 360 px, `--space-1`) | una por grupo: boca que canta (`vowel`), ficha de rompecabezas (`consonant`), mano que cuenta (`digit`), carita feliz (`other`). Dibujo exacto en `_project/design/F-002/mockup-b.html` (`--img-*`); ver F-002 §5.1 | Imagen del grupo a la izquierda del número, en su misma fila. No agrega texto, no se toca y no pide nada a internet |
| `AppIcon` — ícono de la pantalla de inicio (VS-006) | No es HTML de la pantalla: es una **imagen cuadrada de 180 × 180 px** que publica la app, con el fondo a sangre (ningún píxel transparente) y esquinas cuadradas (el iPhone las redondea). Letras y número dibujados como trazos de puntas redondas, no con una letra del computador. Colores: valores de tokens existentes de **un solo modo** (no cambia con el modo del celular). Dibujo exacto: `iconSVG(opt = 'c')` en `_project/design/F-008/mockup-icono-c.html` | Una sola: **«a b 1» de colores** (elegida por el usuario el 2026-12-03): fondo `--color-bg` oscuro (#142017); «a» en `--color-vowel`, «b» en `--color-consonant` y «1» en `--color-digit`, los tres del modo oscuro (#FF7B72, #82B1FF, #FFB74D). Las opciones A («Aa 1») y B (las cuatro fichas) quedaron descartadas; sus maquetas son solo registro | En la pantalla de inicio del iPhone, con el nombre `Contapp` debajo (lo escribe el iPhone). No se toca dentro de la app. Ver F-008 §5.1 |

- Un componente vive en un solo lugar del código y las pantallas lo reutilizan.
- El botón borrar todo (`ClearButton`, VS-005) y el aviso para el niño (`Notice`, VS-004) tienen diseño aprobado: filas de arriba. En el código, `clearButton` y `notice`.
- **Regla para botones (VS-002; el primero, `ClearButton`, llegó en VS-005):**
  - Zona táctil de **al menos 56 × 56 px**, más que el mínimo de 44 px, porque lo usan dedos de niño y un adulto apurado.
  - Texto de 20 px y peso 700 (`--font-size-group`, `--font-weight-group`).
  - Ícono más texto, nunca solo ícono.
  - Fondo `--color-primary` y letra `--color-on-primary` (6,5:1 / 12,6:1).
  - Esquinas `--radius-input`.
  - Al menos `--space-3` (12 px) de separación de cualquier otro control.
  - Que el teclado abierto no lo tape.
  - Con su fondo de color se distingue de las fichas, que no se tocan y no tienen fondo de acento.
  - El tamaño es el token `--size-touch-button` (VS-005). El verbo está en §8.

## 6. Valores del dominio
- **Conteo (`count`):** entero de 0 a 100. Se muestra con cifras simples, sin separadores, sin ceros a la izquierda ni unidad ("0", "4", "35", "100"). El **0 se muestra siempre como "0"**, nunca como un espacio vacío ni un guion.
- **Sin estados de alerta:** no hay colores ni avisos por llegar a 100 (D-007) ni por una letra de otro idioma (D-005, hasta VS-004). Un rechazo no se ve: el texto y los conteos quedan igual.
- **Desde VS-004, un solo estado de alerta: la letra de otro idioma (D-006, F-006).** Se borra todo, los 4 conteos muestran "0" y aparece `Notice` durante A-002 segundos. Los conteos no cambian de color ni de forma: el aviso es solo el mensaje. Todo lo demás que se rechaza (el carácter 101, ٣, invisibles, tildes sueltas) sigue **sin verse**, como dice el punto anterior.
- **Texto (`text`):** se escribe o pega en `TextField`, hasta 100 caracteres (A-001). El teclado es el de texto normal. La tecla de salto de línea agrega un salto de línea, que ocupa lugar y no se cuenta.
- La app no muestra dinero, fechas ni horas.

## 7. Navegación
- **Una sola pantalla**, sin menús, pestañas ni barra de navegación. Al abrir la dirección, se ve directo la pantalla de conteo, sin cuenta ni contraseña (C-010).
- Orden de arriba abajo (desde VS-005): título y botón `Borrar` en la misma fila (`TitleRow`) → etiqueta → campo → cuadrícula de fichas. El orden de lectura y de foco es el mismo en que se ve: título → botón → campo.
- Otros dispositivos (computador, celular girado): misma columna centrada de hasta 480 px. El ajuste fino es de VS-002.
- **Abrir desde el ícono (VS-006; pantalla completa, sin barras de Safari):** la misma pantalla, sin cambios.
  - **Zona de la hora** (arriba, la dibuja el iPhone): fondo `--color-bg` del modo; hora y batería negras en claro y blancas en oscuro. La página empieza debajo de la zona y de la isla o muesca, y la fila del título `--space-2` más abajo (390: zona 47, título a 55; 320 × 568: zona 20, título a 28). Aceptable: negro del iPhone en oscuro. Nunca hora blanca en claro ni el título tapado.
  - **Mientras abre:** pantalla lisa de `--color-bg` del modo, sin logo, texto ni rueda de cargando; nunca un destello blanco en oscuro. Hasta 3 s sin internet o con una red que no responde (A-003).
  - **Teclado abierto:** a 390 se ven `Borrar`, la línea donde se escribe y las 4 fichas (D-021). A 320 basta con que se vean `Borrar` y la línea donde se escribe; que quepan también las 4 fichas es un borde que espera para "Ver bien en otros tamaños" (usuario, 2026-12-03).
  - **Sin conexión (F-009):** la pantalla es la misma; ningún aviso de conexión ni de versión nueva.
  - Detalle en F-008 §5.3 a §5.5 y F-009 §5.

## 8. Textos
- **Tono:** tú, cercano y corto (español de Colombia, C-013). Ejemplo: "Escribe una palabra o frase".
- **Nombres fijos:** "Vocales", "Consonantes", "Números", "Otros". Van siempre en plural, con mayúscula inicial y la tilde de "Números", aunque el conteo sea 1.
- **Botones (VS-005):** verbo **"Borrar"** para quitar lo escrito. Texto exacto del botón: `Borrar` (F-007 §5.4; elegido por el usuario el 2026-12-02). Una acción que quite algo usa siempre "Borrar", nunca "Limpiar" ni "Eliminar". Los botones llevan el verbo solo, con mayúscula inicial y sin punto.
- **Mensajes de error:** no hay en VS-001. Los mensajes para el niño (VS-004) serán cortos, amables y en positivo, diciendo qué hacer ("vuelve a escribir…"), nunca culpando.
- **Mensaje para el niño (VS-004):** `¡Uy! Esa letra es de otro idioma. Escribe tu palabra otra vez 😊` (F-006 §5.4; elegido por el usuario el 2026-11-30). Forma de todo mensaje para el niño: primero qué pasó, después qué hacer, con un emoji amable al final; nunca "error", "mal" ni "incorrecto". Sin punto final después del emoji.
- Nombre de la app en pantalla y en la pestaña del navegador: **"Contapp"** (D-010).

## 9. Accesibilidad
- **Contraste AA** en los dos modos (tabla de la sección 2): 4,5:1 para el texto normal; 3:1 para el texto grande y para el borde y el foco del campo.
- **Zonas táctiles:** el campo mide al menos 44 px de alto (con 2 líneas, ≈ 82 px). El único otro control es `ClearButton` (VS-005): al menos 56 × 56 px y a 31,4 px del campo.
- **Etiqueta visible** del campo, unida a él (al tocar la etiqueta se activa el campo).
- **Nunca solo color:** cada ficha lleva su nombre escrito. Desde VS-002 lleva además su imagen, que se distingue por la forma y no solo por el color.
- **Letras pintadas en el campo (VS-003):** son la excepción de §1 (solo color). El lector de pantalla lee el texto una sola vez, sin nombres de colores. El cursor va en `--color-text` para que no se confunda con el azul de Consonantes (aprobado por el usuario, 2026-11-29).
- **Imagen del grupo (VS-002):** es decorativa y no tiene texto alternativo, porque el nombre ya está escrito. La ficha se sigue leyendo "Vocales, 4".
- **Botones (VS-002):** zona táctil de al menos 56 × 56 px (regla de §5).
- **`ClearButton` (VS-005):** texto e ícono sobre su fondo 6,5:1 / 12,6:1; fondo contra la pantalla 6,5:1 / 12,6:1; presionado (`--color-bg` sobre `--color-text`) 16,7:1 / 15,4:1; anillo de foco contra la pantalla 6,5:1 / 12,6:1. El lector lo dice como botón con el nombre de su texto visible y no lee el ícono. Al borrar no se anuncia nada: el foco pasa al campo y el lector lee el campo vacío. No hay región de anuncio nueva.
- **Foco visible:** anillo de `--focus-ring-width` (3 px) en `--color-focus` cuando el campo está activo, y en `ClearButton` cuando llega el foco con un teclado físico.
- **Lectores de pantalla:** cada ficha se lee como el par "Vocales, 4" (nombre y valor). En VS-001 los conteos no se anuncian solos con cada letra, porque leerlos en cada tecla sería ruidoso. Se revisará si alguien lo pide.
- **Aviso para el niño (`Notice`, VS-004):** letra en `--color-text` sobre `--color-bg` (16,7:1 / 15,4:1). Vive en una región de anuncio amable (`role="status"`) que siempre está en la página y vacía sin aviso; al aparecer, el lector dice el texto visible una vez, también el emoji (elección del usuario, 2026-11-30). El foco se queda en el campo; el aviso no se enfoca. Sin animación, así que "Reducir movimiento" no tiene nada que apagar.
- **Acercar la pantalla:** no se bloquea el zoom del navegador.
- **Pantalla completa desde el ícono (VS-006):** hora y batería del iPhone sobre `--color-bg`: negro sobre #FFFFFF 21:1 y blanco sobre #142017 16,8:1 (21:1 si el iPhone pinta la zona de negro). `AppIcon` («a b 1»): «a», «b» y «1» sobre la pizarra 6,7 · 7,8 · 9,7 (≥ 4,5); VoiceOver lo lee "Contapp". Sin controles ni regiones de anuncio nuevas.
- **Idioma de la página:** español de Colombia (`es-CO`).

## 10. Historial
| Fecha | Cambio | Motivo |
|---|---|---|
| 2026-11-26 | Creación a partir de la propuesta C2 "Pizarra con fichas": tokens claro/oscuro, letra, espacios, 4 componentes, textos y accesibilidad | Elección del usuario (D-010), entre las propuestas A, B, C y C2 |
| 2026-11-26 | Nota del stack (D-011); columna "Base en el código" de los 4 componentes (§5); lista de medidas fijas aprobadas con su regla (§4); se corrige el "2 px" de la fila de `--space-1`. Maqueta F-001: relleno del campo de `14px` a `var(--space-3)` | D-011 y revisión visual del lote 2 de VS-001 (hallazgos 1 y 2, opción A aprobada por el usuario) |
| 2026-11-27 | **[VS-002, pendiente de aprobación]** 4 tokens de color por grupo (juego 1) con su contraste (§2); token `--size-group-image` y nuevos usos de los espacios para que los 4 grupos quepan con el teclado abierto (§4); variante por grupo de `CountCard`, componente `GroupImage` y regla de botones para VS-005 (§5); accesibilidad de la imagen y de los botones (§9). Letra escolar como opción, no fijada (§3) | Diseño de F-002 y F-003 (VS-002). Lo aprueba el usuario junto con la imagen y el juego de colores que elija |
| 2026-11-27 | Se deja solo lo elegido y se quitan las marcas "[VS-002, pendiente]": imágenes de la opción B (§5 `GroupImage`), colores del juego 1 (§2; el juego 2 queda descartado), imagen al lado del número, letra del iPhone (§3; Andika no entra en VS-002). Usos de los espacios pasan a la tabla de §4. `--color-primary` queda solo para el título y `--color-border` queda reservado, porque el número y el borde de la ficha van en el color de su grupo. Se une la tabla de §5, que estaba partida por una línea en blanco | Elección del usuario (2026-11-27). Falta la aprobación final del diseño en F-002 y F-003 §5 |
| 2026-11-29 | **[VS-003, pendiente de aprobación]** Excepción del principio 4 para las letras del campo (§1, §9); contraste recalculado de las letras pintadas, cursor y letra a medio componer en `--color-text` (§2); Andika tampoco entra en VS-003 (§3); variante "con letras pintadas" de `TextField` (§5). Sin tokens nuevos | Diseño de F-004 (VS-003). Lo aprueba el usuario junto con F-004 §5 |
| 2026-11-29 | Aprobado por el usuario: cursor en `--color-text`, resaltado de la selección del iPhone y emojis (también 1️⃣, ©/®/™ con selector) con sus colores (§2, §5, §9). Siguen pendientes la aprobación del diseño de F-004 y la decisión del Manager sobre el principio 4 | Respuestas del usuario a las preguntas 1 a 3 del designer (VS-003) |
| 2026-11-29 | Se quitan las marcas "[VS-003, pendiente]": excepción del principio 4 solo para las letras del campo (D-027), letras pintadas con su contraste (§2), variante de `TextField` (§5) y accesibilidad (§9) | Aprobación del diseño de F-004 por el usuario (2026-11-29) |
| 2026-11-30 | **[VS-004, pendiente de aprobación]** Token `--size-card-min-height` (104 px, sale de las medidas fijas) (§4); componente `Notice`, "aviso para el niño", con opciones A y B de lugar (§5); primer estado de alerta, solo por letra de otro idioma (§6); texto del mensaje y forma de los mensajes para el niño (§8); accesibilidad del aviso (§9). Sin colores nuevos | Diseño de F-006 (VS-004). Lo aprueba el usuario junto con F-006 §5 (texto, lugar y emoji) |
| 2026-11-30 | **[VS-004, pendiente de aprobación]** Se deja solo lo elegido: `Notice` debajo del campo, encima de la 1.ª fila (§5; la opción B queda descartada); mensaje variante 1 (§8); VoiceOver lee el emoji (§9) | Respuestas del usuario a las preguntas 1 a 3 del designer (VS-004) |
| 2026-11-30 | Se quitan las marcas "[VS-004, pendiente]" de §4, §5, §6, §8 y §9: token `--size-card-min-height` (la medida fija "Alto mínimo de la ficha" sale de la lista de §4 y `CountCard` usa el token), componente `Notice`, estado de alerta por letra de otro idioma, mensaje para el niño y accesibilidad del aviso | Aprobación del alcance y del diseño de VS-004 (F-006) por el usuario (2026-11-30) |
| 2026-12-02 | **[VS-005, pendiente de aprobación]** Tokens `--size-touch-button`, `--size-button-icon`, `--focus-ring-width` y `--focus-ring-offset` (el anillo de foco sale de las medidas fijas) (§4); componente `ClearButton` con opciones A y B de lugar (§5); orden con el botón (§7); verbo "Borrar" (§8); accesibilidad del botón (§9). Sin colores nuevos | Diseño de F-007 (VS-005). Lo aprueba el usuario junto con F-007 §5 (lugar, texto e ícono) |
| 2026-12-02 | Se quitan las marcas "[VS-005, pendiente]" y se deja solo lo elegido: `ClearButton` y `TitleRow` en la tabla de §5 (botón en la fila del título; la opción B queda descartada), texto `Borrar` con el ícono de borrador (§5, §8), orden de la pantalla (§7), accesibilidad (§9). Los 4 tokens nuevos quedan en §4; el anillo de foco sale de la lista de medidas fijas; la etiqueta va pegada a `TitleRow` (uso de `--space-2`) | Elección y aprobación del diseño de F-007 por el usuario (2026-12-02): opción A, `Borrar`, borrador de tablero |
| 2026-12-03 | **[VS-006, pendiente de aprobación]** Componente `AppIcon` con 3 opciones de dibujo (§5); abrir desde el ícono: zona de la hora, mientras abre y sin conexión (§7); contraste de la zona de la hora y del ícono (§9). Sin tokens ni colores nuevos | Diseño de F-008 y F-009 (VS-006). Lo aprueba el usuario junto con F-008 §5 (eligiendo el dibujo) y F-009 §5 |
| 2026-12-03 | Se quitan las marcas "[VS-006, pendiente]" de §5, §7 y §9 y se deja solo lo elegido: `AppIcon` opción C «a b 1» de colores (A y B quedan descartadas; sus maquetas son solo registro). Teclado abierto a 320: basta con ver `Borrar` y la línea donde se escribe; las 4 fichas se exigen a 390, y que quepan a 320 es un borde que espera para "Ver bien en otros tamaños" (§7) | Elección del usuario (2026-12-03): P-D1 = C y P-D2 = (a) |
