# Plan de trabajo — VS-003 "Ver cada letra en su grupo"
**Aprobación del plan:** Aprobado — 2026-11-29 (usuario: técnica "capa de colores"; ajuste solo para el iPhone en P-3 aprobado de antemano si las fotos del lote 2 muestran corrimiento; DT-019 fuera)

**Fecha:** 2026-11-29 · **Autor:** planner · **Feature:** F-004 (aprobada, alcance + diseño = DoR, 2026-11-29) · **Deuda que entra:** DT-010 · **Esbozo:** `_project/slices/VS-003.md` §8 (aprobado 2026-11-29) · **Diseño:** `_project/design/F-004/mockup.html`, `_project/design-system.md` · **Stack:** D-011, sin cambios · **Navegador mínimo:** iOS / Safari 16.4 (D-026)

---

## 1. Resumen
Se pinta, **en el mismo campo donde se escribe**, cada carácter con el color de su grupo: vocales en rojo, consonantes en azul, números en naranja y otros en morado. Los emojis conservan sus colores y los espacios no llevan nada. El color sale de las **mismas reglas del conteo**, así que la letra roja siempre suma en Vocales.

- **8 pasos** (P-1 a P-8): son los del esbozo aprobado, con el mismo número, nombre y orden. No se agregó, partió ni juntó ninguno.
- **4 lotes.** Cada uno cabe en una sesión y termina en verde.

| Lote | Pasos | Qué ve el usuario al terminar | Líneas de app (`src/` + `index.html`, estimado) | Nivel de riesgo esperado (archivos que lo deciden) |
|---|---|---|---|---|
| 1 | P-1, P-2 | Nada nuevo en pantalla. Las pruebas ya dicen, letra por letra, el grupo de cada carácter | ~55 | **Alto (2)**: `src/counting.ts` (la regla del conteo pasa a una función compartida) y `src/coloredText.ts` (nuevo). P-1 solo sería **Bajo** |
| 2 | P-3 | En la preview: escribir "casa" o pegar "¡Hola, 2026! 😀" y ver cada letra de su color, en claro y en oscuro | ~60 | **Alto (2)**: `src/main.ts` (se engancha al flujo que filtra y reescribe el campo), `index.html`, `src/styles.css` |
| 3 | P-4, P-5 | Los colores siguen al borrar, pegar en medio, deshacer y componer una tilde. Con más de 5 líneas, al desplazar, cada letra conserva su color | ~35 | **Alto (2)**: `src/main.ts`, `src/coloredText.ts` |
| 4 | P-6, P-7, P-8 | Cambio de modo con la app abierta, prueba en la versión publicada y comprobación en su iPhone con fotos | 0 (si P-6 no pide CSS) | **Bajo**: solo `tests/` y evidencia. Si P-6 obliga a tocar `src/styles.css`, **Normal** |

Total de la slice: ~150 líneas de app. Ningún lote pasa de ~200.

**Revisión de cierre (etapas 9b y 10):** el diff de la slice toca `src/counting.ts` y `src/main.ts`, así que es **Alta**. Ninguna dependencia nueva (no hay tipo 6).

**Para explicárselo al usuario:**
- **Lote 1:** primero se agregan 4 pruebas que faltaban del conteo. Luego se enseña a la app a decir, carácter por carácter, a qué grupo pertenece, con las mismas reglas del conteo. En pantalla todavía no cambia nada.
- **Lote 2:** se pone, justo encima del campo, una "capa de colores" transparente que repite el texto con cada letra pintada. El campo de verdad queda debajo, con su texto invisible: sigue siendo el mismo campo de siempre (teclado, cursor, pegar, deshacer). Usted mira la preview en su iPhone y manda 3 fotos para confirmar que los colores caen justo sobre sus letras.
- **Lote 3:** se cubren los casos difíciles: editar en medio, deshacer, la letra a medio componer y el texto largo que se desplaza.
- **Lote 4:** se prueba el cambio de modo con la app abierta y la versión publicada. Al final usted hace la lista completa en su iPhone.

---

## 2. Preparación

### 2.1 Rama y carpeta
- Rama `feature/VS-003-letras-en-su-grupo`, creada desde `main` al aprobarse este plan, en la carpeta `../CONTAPP-VS-003` (playbook §8).
- Preparar con `npm ci` y `npx playwright install webkit`.

### 2.2 Dependencias nuevas
**Ninguna.** No se agrega ningún paquete, letra ni archivo. Todo es TypeScript y CSS propios. Se descartó la librería "highlight-within-textarea", que hace lo mismo pero trae jQuery y sería riesgo Alto (6).

### 2.3 Técnica para pintar dentro del campo (lo central de esta slice)

**El problema, en sencillo:** un campo de texto del navegador (`<textarea>`) pinta todo su texto de **un solo color**. No existe una forma de decirle "esta letra en rojo y esta en azul".

**Opciones comparadas:**

| | Opción | Cómo funciona | A favor | Contra principal | Resultado |
|---|---|---|---|---|---|
| **A** | **Capa de colores sobre el campo** (elegida) | El `<textarea>` se queda igual, con su texto **transparente**. Encima va un `<div>` del **mismo tamaño, letra y relleno**, que no recibe toques y que el lector de pantalla no lee. En ese `<div>` cada carácter va en un `<span>` con el color de su grupo. Cada cambio del campo vuelve a pintar la capa, y la capa se desplaza junto con el campo | El campo de verdad no cambia: teclado del iPhone, cursor, selección, lupa, pegar, deshacer y rehacer nativos (TC-044), los atributos que apagan el corrector (TC-031) y la composición de tildes siguen siendo del navegador. Sin dependencias. Las pruebas de F-001 que leen `text-field` no cambian | **Las dos capas tienen que coincidir al píxel.** Si la letra, el relleno, el corte de línea o el desplazamiento difieren, los colores se "corren" de su letra. Además, el texto queda dos veces en la página (una invisible en el campo y otra en la capa), así que las pruebas que leen el texto visible de toda la página cambian (§7) | **Elegida**, con 3 protecciones: una prueba de alineación píxel a píxel (§5.3), la regla "una sola vez" (§5.3) y fotos del iPhone al cerrar el lote 2 (§2.5) |
| **B** | Campo editable propio (`contenteditable`) con `<span>` de colores | Se cambia el `<textarea>` por un `<div>` editable y se pintan sus letras | Las letras de color son las mismas que se editan: no hay dos capas que alinear | **Cambia el elemento del campo.** Al reescribir los `<span>` en cada tecla, el navegador pierde su deshacer nativo (habría que hacer uno propio, DT-003) y puede cortar la composición de tildes. También hay que reponer el cursor a mano. Rompe TC-031 (`TEXTAREA`, `rows`), TC-060 (cero `contenteditable`), `selectionOf`/`select` de las pruebas y el conteo de controles | Descartada |
| **C** | CSS Custom Highlight API (`::highlight()`) | Se marcan rangos de texto y se les da color con CSS, sin tocar el DOM | Sin copia del texto | **No llega al texto de un `<textarea>`**: un `Range` se ancla a nodos del DOM (MDN), y el texto de un `<textarea>` no es un nodo de la página. Exigiría la opción B. Su versión mínima en Safari no salió en Context7, y podría ser posterior a iOS 16.4 (D-026) | Descartada |

**Por qué A es segura (y no hace falta volver al usuario):**
- No cambia el elemento del campo: sigue siendo el mismo `<textarea id="text-field" data-testid="text-field">` con los mismos atributos.
- No agrega dependencias.
- Lo que la app hace hoy al filtrar y reescribir el campo no se toca. La capa solo **lee** `textField.value` después de cada cambio. No se agrega ninguna escritura nueva a `textField.value` ni a la selección, así que DT-003 no empeora (criterio en P-3 y P-4).
- Su riesgo principal (colores corridos) se mide de forma automática en WebKit y se confirma con fotos en el iPhone antes de seguir con el lote 3.

**Cómo queda cada cosa que no se puede perder:**

| Lo que no se puede perder | Con la capa de colores |
|---|---|
| Teclado del iPhone (letras, "123", emojis) | Lo sigue abriendo el `<textarea>`: la capa tiene `pointer-events: none` y los toques pasan al campo |
| Cursor | Lo dibuja el `<textarea>`. Como su texto es transparente, el cursor se fija en `caret-color: var(--color-text)`, que es justo lo aprobado en F-004 §5.3. Según MDN, con `auto` el cursor tomaría el color del texto |
| Selección, agarraderas y lupa | Del iPhone, sobre el `<textarea>`. Las letras de color quedan encima del resaltado, como pide F-004 §5.3 (sin `::selection` propio) |
| Pegar | El navegador lo hace en el `<textarea>`. La app filtra como hoy (`applyInput`) y después pinta |
| Deshacer y rehacer (TC-044, DT-003) | Siguen siendo los del navegador. La capa solo se vuelve a pintar con lo que quedó en el campo |
| Corrector, sugerencias y mayúscula automática apagados (D-009, D-010, TC-031) | Los atributos siguen en el mismo `<textarea>`, sin cambios |
| Composición de tildes (CA-33) | La hace el navegador en el `<textarea>`. Mientras dura, la parte que se compone se pinta sin color de grupo (`--color-text`) y los conteos no cambian (P-4) |
| Más de 5 líneas (CA-34) | La capa tiene el mismo alto y el mismo desplazamiento que el campo. Cada vez que el campo se desplaza, la capa copia su `scrollTop` (P-5) |
| Alto y espacios del campo (CA-30) | La capa va en `position: absolute` dentro de una caja que mide lo mismo que el campo. No suma alto ni espacio. `fitHeightToText` sigue igual |
| Lector de pantalla (CA-29) | La capa lleva `aria-hidden="true"`: VoiceOver solo lee el `<textarea>`, una vez |
| Copiar a otra app | Copia el `<textarea>`: solo el texto, sin colores (decisión del usuario) |

**Detalles técnicos que fija el plan (el coder los sigue):**
- **Texto invisible del campo:** `-webkit-text-fill-color: transparent` en `.field`. El `color` del campo **se queda** en `var(--color-text)`, para que la marca del sistema durante la composición (que usa el color del texto) se siga viendo. Según MDN, `-webkit-text-fill-color` pinta el relleno de las letras y, si no se fija, se usa `color`.
- **Misma geometría:** la capa y el campo comparten en un solo selector CSS la letra (`font-family`, `font-size`, `font-weight`, `line-height`, `letter-spacing`, `word-spacing`, `tab-size` y `font-kerning: none`), el relleno, el ancho del borde, `box-sizing`, `white-space: pre-wrap`, `overflow-wrap: break-word` y `overflow-y: auto`. Con `overflow-y: auto` en las dos, si un navegador de computador muestra barra de desplazamiento, la muestran las dos y el ancho útil sigue siendo el mismo. La capa tiene borde **transparente** del mismo ancho y fondo transparente. **`font-kerning: none`** (aprobado por el usuario el 2026-11-30, a propuesta del tester en el lote 2): con una letra por `span` la capa pierde el kerning y, sin apagarlo en las dos, la frase de 50 a 320 px se desalinea 4,8 %.
- **Ajuste de texto del iPhone:** `-webkit-text-size-adjust: 100%` en la caja que envuelve las dos (lo heredan ambas), para que Safari no agrande la letra de una sola.
- **Salto de línea al final:** si el texto termina en salto de línea, la capa agrega al final un `<br>` (sin texto), para que tenga la misma última línea vacía que el campo (P-5).
- **Pintar sin riesgo de inyección:** la capa se arma con `document.createElement("span")` y `textContent`, **nunca con `innerHTML`**. El texto lo escribe una persona y podría traer `<`, `>` o `&`.

**Verificado en Context7 (2026-11-29):**
- `caret-color` (`auto` = `currentColor`), `-webkit-text-fill-color`, `InputEvent.isComposing` y el constructor `InputEvent(type, { isComposing, inputType, data })`, y que el Custom Highlight API trabaja sobre `Range` de nodos del DOM: `/mdn/content`.
- `locator.dispatchEvent` y `keyboard.insertText`: `/microsoft/playwright` (la versión instalada es 1.64.1). Playwright **no** tiene una función para simular un teclado que compone. Por eso TC-083 se simula con eventos (P-4).
- **No verificado:** la versión de Safari que trae el Custom Highlight API (la consulta a `/mdn/browser-compat-data` no la devolvió). No hace falta, porque la opción C se descarta por otra razón.

### 2.4 Variables de entorno (solo nombres)
| Nombre | ¿Secreto? | Para qué | Paso |
|---|---|---|---|
| `E2E_BASE_URL` | No | Dirección de la preview contra la que corre el proyecto `published` | P-7 |

### 2.5 Lo que debe hacer el usuario a mano
| Cuándo | Qué | Tiempo aprox. |
|---|---|---|
| Antes de empezar | Aprobar el plan y responder las preguntas del reporte | 5 min |
| **Al cerrar el lote 2** (comprobación temprana, L-017) | En la preview del lote 2, en su iPhone, con Safari: (1) pegar `¡Hola, 2026! 😀` y tomar una foto de cerca del campo. ¿Cada color cae justo sobre su letra, sin "sombra" ni letra doble? (2) Escribir `el sol sale y la luna se va a dormir en su camita.` y tocar en medio del texto. Foto: ¿el cursor se ve en el color del texto (casi negro), no en azul? (3) Mantener el dedo sobre una palabra para seleccionarla. Foto: ¿se selecciona y se lee? | 5 min |
| Lote 4, P-8 | La lista completa de TC-082 (§3, P-8), en claro y en oscuro, con fotos | 20 min |
| Lote 4, P-7 (solo si pasa) | Si la prueba publicada ve la barra de Vercel, apagarla en las previews (L-048, L-054). El Manager lo guía | 2 min |
| Al final | Aceptar la preview (commit exacto) y el mensaje de fusión (playbook §5) | — |

---

## 3. Pasos

### Convenciones para todos los pasos
- **Iguales a las de VS-002** (plan VS-002 §3):
  - "escribir" = `pressSequentially`;
  - "pegar" = `page.keyboard.insertText`;
  - caracteres especiales con su código (L-002, L-009, L-018);
  - las pruebas de **control** (pasan en el rojo a propósito) se marcan así en el reporte del tester.
- **Archivos nuevos del tester:**
  - `tests/unit/colored-text.test.ts` (unitarias de aceptación de F-004);
  - `tests/e2e/colored-text.spec.ts` (E2E de F-004).

  `colored-text.spec.ts` corre en el proyecto `iphone` sin cambiar `playwright.config.ts`, porque no coincide con `published` ni con `captures`.
- **Archivos nuevos del coder:**
  - `src/coloredText.ts`;
  - `src/coloredText.test.ts` (unitarias de TDD, como `src/counting.test.ts`).
- **Notación de colores en las pruebas** (§5.3, `readPainted`): una letra por carácter del campo:
  - `V` vocal, `C` consonante, `N` número, `O` otro en morado;
  - `E` emoji (con sus colores);
  - `_` sin color (espacio, tabulación, salto de línea o letra a medio componer).

  Ejemplo: `"¡Hola, 2026! 😀"` → `OCVCVO_NNNNO_E`.
- **Capturas por lote:** el tester actualiza `tests/e2e/captures.spec.ts` con **todos los estados del diseño de F-004 vigentes en el lote** (§4). El coder lo corre en su cierre con `npx playwright test --project=captures --output=_project/slices/VS-003/evidence/capturas/lote-N`.
- **Lecciones de pruebas que aplican a todos los pasos de pantalla:**
  - **L-010:** en Windows y en la CI la letra no es SF Pro; lo que cabe y dónde se parte una línea se confirma en el iPhone.
  - **L-035:** el rojo se comprueba leyendo la aserción que falla.
  - **L-019:** si hay muchos rojos, correr por grupos con `--grep`.
  - **L-045:** el tester prueba sus pruebas; inyecta CSS dañado y deben fallar por su razón.
  - **L-051:** los estilos fijos se leen juntos, no con muchas `expect.soft`.
- **El coder no escribe E2E** que repitan las del tester.
- **Pruebas que pasan antes de existir el código (PI-5):** en P-4, P-5 y P-6 varias pruebas **ya pasan** con lo de P-3. La razón: la capa se vuelve a pintar en `refreshScreen`, por donde pasa **todo** cambio del campo. Esas pruebas se escriben primero igual, como **control** (protegen contra regresiones), y el tester demuestra con L-045 que detectan un error. El rojo de verdad de cada paso queda dicho en el paso.

---

### P-1 — Pruebas de 4 bordes del conteo (esbozo 1)
- **Feature:** DT-010 · **Casos:** regresión del conteo (TC-003 a TC-023 siguen iguales).
- **Capa:** prueba. Sin cambio de comportamiento.
- **Qué es, en sencillo:** se agregan 4 pruebas a casos raros del conteo que nadie probaba. La app no cambia. Esto protege la regla justo antes de que el paso 2 la reorganice.
- **Archivos:**
  - **Tester** (su zona, `tests/`):
    - `tests/unit/counting.test.ts`: 4 pruebas con nombre de DT-010. Fijan el comportamiento de hoy de `countCharacters` (el filtro impide que los 3 primeros lleguen a la pantalla):

      | Prueba | Texto (con su código) | Conteo esperado (V/C/N/O) |
      |---|---|---|
      | DT-010 — Prepend + dígito | `"\u{0600}1"` | `0/0/0/1` (un solo carácter, en Otros, no en Números) |
      | DT-010 — Prepend + espacio | `"\u{0600} "` | `0/0/0/1` |
      | DT-010 — espacio + tilde | `" \u{0301}"` | `0/0/0/1` |
      | DT-010 — salto de línea | `"la\ncasa"` | `3/3/0/0` |

    - `tests/e2e/published.spec.ts:42`: `EVIDENCE` pasa a `"_project/slices/VS-003/evidence/published"`. Va en este paso, y no en P-7, para que ninguna corrida de `npm run test:published` sobrescriba la evidencia de VS-002 (VS-003.md §5).
- **Prueba que va primero:** no hay rojo posible, porque el comportamiento ya existe. El respaldo es un **criterio escrito antes** (PI-5):
  - (a) el tester anota el número de pruebas de `npm run test:unit` antes y después: después hay 4 más, todas en verde;
  - (b) el tester demuestra que cada prueba muerde (L-045, sin tocar `src/`): en su reporte dice qué mutante de `src/counting.ts:8-9` mata cada una (p. ej. quitar `^` de `DIGIT` hace que `"\u{0600}1"` cuente como número);
  - (c) el Manager corre `npx stryker run` en su verificación y comprueba que los mutantes sobrevivientes de `src/counting.ts:8-9` que cita DT-010 ya no sobreviven;
  - (d) `npm run check` compila `published.spec.ts`.
- **Lecciones:** L-009 / L-018 (caracteres por su código), L-030 (Prepend delante de lo que juzga una expresión anclada).
- **Reglas de carpeta:** `published.spec.ts` no corre en la CI ni en `npm run test:e2e`. Solo se comprueba que compila.
- **Terminado cuando:** de (a) a (d) se cumplen. La fila DT-010 de `_project/tech-debt.md` la marca el Manager en `main`.

### P-2 — El grupo de cada carácter (esbozo 2)
- **Feature:** F-004 · **Casos:** TC-065, TC-066, TC-067, TC-068, TC-069, TC-070, TC-071 (parte unitaria).
- **Capa:** lógica de las reglas.
- **Qué es, en sencillo:** la app aprende a recorrer el texto carácter por carácter y decir "este es vocal, este es consonante…", con **la misma** regla que ya usa para contar. Después, el conteo se calcula a partir de esa misma lista, así no pueden existir dos versiones de la regla. En pantalla no cambia nada todavía.
- **Archivos:**
  - `src/counting.ts`:
    - nueva `classifyCharacters` y su tipo `ClassifiedCharacter` (§5.2);
    - `countCharacters` pasa a sumar lo que devuelve `classifyCharacters(text.normalize("NFC"))`;
    - `classify`, `VOWELS`, `CONSONANTS`, `DIGIT` y `ONLY_WHITE_SPACE` no cambian de contenido.
  - `src/coloredText.ts` (nuevo): `isEmoji` y `paintPieces` (§5.2). `paintPieces` usa `classifyCharacters` y no repite ninguna regla del conteo.
  - `src/coloredText.test.ts` (nuevo, coder, TDD).
- **Prueba que va primero:** la de aceptación del tester, `tests/unit/colored-text.test.ts`:
  - **TC-065:** `paintPieces("¡Hola, 2026! 😀")` → 14 piezas, cuyo texto unido es exactamente la entrada, con la notación `OCVCVO_NNNNO_E`; y `classifyCharacters` del mismo texto con los grupos de TC-065 (espacios con `group: null`).
  - **TC-066 (coherencia):** para cada texto de TC-065 a TC-073 y de DT-010 (también con letras en dos piezas):
    - (1) por cada grupo, las entradas de `classifyCharacters(text)` con ese grupo suman lo mismo que `countCharacters(text)`;
    - (2) toda entrada que no es solo espacio tiene grupo;
    - (3) en `paintPieces(text)`, la cantidad de piezas `char--vowel`, `char--consonant` y `char--digit` es igual al conteo de su grupo, y `char--other` + `char--emoji` es igual a Otros;
    - (4) el texto unido de las piezas es exactamente la entrada.
  - **TC-067:**
    - `pingüino` → `CVCCVVCV`;
    - `canción` → `CVCCVVC`;
    - `ÁRBOL` y `árbol` → `VCCVC`;
    - `ANA` y `ana` → `VCV`.
  - **TC-068:**
    - `Ñandú` → `CVCCV`;
    - `niño` → `CVCV`;
    - `y` → `C`;
    - `rey` → `CVC`;
    - `Yo` → `CV`;
    - `chorro` → `CCVCCV`;
    - `llave` → `CCVCV`.
  - **TC-069:**
    - `2026` → `NNNN`;
    - `a1b2` → `VNCN`;
    - `¿?¡!,.@#` → `OOOOOOOO`;
    - `©®™` (sin selector) → `OOO`;
    - `"\u{1F468}\u{200D}\u{1F469}\u{200D}\u{1F467}"` (familia) → `E` (una sola pieza);
    - `"\u{1F1E8}\u{1F1F4}"` (🇨🇴) → `E`;
    - `"©\u{FE0F}®\u{FE0F}™\u{FE0F}"` → `EEE`;
    - `isEmoji` da `true` para cada uno de estos emojis y `false` para `©`, `®`, `™`, `#`, `1`, `a`, `¡`.
  - **TC-070:**
    - `"  la  casa  "` → `__CV__CVCV__` y conteo `3/3/0/0`;
    - `"a\tb\nc"` → `V_C_C`;
    - `""` → sin piezas;
    - `"   "` → `___` y `0/0/0/0`.
  - **TC-071:**
    - `"a\u{0301}"` → una pieza `V`, y `"n\u{0303}"` → una pieza `C` (texto sin normalizar, tal como llega);
    - `"²½ªº´"` → `OOOOO`;
    - `"1\u{FE0F}\u{20E3}"` (1️⃣) → `E`, con `classifyCharacters` en `other`, y suma 1 en Otros.
  - **No se prueban** ❤ ni ☺ sin selector (borde que espera, decisión del usuario).
  - **Rojo:** fallan porque `classifyCharacters`, `paintPieces` e `isEmoji` no existen. Las unitarias de hoy (`tests/unit/*`, `src/*.test.ts`) son **control** y deben seguir en verde sin tocarlas.
- **Lecciones:** L-009 / L-018 (caracteres por su código), L-023 (un emoji se juzga por lo que es en total), L-024 (sin la bandera `i` en listas cerradas).
- **Terminado cuando:**
  - `npm run test:unit` está en verde: lo nuevo y todas las unitarias de VS-001 y VS-002 sin cambios;
  - `npm run test:e2e` completo en verde (el conteo cambió por dentro);
  - `git diff -- src/counting.ts` no cambia el contenido de ninguna expresión regular ni de `VOWELS` y `CONSONANTS`.

### P-3 — Las letras con su color en el campo (esbozo 3)
- **Feature:** F-004 · **Casos:** TC-074, TC-079, TC-080, TC-081, y la parte E2E de TC-065, TC-067, TC-068, TC-069 y TC-071.
- **Capa:** pantalla (marcado, estilos y enganche en `main.ts`).
- **Qué es, en sencillo:** se agrega la "capa de colores" sobre el campo (§2.3). El texto del campo se vuelve invisible y la capa muestra el mismo texto, en el mismo lugar, con cada letra de su color. El cursor pasa al color del texto.
- **Archivos:**
  - `index.html`: el `<textarea>` queda **igual** (mismos atributos, mismo orden) y se envuelve así:
    ```html
    <div class="field-box">
      <textarea class="field" id="text-field" data-testid="text-field" rows="2" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"></textarea>
      <div class="colored-text" data-testid="colored-text" aria-hidden="true"></div>
    </div>
    ```
  - `src/styles.css` (bajo `/* TextField */`):
    - `.field-box { position: relative; -webkit-text-size-adjust: 100%; }`;
    - un selector compartido `.field, .colored-text` con todo lo de la geometría (§2.3);
    - `.field` conserva fondo, borde, radio, `max-height`, `resize` y el foco, y suma `-webkit-text-fill-color: transparent` y `caret-color: var(--color-text)`;
    - `.colored-text { position: absolute; inset: 0; margin: 0; color: var(--color-text); background: transparent; border-color: transparent; border-style: solid; pointer-events: none; }`;
    - `.char--vowel { color: var(--color-vowel); }`, y lo mismo para `consonant`, `digit` y `other`, igual que en la maqueta;
    - `.char--emoji` **sin** regla de color: hereda `--color-text`, y el emoji conserva sus colores.
  - `src/coloredText.ts`: suma `showColoredText` (§5.2).
  - `src/main.ts`: toma el elemento `#text-field + .colored-text` (o por su clase), y en `refreshScreen` llama `showColoredText(coloredText, paintPieces(textField.value))`. **Nada más cambia** en `main.ts`: ninguna escritura nueva a `textField.value` ni a la selección (DT-003 no empeora).
- **Prueba que va primero:** la de aceptación del tester.
  - **Cambios a ayudas compartidas** (van antes, en el trabajo A del tester):
    - `tests/e2e/field-helpers.ts` → `expectNoNotice` lee el texto visible de la página **sin la capa** `colored-text`. El texto esperado sigue siendo `Contapp Escribe una palabra o frase Vocales # Consonantes # Números # Otros #`. Así pasa igual antes y después de P-3 (es control) y sigue sirviendo a todas las E2E.
    - `tests/e2e/didactic-screen.spec.ts:212-231` (TC-060) y `tests/e2e/typing.spec.ts:186-209` (TC-027) dejan de leer `body.innerText` por su cuenta y usan la misma función compartida (L-042).
    - Nuevas ayudas en `field-helpers.ts` o en un archivo nuevo `tests/e2e/color-helpers.ts`: `readPainted`, `expectColorsAligned` y `expectFieldTextHidden` (§5.3).
  - **`tests/e2e/colored-text.spec.ts`:**
    - **TC-074:**
      - escribir `casa` letra por letra: después de cada tecla, `readPainted` da `C`, `CV`, `CVC`, `CVCV` y el conteo cambia en la misma lectura (§5.1: ya están al día);
      - pegar `"¡Hola, 2026! \u{1F600}"` → `OCVCVO_NNNNO_E` y `2/2/4/4`;
      - cada `span` de grupo con el color de su token, en claro y en oscuro (tabla §5.1);
      - `caret-color` del campo = `--color-text` y `-webkit-text-fill-color` del campo transparente;
      - `expectColorsAligned` con ese texto y con 100 "m" pegadas (una palabra que se parte dentro del ancho, F-004 §5.6), a 390 × 844 y a 320 × 568.
    - **TC-067, TC-068, TC-069, TC-071 (E2E):** pegar cada palabra de P-2 en el campo vacío y comprobar con `readPainted` la misma notación.
      - Los emojis son `E` y su `span` **no** tiene el color de `--color-other`.
      - Las letras pegadas en dos piezas quedan como **una** letra pintada.
      - `"\u{0663}"` (٣) → no entra, con `expectRejected`.
      - Los conteos coinciden con cada caso.
    - **TC-079:** en claro y en oscuro, con `"aeb1¡"` pegado: el contraste WCAG del color de cada `span` `char--<grupo>` sobre el `background-color` de `text-field` es ≥ 4,5:1. Se calcula en la prueba, como en TC-052.
    - **TC-080:**
      - (a) atributos de TC-031 iguales, con las letras pintadas;
      - (b) `colored-text` tiene `aria-hidden="true"` y su `textContent` es exactamente `field.value` (una vez);
      - (c) `toMatchAriaSnapshot` de `main` con el `textbox` "Escribe una palabra o frase" y el texto una sola vez, sin nombres de colores;
      - (d) `expectFieldTextHidden` con `casa 2026 ¡!`: el campo no dibuja letras propias;
      - (e) `expectNoNotice`;
      - (f) toda petición al origen de la app, ninguna con "casa", y `expectNothingStored`.
    - **TC-081 (regresión):** `didactic-screen.spec.ts:297-391` (TC-061) y `:393-460` (aproximación del teclado ≤ 417 px), `screen.spec.ts:82-127` (TC-026) y `:180-228` (alto del campo, de 80 a 85 px vacío y tope de 5 líneas) corren **sin cambios** y en verde.
  - **Rojo:** TC-074, TC-079, TC-080 (b) y (d), y la parte E2E de TC-067 a TC-071 fallan porque no existe `colored-text` y el texto del campo se ve. Son **control**: TC-080 (a), (e) y (f), y TC-081.
- **Lecciones:** L-010 (dónde se parte una línea depende de la letra: la alineación se mide con la misma letra en las dos capas, así que no depende de cuál sea), L-044 (la CI usa otra letra: correr `expectColorsAligned` en la CI antes de dar por bueno el verde), L-042 (el texto esperado de toda la pantalla vive en una sola función), L-055 (el CSS publicado lo reescribe Vite: P-7 comprueba `-webkit-text-fill-color` y `caret-color` en la versión publicada).
- **Reglas de carpeta:** el `data-testid` de la capa **no** empieza por `count-`. Si empezara, lo tomaría el selector de `looks` (`[data-testid^="count-"]`).
- **Terminado cuando:**
  - `colored-text.spec.ts` está en verde;
  - `npm run test:e2e` completo en verde;
  - `git diff -- src/main.ts` no agrega ninguna asignación a `textField.value` ni a `setSelectionRange`;
  - están las capturas del lote 2;
  - el usuario manda las 3 fotos de la comprobación temprana (§2.5).
  - **Si las fotos muestran los colores corridos unos píxeles a un lado** (un relleno interno que Safari del iPhone le pone al `<textarea>` y que WebKit de computador no tiene): el coder agrega en el mismo P-3 un ajuste **solo para el iPhone**, con el corrimiento medido en la foto (no supuesto): `@supports (-webkit-touch-callout: none) { .colored-text { padding-left: calc(var(--space-3) + <corrimiento>); padding-right: calc(var(--space-3) + <corrimiento>); } }`, con un comentario que diga por qué. Se repite la foto. Este ajuste lo aprueba el usuario con el plan (pregunta 2 del reporte).

### P-4 — Los colores siguen al editar (esbozo 4)
- **Feature:** F-004 · **Casos:** TC-072, TC-075, TC-076, TC-083.
- **Capa:** pantalla (comportamiento al editar).
- **Qué es, en sencillo:** al borrar, pegar en medio, reemplazar, deshacer o intentar una letra de otro idioma, cada color sigue a su letra. Lo nuevo de verdad es la **letra a medio componer**: mientras el teclado la está armando, se ve en el color normal del texto y los conteos no cambian. Cuando entra, toma su color en el mismo momento en que sube su ficha.
- **Archivos:**
  - `src/coloredText.ts`:
    - suma `findPending` (§5.2);
    - `paintPieces` acepta el segundo parámetro `pending`. Si ya lo tenía desde P-2, aquí se prueba de punta a punta.
  - `src/main.ts`, en el `input` con `isComposing`:
    - pinta con `paintPieces(textField.value, findPending(acceptedText, textField.value))`;
    - muestra los conteos de `acceptedText` (los de antes de componer).

    Hoy muestra los conteos de `textField.value`, que incluyen la letra a medio componer: eso es lo que cambia CA-33. Al terminar (`compositionend` o un `input` sin `isComposing`), todo sigue como hoy (`filterChange`). Ninguna escritura nueva a `textField.value`.
- **Prueba que va primero:** la de aceptación del tester.
  - **Cambio a una ayuda compartida:** `tests/e2e/field-helpers.ts` → `looks` y `expectRejected` comparan también `readPainted` y el color calculado de cada `span` de `colored-text`, antes y después del intento (CA-26). La función sigue pasando en todas las pruebas que la usan (control).
  - **`colored-text.spec.ts`:**
    - **TC-072:**
      - con `casa`, escribir `"\u{00E7}"` (ç) → `expectRejected`: texto, cursor, conteos, `CVCV` y colores iguales, sin aviso;
      - en un campo vacío, pegar `"fa\u{00E7}ade"` → `faade`, `CVVCV`, `3/2/0/0`.
    - **TC-075:** con `la casa` (`CV_CVCV`, 3/3/0/0):
      - (1) borrar la `s` (cursor detrás de la `s`, Backspace) → `la caa`, `CV_CVV`, cursor en 5, 3/2/0/0;
      - (2) desde `la casa`, seleccionar `casa` (3 a 7) y escribir `mesa` → `CV_CVCV`, cursor en 7;
      - (3) desde `la casa`, cursor en 2 y pegar `1` → `la1 casa`, `CVN_CVCV`, cursor en 3, 3/3/1/0.
    - **TC-076:** las 4 pruebas de TC-044 (`round1.spec.ts:144-204`) repetidas con colores. Después de **cada** deshacer o rehacer (atajo y orden de edición), `readPainted` corresponde al texto que quedó en el campo y `colored-text.textContent === field.value`. Nunca aparece lo rechazado ni texto repetido. `round1.spec.ts` **no se toca** y debe seguir en verde.
    - **TC-083 (composición simulada en WebKit):** Playwright no simula un teclado que compone (§2.3), así que el tester dispara en el campo los eventos que manda Safari, con `page.evaluate`, y comprueba todo **dentro de la misma evaluación**, justo después de cada evento ("a la vez"):
      1. con `ping` escrito (`CVCC`, 1/3/0/0): `compositionstart`; poner el valor `pingu` con el cursor en 5; disparar `new InputEvent("input", { bubbles: true, isComposing: true, inputType: "insertCompositionText", data: "u" })` → `readPainted` = `CVCC_` y conteos `1/3/0/0`;
      2. poner el valor `ping\u{00FC}`, disparar otra vez `input` con `isComposing: true` y `data: "\u{00FC}"` → sigue `CVCC_` y `1/3/0/0`;
      3. disparar `new CompositionEvent("compositionend", { bubbles: true, data: "\u{00FC}" })` → **en la misma lectura**, `CVCCV` y `2/3/0/0`;
      4. lo mismo con una tilde que espera: valor `ping\u{00A8}` en composición → `CVCC_` y `1/3/0/0`; al terminar con `pingü` → `CVCCV` y `2/3/0/0`.

      Es un complemento: la composición real se confirma en el iPhone (TC-082, punto 1).
  - **Rojo de verdad:** TC-083 falla, porque durante la composición la `u` se pinta como vocal y Vocales sube a 2. **Control** (ya pasan con P-3 y protegen contra regresiones): TC-072, TC-075, TC-076 y el cambio de `looks`. El tester demuestra con L-045 que muerden: inyecta un script que deja la capa sin repintar tras un deshacer, y TC-076 debe fallar.
- **Lecciones:** L-025 (en un campo que se reescribe, atacar también deshacer/rehacer y volver atrás), L-031 (la selección al reemplazar), L-009 (ç por su código).
- **Terminado cuando:**
  - `colored-text.spec.ts` y `round1.spec.ts` en verde;
  - `npm run test:e2e` completo en verde;
  - `git diff -- src/main.ts` no agrega asignaciones a `textField.value` ni a la selección.

### P-5 — Texto largo, desplazamiento, vacío y volver atrás (esbozo 5)
- **Feature:** F-004 · **Casos:** TC-070 (E2E), TC-073, TC-077, TC-084.
- **Capa:** pantalla (límites).
- **Qué es, en sencillo:** con texto que pasa de 5 líneas, el campo se desplaza por dentro y la capa de colores se desplaza con él, letra por letra. Si el texto termina en un salto de línea, la capa también deja esa última línea vacía. Al vaciar, recargar o volver atrás no queda nada pintado.
- **Archivos:**
  - `src/main.ts`: el campo escucha `scroll` (`{ passive: true }`) y copia su `scrollTop` a la capa. Lo mismo al final de `refreshScreen`, después de pintar y de `fitHeightToText`.
  - `src/coloredText.ts`: `showColoredText` agrega un `<br>` al final cuando el texto termina en `"\n"` (§2.3).
  - `pageshow` **no cambia**: ya llama a `refreshScreen`, que deja la capa vacía.
- **Prueba que va primero:** la de aceptación del tester, en `colored-text.spec.ts`:
  - **TC-084:** pegar un texto de **8 líneas** dentro de los 100 caracteres, con letras, números y signos, p. ej. `"la casa\nel sol 2\nmi mamá\n¡hola!\nuno 1\ndos 2\ntres 3\nfin."`. Entonces:
    - el campo mide lo mismo que con 5 líneas (como `screen.spec.ts:210-223`);
    - el `scrollTop` de `colored-text` es igual al del campo (con `expect.poll`) arriba (`scrollTop = 0`), en el medio y abajo del todo (se fija el `scrollTop` del campo);
    - en cada posición, `expectColorsAligned` pasa;
    - con el cursor al final, escribir `"\n"` y luego `a`: después de cada tecla, el campo queda abajo del todo, la capa también y `expectColorsAligned` pasa. La línea vacía final del `"\n"` es justo el caso del `<br>`.
  - **TC-073:** pegar 100 caracteres mezclados (letras, dígitos, signos y 2 emojis, con su largo contado como `textLength`):
    - `readPainted` tiene 100 letras de notación y los conteos coinciden con TC-066 (3);
    - escribir `b` y pegar `b` → `expectRejected` (no entra, nada cambia, sin aviso).
  - **TC-070 (E2E):**
    - pegar `"  la  casa  "` → `__CV__CVCV__` y `3/3/0/0`, y en la capa los espacios no tienen `span`;
    - tabulación y salto de línea igual;
    - vaciar con seleccionar todo + Backspace → `colored-text` sin texto, `0/0/0/0`;
    - `"   "` → `___`, `0/0/0/0`.
  - **TC-077:**
    - escribir `casa` y recargar → `colored-text` vacío y `0/0/0/0`;
    - escribir `casa`, ir a `about:blank` y volver con `page.goBack()` → campo vacío, capa vacía y `0/0/0/0` (D-017).
  - **Rojo de verdad:** TC-084 falla, porque la capa no se desplaza con el campo y, con el `"\n"` final, le falta la última línea. **Control:** TC-070, TC-073 y TC-077.
- **Lecciones:** L-020 (el tope se mide en el límite y pasado el límite, con texto escondido), L-060 (al vaciar, el alto vuelve al del campo vacío por cada camino), L-052 (no depender de la letra para llenar líneas: aquí se usan saltos de línea, no texto largo).
- **Terminado cuando:**
  - `colored-text.spec.ts` y `screen.spec.ts` en verde;
  - `npm run test:e2e` completo en verde;
  - están las capturas del lote 3.

### P-6 — Cambiar de modo con la app abierta (esbozo 6)
- **Feature:** F-004 (borde de F-002) · **Casos:** TC-078.
- **Capa:** pantalla (estilos).
- **Qué es, en sencillo:** si el celular pasa de claro a oscuro con la app abierta, las letras pintadas, los números, los bordes y los dibujos cambian solos, sin recargar. Ya debería pasar, porque todos los colores salen de los tokens que cambian con el modo. Este paso lo **demuestra** con una prueba.
- **Archivos:** ninguno de la app, en principio. Si la prueba encuentra algo que no cambia, el coder lo corrige en `src/styles.css` y el lote pasa a **Normal**.
- **Prueba que va primero:** la de aceptación del tester, en `colored-text.spec.ts`:
  - **TC-078:** abrir en claro y pegar `"¡Hola, 2026! \u{1F600}"`. Se deja una marca en `window`, para comprobar que no se recargó. Luego `page.emulateMedia({ colorScheme: "dark" })`, **sin recargar**:
    - los `span` de cada grupo, los números `count-<grupo>`, los bordes de `count-card-<grupo>` y el `background-color` del `::before` (la imagen) toman los colores oscuros (tablas §5.1 y plan VS-002 §5.1);
    - `caret-color` del campo = `--color-text` oscuro;
    - el texto, el cursor (`selectionOf`), `readPainted` y los conteos quedan iguales;
    - la marca de `window` sigue ahí.

    Después se vuelve a claro y se comprueba lo mismo.
  - **Rojo:** es **control** (se espera que pase con P-3). El tester demuestra con L-045 que muerde: inyecta un CSS que fija `.char--vowel` a un color fijo y la prueba debe fallar al cambiar de modo.
- **Lecciones:** L-051 (leer los estilos juntos).
- **Terminado cuando:** TC-078 en verde y `npm run test:e2e` completo en verde.

### P-7 — Prueba de punta a punta en la versión publicada (esbozo 7)
- **Feature:** F-004 · **Casos:** TC-074, TC-077, TC-078 y TC-080 sobre la versión publicada. Siguen TC-001, TC-002 y TC-024 publicadas, y lo de VS-002.
- **Capa:** prueba de punta a punta. Sin código de la app.
- **Qué es, en sencillo:** se repite el recorrido en la dirección publicada de verdad: abrir, escribir, ver las letras pintadas y los conteos, cambiar de modo, recargar y quedar vacío. Las capturas quedan en la carpeta de VS-003 y la de VS-002 no se toca.
- **Archivos:** el tester amplía `tests/e2e/published.spec.ts`, con `EVIDENCE` ya cambiado en P-1:
  - **TC-074 publicada:**
    - pegar `"¡Hola, 2026! \u{1F600}"` → `OCVCVO_NNNNO_E`, `2/2/4/4` y los colores en claro;
    - `caret-color` y `-webkit-text-fill-color` del campo como en §5.1 (L-055: el CSS publicado lo reescribe Vite);
    - `expectColorsAligned`;
    - captura `tc-074-letras-claro.png`.
  - **TC-078 publicada:** cambiar a oscuro sin recargar; captura `tc-078-letras-oscuro.png`.
  - **TC-077 publicada:** recargar → capa vacía y `0/0/0/0`.
  - **TC-080 publicada:** `colored-text` con `aria-hidden="true"`, texto una sola vez, peticiones al origen y `expectNothingStored`.
- **Prueba que va primero:** el Manager corre `published.spec.ts` contra la preview **del último commit del lote 1**, que no tiene capa de colores. TC-074 y TC-078 deben fallar porque `colored-text` no existe (L-021). Las capturas de ese rojo **se borran** (L-050). Después se corre contra la preview del **commit que se va a aceptar** y debe dar verde. La dirección de cada preview sale de `vercel ls contapp -m githubCommitSha=<sha completo>` (L-026).
- **Lecciones:** L-021, L-026, L-050, L-048 / L-054 (barra de Vercel), L-006.
- **Terminado cuando:**
  - `published.spec.ts` en verde sobre la preview del commit a aceptar;
  - las capturas en `_project/slices/VS-003/evidence/published/`;
  - `_project/slices/VS-002/evidence/published/` sin cambios (`git status` lo muestra).

### P-8 — Comprobación en el iPhone del usuario (esbozo 8)
- **Feature:** F-004 · **Casos:** TC-082 (manual), y la parte real de TC-083 y TC-084.
- **Capa:** prueba manual en el dispositivo.
- **Qué es, en sencillo:** usted abre la preview en su iPhone y hace una sola lista de comprobaciones (L-017), con foto de cada una. Es lo único que dice de verdad si los colores caen sobre su letra con la letra real del iPhone.
- **Archivos:** el Manager anota el resultado en `_project/slices/VS-003/evidence/iphone-manual.md` y guarda las fotos en `_project/slices/VS-003/evidence/` con nombres `p8-<punto>-<modo>.jpg`.
- **Configuración de referencia** (D-009, F-003 §2): Safari con la barra de dirección abajo, teclado de letras en español, corrector y sugerencias apagados, y la preview del commit a aceptar. La dirección exacta se la da el Manager (L-056).
- **Lista** (criterio escrito antes, PI-5). Cada punto en **claro y en oscuro**, con foto y una respuesta sí / no:
  1. **Teclado real:**
     - escribir `pingüino`, con la ü manteniendo la tecla "u";
     - mientras la burbuja está abierta, ¿no aparece nada nuevo pintado y Vocales sigue igual?
     - al soltar sobre la ü, ¿se pinta roja y Vocales sube a la vez?
     - escribir `Mamá` (á manteniendo la "a");
     - pegar o escribir `¡Hola, 2026! 😀`.

     ¿Cada letra tiene el color de su ficha?
  2. **Teclado "123":** escribir `a1b2`. ¿Los números en naranja?
  3. **1️⃣:** escribirlo desde el teclado de emojis. ¿Se ve como emoji con sus colores, sin morado, y suma 1 en Otros?
  4. **Selección:** seleccionar `pingüino` manteniendo el dedo. ¿Se lee bien sobre el resaltado? Si no, pasa al borde que espera "Texto seleccionado".
  5. **Cursor:** tocar en medio de `pingüino`. ¿El cursor se ve en el color del texto (casi negro en claro, casi blanco en oscuro), no en azul?
  6. **Más de 5 líneas:** escribir 8 líneas cortas con la tecla "intro" (p. ej. `la casa` / `el sol 2` / … / `fin.`) y desplazar el campo con el dedo hacia arriba y hacia abajo. ¿Cada letra conserva su color, sin colores corridos ni letras dobles? ¿Se ve pintada la línea donde escribe al seguir escribiendo al final?
  7. **Cambio de modo:** con `¡Hola, 2026! 😀` escrito, cambiar de modo desde el Centro de control sin cerrar Safari. ¿Cambian juntas las letras, los números, los bordes y los dibujos? ¿El texto y los conteos quedan iguales?
  8. **Teclado abierto:** escribir la frase de 50 de F-003 §5.5 (`el sol sale y la luna se va a dormir en su camita.`). ¿Se ven completos los 4 grupos y la línea donde escribe, como en VS-002?
- **Terminado cuando:** los puntos 1 a 8 tienen resultado y foto en los dos modos.
  - Si 1, 2, 3, 5, 6 o 7 fallan, es bloqueante: vuelve como mini-lote en el lote 4, con la foto como evidencia del rojo.
  - Si falla 4, pasa al borde que espera (decisión del usuario).
  - Si falla 8, es bloqueante (CA-30).

---

## 4. Lotes

| Lote | Pasos | Tester (trabajo A, antes del coder) | Coder | Capturas que escribe el tester → el coder las corre a `evidence/capturas/lote-N/` | E2E que el coder corre en su cierre (además de `npm run check` y `npm run test:unit`) | Riesgo |
|---|---|---|---|---|---|---|
| **1** | P-1, P-2 | `tests/unit/counting.test.ts` (DT-010); `published.spec.ts:42` (carpeta de evidencia); `tests/unit/colored-text.test.ts` (TC-065 a TC-071) | `feat(P-2)`: `classifyCharacters`, `countCharacters` sobre ella, `isEmoji`, `paintPieces` | Ninguna: la pantalla no cambia | `npm run test:e2e` completo (el conteo cambió por dentro) | **Alto (2)** |
| **2** | P-3 | `field-helpers.ts` (`expectNoNotice` sin la capa; ayudas nuevas de §5.3); `didactic-screen.spec.ts:212-231` y `typing.spec.ts:186-209` usan la función compartida; `colored-text.spec.ts` (TC-074, TC-079, TC-080, E2E de TC-067 a TC-071, salvo TC-070, que va en el lote 3 con P-5; aclarado con el usuario el 2026-11-30); `captures.spec.ts` **reescrito** con los estados de F-004 | `feat(P-3)`: capa de colores | Estados 1 (vacío), 2 (`pingüino` con foco y frase de 50 con foco), 3 (`¡Hola, 2026! 😀`), 6 (100 mezclados) y 7 (después de intentar `ç` con `casa`), a 390 × 844 y 320 × 568, más los estados 2 a 390 × 427 (teclado aproximado), todos en claro y en oscuro | `npm run test:e2e` completo (`field-helpers.ts` lo usan casi todas) | **Alto (2)** |
| **3** | P-4, P-5 | `field-helpers.ts` (`looks` con colores); `colored-text.spec.ts` (+ TC-072, TC-075, TC-076, TC-083, TC-070, TC-073, TC-077, TC-084); `captures.spec.ts` + estado 4 (composición simulada de P-4) y estado 5 (8 líneas arriba, en el medio y abajo) + estado 7 con `faade` | `feat(P-4)`: composición; `feat(P-5)`: desplazamiento y última línea | El mismo `captures.spec.ts` con los estados 1 a 7 | `npm run test:e2e` completo | **Alto (2)** |
| **4** | P-6, P-7, P-8 | `colored-text.spec.ts` (+ TC-078); `captures.spec.ts` + estado 8 (antes y después del cambio de modo, sin recargar); `published.spec.ts` (+ TC-074, TC-077, TC-078, TC-080 publicadas) | Solo si TC-078 falla: `fix(P-6)` en `src/styles.css` | Los estados 1 a 8 | `npm run test:e2e` completo. El Manager corre `test:published`: rojo contra la preview del lote 1 y verde contra la del commit a aceptar | **Bajo** (Normal si hay `fix(P-6)`) |

- **Tamaño (líneas de app, estimado):**
  - **Lote 1, ~55:** `classifyCharacters` ~12, `countCharacters` reescrita ~6, `isEmoji` ~4, `paintPieces` ~25 y tipos ~8.
  - **Lote 2, ~60:** `index.html` +3; CSS ~35, porque el selector compartido mueve líneas que ya existen (el diff cuenta las movidas); `showColoredText` ~15; `main.ts` ~4.
  - **Lote 3, ~35:** `findPending` ~18, rama de composición ~6, `scroll` ~5, `<br>` ~3.

  **No hubo que partir ningún paso.** La pieza parecida más grande hasta hoy fue el filtro de VS-001 (`src/inputFilter.ts`, ~100 líneas en 2 lotes), y aquí el código nuevo es más simple.
- **Revisión visual del designer (trabajo C):** después de los lotes 2, 3 y 4, con su carpeta de capturas.
- **Comprobación temprana en el iPhone:** al cerrar el lote 2 (§2.5). El lote 3 no arranca hasta tener las 3 fotos y, si hizo falta, el ajuste de P-3. **Cambio del usuario (2026-11-30):** el lote 3 arranca antes de las fotos; si muestran un problema, el ajuste de P-3 se hace como paso pequeño dentro del lote 3 o en un mini-lote, aunque haya que rehacer parte de lo construido.
- **CI:** existe desde VS-001. El Manager sube la rama al cerrar cada lote, y el siguiente no arranca con la CI en rojo. L-044: la prueba de alineación se mira en la CI (Linux, otra letra) antes de dar el verde por bueno.

---

## 5. Interfaces públicas (contrato del coder y del tester)

### 5.1 Pantalla — ruta `/` (única)
Lo de VS-001 y VS-002 (plan VS-002 §5.1) **sigue igual**:
- `app-title`, `text-field` (un `<textarea>` con `id="text-field"`, `rows="2"`, `autocomplete="off"`, `autocorrect="off"`, `autocapitalize="off"`, `spellcheck="false"`, sin `placeholder`, `maxlength`, `readonly` ni `disabled`);
- `count-grid`, `count-card-<grupo>`, `count-<grupo>`, imágenes, colores de las fichas y medidas;
- un solo control (`input, textarea, select, button` = 1) y cero `[contenteditable='true']`;
- ningún texto nuevo en pantalla.

**Texto visible de la página sin la capa** (lo comparan `expectNoNotice`, TC-001, TC-027 y TC-060): `Contapp Escribe una palabra o frase Vocales # Consonantes # Números # Otros #`.

**Nuevo en VS-003:**

| Elemento | Cómo se lee en una prueba | Valor exacto |
|---|---|---|
| Caja del campo | El padre de `text-field` | `<div class="field-box">`, `position: relative`. No agrega alto ni márgenes: su caja mide lo mismo que la de `text-field` (±0,5 px) |
| Capa de colores | `getByTestId("colored-text")`: el hermano siguiente de `text-field` | `<div class="colored-text" aria-hidden="true">`, `position: absolute`, `pointer-events: none`, `background-color` `rgba(0, 0, 0, 0)`, `color` = `--color-text`. Su caja (`getBoundingClientRect`) es igual a la de `text-field` (±0,5 px) |
| Texto de la capa | `textContent` de `colored-text` | Exactamente `field.value`, siempre (también durante la composición, después de deshacer y al volver atrás) |
| Hijos de la capa | `childNodes` de `colored-text` | Solo `<span>` (uno por carácter que se cuenta), nodos de texto (espacios, tabulaciones, saltos de línea y la parte a medio componer) y, si el texto termina en `"\n"`, un `<br>` final. Cada `<span>` tiene **exactamente una** clase: `char--vowel`, `char--consonant`, `char--digit`, `char--other` o `char--emoji`, y su texto es **un** carácter (grafema) |
| Desplazamiento de la capa | `scrollTop` de `colored-text` | Igual al `scrollTop` de `text-field` después de cada desplazamiento o cambio (con `expect.poll`; la copia va en el evento `scroll`) |
| Geometría compartida | `getComputedStyle` de `text-field` y de `colored-text` | Iguales entre las dos: `font-family`, `font-size` (`24px`), `font-weight` (`600`), `line-height`, `letter-spacing`, `word-spacing`, `tab-size`, `font-kerning` (`none`), `white-space` (`pre-wrap`), `overflow-wrap` (`break-word`), `box-sizing`, `border-*-width` (`2px`), `overflow-y` (`auto`) y `padding-*`. La única diferencia permitida en `padding-*` es el ajuste solo para el iPhone de P-3, que en WebKit de computador no aplica |
| Texto del campo, invisible | `-webkit-text-fill-color` de `text-field` | `rgba(0, 0, 0, 0)`. El `color` del campo sigue siendo `--color-text` |
| Cursor | `caret-color` de `text-field` | claro `rgb(17, 34, 17)` · oscuro `rgb(245, 245, 238)` |
| Fondo del campo | `background-color` de `text-field` | Sin cambio: claro `rgb(255, 255, 255)` · oscuro `rgb(28, 46, 32)` |
| Selección | Hoja de estilos | Sin regla `::selection` propia |
| Emoji | `color` de un `span.char--emoji` | **No** es el de `--color-other`: hereda `--color-text` (el emoji se dibuja con sus colores) |

**Colores de las letras pintadas** (`color` del `span`; los mismos de las fichas, plan VS-002 §5.1):

| Clase | Token | Claro | Oscuro |
|---|---|---|---|
| `char--vowel` | `--color-vowel` | `rgb(198, 40, 40)` | `rgb(255, 123, 114)` |
| `char--consonant` | `--color-consonant` | `rgb(21, 101, 192)` | `rgb(130, 177, 255)` |
| `char--digit` | `--color-digit` | `rgb(168, 75, 0)` | `rgb(255, 183, 77)` |
| `char--other` | `--color-other` | `rgb(123, 31, 162)` | `rgb(206, 147, 216)` |
| `char--emoji` y nodos de texto | `--color-text` (heredado) | `rgb(17, 34, 17)` | `rgb(245, 245, 238)` |

**Comportamientos con tiempo:**
- Los colores y los conteos se actualizan **en el mismo evento `input`** (o `compositionend`) que cambia el texto: después de cada acción, una sola lectura los encuentra al día, sin esperas.
- Sin transiciones ni animaciones de color.
- El desplazamiento de la capa se copia en el evento `scroll` del campo, que el navegador dispara después del desplazamiento. Por eso las pruebas lo leen con `expect.poll`.
- **Durante la composición** (`input` con `isComposing: true`): la parte que se compone va como nodo de texto, sin `span`. Los conteos son los del texto aceptado antes de componer. Al terminar, la letra se pinta y su ficha cambia en el mismo evento.

### 5.2 Funciones (las prueba el tester en `tests/unit/`)

**`src/counting.ts`**
- `export type ClassifiedCharacter = { text: string; group: CharacterGroup | null }`
- `export function classifyCharacters(text: string): ClassifiedCharacter[]`
  - Una entrada por carácter tal como lo ve una persona (grafema, `Intl.Segmenter("es-CO", { granularity: "grapheme" })`), del texto **tal como llega**, sin normalizarlo. Unidas, las `text` dan exactamente `text`.
  - `group: null` si el carácter es solo espacio (`\p{White_Space}`, C-008). Si no, el grupo de las reglas C-001 a C-007, C-014 y C-015, juzgado sobre el carácter en NFC y en minúscula, la **misma** función `classify` de hoy.
  - No lanza errores. `""` → `[]`.
- `export function countCharacters(text: string): CharacterCounts`: firma y resultados **sin cambios**. Por dentro, suma `classifyCharacters(text.normalize("NFC"))`.

**`src/coloredText.ts`** (nuevo)
- `export type PaintClass = "char--vowel" | "char--consonant" | "char--digit" | "char--other" | "char--emoji"`
- `export type PaintedPiece = { text: string; paint: PaintClass | null }`
- `export type TextRange = { start: number; end: number }`: posiciones en unidades de `string` de JavaScript (las de `selectionStart`), con `start < end`.
- `export function isEmoji(character: string): boolean`
  - `true` si el carácter contiene U+FE0F (selector de emoji), U+20E3 (tecla) o un carácter con la propiedad Unicode `Emoji_Presentation` o `Regional_Indicator`.
  - Ejemplos:
    - `true`: 😀, 👨‍👩‍👧, 🇨🇴, 1️⃣, ©️;
    - `false`: ©, ®, ™, #, 0–9, letras y signos.

    ❤ y ☺ sin selector quedan sin prueba (borde que espera).
- `export function paintPieces(fieldText: string, pending?: TextRange): PaintedPiece[]`
  - Unidas, las `text` dan exactamente `fieldText`.
  - Fuera de `pending`: una pieza por entrada de `classifyCharacters`:
    - `group: null` → `paint: null`;
    - `vowel`, `consonant` y `digit` → `char--<grupo>`;
    - `other` → `char--emoji` si `isEmoji`, si no `char--other`.
  - `pending` (si viene) → **una** pieza con `paint: null` y el texto `fieldText.slice(start, end)`. Lo de antes y lo de después se clasifican por separado.
  - No lanza errores.
- `export function findPending(acceptedText: string, fieldText: string): TextRange | undefined`
  - `undefined` si los dos textos son iguales.
  - `undefined` también si `fieldText` solo perdió caracteres frente a `acceptedText` (p. ej. `("casa", "cas")`): no queda rango que esperar, así que se pinta y se cuenta el texto del campo como siempre. Aprobado por el usuario el 2026-11-30 (pregunta 2 del tester, lote 3); se confirma con el teclado real en P-8.
  - Si no, la parte de `fieldText` que no está en `acceptedText`: lo que sobra después de quitar el comienzo común y el final común, sin que se crucen. Se agranda a bordes de carácter completo de `fieldText`.
  - Ejemplos:
    - `("ping", "pingu")` → `{ start: 4, end: 5 }`;
    - `("pingino", "pinguino")` → `{ start: 4, end: 5 }`;
    - `("a", "a\u{0301}")` → `{ start: 0, end: 2 }` (no parte la "á" en dos).
- `export function showColoredText(target: HTMLElement, pieces: PaintedPiece[]): void`
  - Reemplaza todos los hijos de `target`: un `<span class="<paint>">` con `textContent` por cada pieza con `paint`, y un nodo de texto por cada pieza sin `paint`.
  - Si el texto termina en `"\n"`, agrega un `<br>` final.
  - Nunca usa `innerHTML`.

Sin cambios: `applyInput`, `textLength` y `MAX_TEXT_LENGTH` (`src/inputFilter.ts`), como en el plan VS-001 §5.2.

### 5.3 Herramientas de prueba (lo que el tester puede leer y escribir)
- Proyectos de Playwright **sin cambios**: `iphone`, `captures` y `published`, todos con `devices["iPhone 13"]` (WebKit, 390 de ancho).
- **Ayudas nuevas** (las escribe el tester en `tests/e2e/field-helpers.ts` o en `tests/e2e/color-helpers.ts`, y exporta solo lo que otro archivo importa, L-058):
  - `readPainted(page): Promise<string>`:
    - recorre los hijos de `colored-text` y devuelve la notación de §3 (`V C N O E _`), una letra por carácter (grafema);
    - el `<br>` final no suma;
    - un nodo de texto suma un `_` por cada carácter que tiene.
  - `expectColorsAligned(app): Promise<void>`: comprueba que **cada color cae sobre su letra**. Toma dos capturas de la caja de `text-field`, con el cursor oculto (estilo inyectado `caret-color: transparent`) y el campo sin foco:
    - (A) solo las letras del campo: estilo inyectado `-webkit-text-fill-color: rgb(0, 0, 0) !important` en `text-field` y `visibility: hidden` en `colored-text`;
    - (B) solo las de la capa: `color: rgb(0, 0, 0) !important` en `colored-text` y en sus `span`, y el campo como está.

    Compara los píxeles que **no son fondo**: el recuadro de tinta es igual (±1 px) y no difiere más del **3 %** de esos píxeles. El tester calibra la tolerancia en su rojo (L-045): con un corrimiento inyectado de 2 px en la capa **debe fallar**, y sin él debe pasar. Retira los estilos inyectados al terminar.
  - `expectFieldTextHidden(app): Promise<void>`: con `colored-text` en `visibility: hidden` y el cursor oculto, la captura de la caja de `text-field` es igual, píxel a píxel (o con la misma tolerancia), a la del campo vacío. El campo no dibuja letras propias.
  - `expectNoNotice` (cambiado en P-3): lee el texto visible de la página **sin** `colored-text`, por ejemplo con la capa ocultada un momento dentro de la misma evaluación. Todo lo demás de la función queda igual.
  - `looks` / `expectRejected` (cambiados en P-4): suman `readPainted` y el `color` calculado de cada `span` de `colored-text`.
- **Composición simulada (TC-083):** `CompositionEvent` y `InputEvent` con `isComposing: true`, disparados con `page.evaluate` sobre `text-field` (§3, P-4). Es un complemento: la real está en TC-082.
- Evidencia de la prueba publicada: `_project/slices/VS-003/evidence/published/` (constante `EVIDENCE`, desde P-1).
- Capturas por lote: `npx playwright test --project=captures --output=_project/slices/VS-003/evidence/capturas/lote-N`.

---

## 6. Trazabilidad

| Caso | Paso(s) | Tipo | Quién lo escribe |
|---|---|---|---|
| DT-010 | P-1 | Unitaria (criterio escrito y mutación) | tester (+ verificación del Manager con Stryker) |
| TC-065 | P-2 (unitaria), P-3 (E2E con TC-074), P-7 | Unitaria + E2E | tester |
| TC-066 | P-2 (unitaria), P-5 (TC-073, E2E) | Unitaria + E2E | tester |
| TC-067 | P-2, P-3 | Unitaria + E2E | tester |
| TC-068 | P-2, P-3 | Unitaria + E2E | tester |
| TC-069 | P-2, P-3 | Unitaria + E2E | tester |
| TC-070 | P-2 (unitaria), P-5 (E2E) | Unitaria + E2E | tester |
| TC-071 | P-2, P-3 | Unitaria + E2E | tester |
| TC-072 | P-4 | E2E | tester |
| TC-073 | P-5 | E2E | tester |
| TC-074 | P-3, P-7 | E2E | tester |
| TC-075 | P-4 | E2E | tester |
| TC-076 | P-4 | E2E | tester |
| TC-077 | P-5, P-7 | E2E | tester |
| TC-078 | P-6, P-7 | E2E | tester |
| TC-079 | P-3 | E2E | tester |
| TC-080 | P-3, P-7 | E2E (+ peticiones y árbol accesible) | tester |
| TC-081 | P-3 (y regresión en cada lote) | E2E (pruebas existentes, sin cambios) | ya existen |
| TC-082 | P-8 (+ comprobación temprana del lote 2) | Manual en el iPhone | usuario (anota el Manager) |
| TC-083 | P-4 (simulada), P-8 (real) | E2E + manual | tester + usuario |
| TC-084 | P-5, P-8 | E2E + manual | tester + usuario |

Los 20 casos (TC-065 a TC-084) y DT-010 quedan cubiertos. Las restricciones duras quedan como en F-004 §7:
- C-001 a C-008, C-014 y C-015 por P-2 y P-3;
- C-011 y C-016 por P-4;
- C-012 por P-5;
- C-009, C-010 y C-013 por TC-080 (el reviewer revisa además que el código esté en inglés).

---

## 7. Pruebas existentes: qué cambia de verdad y qué sigue en verde
Lista final, tomada de `VS-003.md` §7 y comprobada leyendo el código con la técnica elegida.

| Archivo y líneas | ¿Cambia? | Por qué | Lote |
|---|---|---|---|
| `tests/e2e/field-helpers.ts:119-128` (`expectNoNotice`) | **Sí** | La capa pone el texto escrito en la página: `body.innerText` lo vería. Pasa a leer la página sin la capa. El conteo de controles (1) y el de avisos (0) no cambian | 2 |
| `tests/e2e/field-helpers.ts:140-178` (`looks`, `expectRejected`) | **Sí** | Suman los colores de las letras (CA-26). El `color` del campo sigue en `--color-text`, así que la lectura de hoy no cambia | 3 |
| `tests/e2e/didactic-screen.spec.ts:212-231` (TC-060) | **Sí** | Lee `body.innerText` con `casa`. Pasa a usar la función compartida. Cero `[contenteditable='true']` **sigue igual** | 2 |
| `tests/e2e/typing.spec.ts:186-209` (TC-027) | **Sí** | Lee `body.innerText` con `cas`. Usa la función compartida | 2 |
| `tests/e2e/published.spec.ts:42` | **Sí** | Carpeta de evidencia de VS-003 | 1 |
| `tests/e2e/published.spec.ts:93-116` (TC-001 publicada) | **No** | Lee el texto con el campo **vacío**: la capa no tiene texto | — |
| `tests/e2e/captures.spec.ts` | **Sí, se reescribe** | Pasa a los estados de F-004 | 2, 3 y 4 |
| `tests/e2e/screen.spec.ts:39-80` (TC-001) | **No** | Campo vacío: la capa está vacía. Un solo control | — |
| `tests/e2e/screen.spec.ts:129-152` (TC-031) | **No** | El `<textarea>` y sus atributos no cambian | — |
| `tests/e2e/group-look.spec.ts:172-195` (TC-052, fondo del campo) | **No** | El campo conserva su fondo: la capa es transparente y va encima | — |
| `tests/e2e/group-look.spec.ts:199-215` (TC-052, contraste) | **No** | TC-079 es una prueba **nueva** en `colored-text.spec.ts`. No se toca TC-052 | — |
| `tests/e2e/round1.spec.ts:79-204` (TC-044) | **No**, debe seguir en verde | El deshacer sigue siendo el del navegador. TC-076 lo repite con colores en un archivo aparte | — |

**Deben seguir en verde sin cambios** (protegen CA-30 y el resto de F-001 a F-003):
- `tests/e2e/didactic-screen.spec.ts:297-391` (TC-061) y `:393-460` (aproximación del teclado, `KEYBOARD_LIMIT = 417`);
- `tests/e2e/screen.spec.ts:82-127` (TC-026) y `:180-228` (alto del campo y tope de 5 líneas);
- `group-look.spec.ts:87` y `:111-155`, y `screen.spec.ts:283-299` (colores de las fichas);
- `round1.spec.ts`, `foreign-letters.spec.ts`, `max-length.spec.ts`, `skeleton.spec.ts`;
- todas las unitarias (`tests/unit/*`, `src/counting.test.ts`, `src/inputFilter.test.ts`).

**Ninguna prueba toca el relleno ni el alto del campo:** la técnica no los cambia. La única excepción posible es el ajuste solo para el iPhone de P-3, que en WebKit de computador no aplica.

---

## 8. Riesgos y supuestos técnicos

| # | Riesgo o supuesto | Cómo se detecta / qué se hace |
|---|---|---|
| R-1 | **Colores corridos en el iPhone.** Safari del iPhone puede poner un relleno interno al texto del `<textarea>` que WebKit de computador no tiene. La capa quedaría unos píxeles a un lado | En WebKit de computador no se ve. Lo detectan las 3 fotos de la comprobación temprana del lote 2 (§2.5). Se corrige con el ajuste solo para el iPhone de P-3, medido en la foto. Si no basta, se detiene la slice y el Manager consulta al usuario antes del lote 3 |
| R-2 | **Las dos capas parten la línea en lugares distintos** (otra regla de corte, una barra de desplazamiento en el computador, letra agrandada por Safari) | Geometría compartida en un solo selector, `overflow-y: auto` en las dos, `-webkit-text-size-adjust: 100%`. Lo comprueba `expectColorsAligned` con 100 "m" y con 8 líneas, a 390 y a 320 px, en local y en la CI (L-044) |
| R-3 | **El texto se ve dos veces** porque WebKit dibuja igual un emoji del campo aunque el relleno sea transparente | `expectFieldTextHidden` lo detecta para las letras. Si solo el emoji se dibuja dos veces, queda en el mismo lugar que el de la capa y se ve como uno. El tester lo anota en su reporte y la foto del punto 1 de P-8 lo confirma |
| R-4 | **Desplazamiento con inercia** en el iPhone: la capa puede ir un cuadro detrás mientras el dedo arrastra | La copia del `scrollTop` va en el evento `scroll` (sin esperar). Lo confirma la foto del punto 6 de P-8. Si se nota, se anota como borde que espera (no cambia letras ni conteos) |
| R-5 | **La marca de la composición** (subrayado del sistema) podría no verse | Se conserva `color: var(--color-text)` en el campo y solo se vuelve transparente el relleno, así la marca, que usa el color del texto, sigue visible. La confirma el punto 1 de P-8. No es de la app (F-004 §5.4) |
| R-6 | **El selector de texto de WebKit en Linux (CI)** puede pintar blancas las letras seleccionadas del campo | No afecta, porque las letras del campo son transparentes y la capa va encima. La selección real la confirma el punto 4 de P-8 |
| R-7 | **TC-083 simulada** no es la composición real del teclado | Es un complemento: la real va en P-8, punto 1. La simulación prueba lo que hace la app con los eventos que manda Safari, según MDN (`isComposing`) |
| R-8 | **`isEmoji` es una aproximación** de "lo que el iPhone dibuja como emoji". La página no puede saber cómo dibuja el iPhone ❤ o ☺ sin selector | Las pruebas automáticas cubren solo los casos claros (decisión del usuario). Los dudosos siguen siendo borde que espera, con la foto como evidencia. Siempre suman 1 en Otros; solo cambia el color |
| R-9 | **Deshacer después de que la app reescribe el campo** (DT-003) | La capa no escribe en el campo. Criterio en P-3 y P-4: `git diff -- src/main.ts` sin asignaciones nuevas a `textField.value` ni a la selección. TC-044 y TC-076 en verde |
| R-10 | **La capa queda vieja** si algún camino cambia el campo sin pasar por `refreshScreen` | Hoy todo cambio pasa por `refreshScreen` (`input`, `compositionend`, `pageshow`, deshacer congelado). TC-076, TC-077 y la invariante "`textContent` de la capa = `field.value`" de §5.1 lo vigilan en cada prueba que la lea |
| R-11 | **Inyección de marcado** con texto que trae `<`, `>` o `&` | `showColoredText` usa `textContent`, nunca `innerHTML` (§5.2). El reviewer y security lo revisan. Una prueba de TC-080 puede pegar `<b>` y comprobar que la capa no tiene elementos `b` |
| R-12 | **La barra de Vercel** en la preview rompe "nada se guarda" | L-048 / L-054: se apaga y no se relaja la prueba |
