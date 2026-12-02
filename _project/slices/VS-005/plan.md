# Plan de trabajo — VS-005 "Borrar y empezar de nuevo"
**Aprobación del plan:** Aprobado — usuario, 2026-12-02 (3 lotes como están; acepta que deshacer quede apagado después del primer `Borrar`, consecuencia de P-1 y DT-003)

**Fecha:** 2026-12-02 · **Autor:** planner · **Feature:** F-007 (aprobada, alcance + diseño, 2026-12-02) · **Esbozo:** `_project/slices/VS-005.md` §8 (aprobado por el usuario, 2026-12-02) · **Diseño:** `_project/design/F-007/mockup-a.html` (la B está descartada; de la sección 0 solo se construye `Borrar` con el borrador), `_project/design-system.md` §4, §5, §7, §8, §9 · **Stack:** D-011, sin cambios · **Navegador mínimo:** iOS / Safari 16.4 (D-026)

---

## 1. Resumen
Un botón verde **`Borrar`** con un borrador dibujado, arriba a la derecha, en la misma fila que "Contapp". Al tocarlo, el campo queda vacío, los 4 grupos en 0, sin letras pintadas y **sin** el aviso para el niño; el cursor queda en el campo y el teclado abierto. Después, la app se comporta como recién abierta.

- **9 pasos** (P-1 a P-9): son los del esbozo aprobado, con el mismo número, nombre y orden. No se agregó, partió ni juntó ninguno.
- **3 lotes.** Cada uno cabe en una sesión y termina en verde.

| Lote | Pasos | Qué ve el usuario al terminar | Líneas de app (`src/` + `index.html`, estimado) | Nivel de riesgo esperado (archivos que lo deciden) |
|---|---|---|---|---|
| 1 | P-1 | En la preview, en claro y en oscuro: el botón `Borrar` con su borrador, en la fila del título, verde (amarillo en oscuro), que se oscurece mientras el dedo está encima. **Todavía no borra**: es un estado de la rama, nunca llega a producción | ~60 | **Normal**: `index.html` y `src/styles.css` (pantalla sin lógica ni datos) |
| 2 | P-2, P-3, P-4 | Tocar `Borrar` deja todo vacío y en 0, el cursor sigue en el campo y se escribe "sol" sin tocar nada más. Con el aviso a la vista, el aviso se queda su tiempo | ~20 | **Alto (2)**: `src/main.ts` (`clearAll` vacía también el último texto aceptado, con el que el filtro decide qué entra y cuándo sale el aviso) |
| 3 | P-5, P-6, P-7, P-8, P-9 | Borrar con una letra a medio componer; deshacer no trae nada de vuelta; el botón nunca se corta a 320 px; prueba publicada y la lista en su iPhone | ~5 | **Alto (2)**: `src/main.ts` (P-6 marca el historial del navegador como viejo). P-7 es solo CSS; P-8 y P-9 son solo pruebas y evidencia |

Total de la slice: ~85 líneas de app. Ningún lote pasa de ~200. Como en VS-004, lo pesado son las **pruebas**: en el lote 1 cambian las que dicen "el campo es el único control" y "este es todo el texto de la pantalla" (§7).

**Revisión de cierre (etapas 9b y 10):** el diff de la slice toca `src/main.ts` en la lógica del campo, así que es **Alta**. No hay dependencias nuevas (no hay tipo 6).

**Para explicárselo al usuario:**
- **Lote 1:** se dibuja el botón en su lugar, con su color, su borrador y la palabra `Borrar`. Todavía no hace nada al tocarlo. Las pruebas viejas que decían "el campo es lo único que se puede tocar" pasan a decir "el campo y el botón".
- **Lote 2:** el botón ya borra todo. Truco técnico: cuando el dedo baja sobre el botón, la app le dice al navegador "no le quites el cursor al campo" y, al soltar, vuelve a poner el cursor en el campo. Así el teclado no se cierra. Eso solo lo confirma su iPhone (comprobación temprana, §2.5).
- **Lote 3:** casos raros (letra a medio componer, deshacer, celular angosto), la prueba en la versión publicada y su lista con fotos.

---

## 2. Preparación

### 2.1 Rama y carpeta
- Rama `feature/VS-005-borrar-todo`, creada desde `main` al aprobarse este plan, en la carpeta `../CONTAPP-VS-005` (playbook §8).
- Preparar con `npm ci` y `npx playwright install webkit`.

### 2.2 Dependencias nuevas
**Ninguna.** El botón es HTML, CSS y TypeScript propios; el ícono va escrito en la página (SVG en línea, sin pedir nada a internet). Las herramientas de prueba que se usan ya están: Playwright 1.64.1 (`locator.tap`, `page.mouse.down`, `page.clock`).

**Variables de entorno:** ninguna nueva. `E2E_BASE_URL` (ya existe) para P-8.

### 2.3 Técnica (lo central de esta slice)

**1) El botón en la fila del título (P-1).** En `index.html`, `<h1>` pasa a vivir dentro de una fila nueva (`TitleRow`), y a su derecha va el botón (`ClearButton`):
```html
<div class="title-row" data-testid="title-row">
  <h1 class="app-title" data-testid="app-title">Contapp</h1>
  <button type="button" class="clear-button" data-testid="clear-button">
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 20 3.3 16.3a1.6 1.6 0 0 1 0-2.3L13.5 3.8a1.6 1.6 0 0 1 2.3 0l4.4 4.4a1.6 1.6 0 0 1 0 2.3L10.7 20Z"/><path d="m8.5 8.8 6.7 6.7"/><path d="M10.7 20H21"/></svg>
    <span>Borrar</span>
  </button>
</div>
```
- El dibujo es **exactamente** `ICONS.eraser` de `mockup-a.html:277`. El `<svg>` no lleva `<title>` ni nombre: el lector de pantalla no lo lee (CA-61).
- El nombre accesible del botón sale de su texto visible (`Borrar`); no lleva `aria-label`.
- La etiqueta y el campo no cambian. La fila del título queda **antes** de la etiqueta: el orden de lectura y de foco es título → botón → etiqueta → campo → fichas (F-007 §5.2).

**2) Los estilos (P-1 y P-7).** En `src/styles.css`, con los valores de F-007 §5.6 y `design-system.md` §4 y §5:
- `:root`: `--size-touch-button: 56px; --size-button-icon: 24px; --focus-ring-width: 3px; --focus-ring-offset: 2px;`.
- `/* TitleRow */` (antes de `/* AppTitle */`): `.title-row { display: flex; align-items: center; column-gap: var(--space-3); min-height: var(--size-touch-button); }`.
- `.app-title`: `margin` pasa de `0 0 var(--space-2)` a `0` (la etiqueta va pegada a la fila).
- `/* ClearButton */` (después de `/* AppTitle */`): `.clear-button` con `display: inline-flex; align-items: center; justify-content: center; gap: var(--space-2); min-width: var(--size-touch-button); min-height: var(--size-touch-button); margin: 0 0 0 auto; padding: 0 var(--space-3); border: 0; border-radius: var(--radius-input); background: var(--color-primary); color: var(--color-on-primary); font-family: inherit; font-size: var(--font-size-group); font-weight: var(--font-weight-group); line-height: 1.3; -webkit-tap-highlight-color: transparent;` · `.clear-button:active { background: var(--color-text); color: var(--color-bg); }` · `.clear-button:focus-visible { outline: var(--focus-ring-width) solid var(--color-focus); outline-offset: var(--focus-ring-offset); }` · `.clear-button svg { flex: none; width: var(--size-button-icon); height: var(--size-button-icon); }`. Sin `:hover`, sin `transition`, sin `box-shadow`.
- `.field:focus-visible`: `outline: 3px …` y `outline-offset: 2px` pasan a usar `--focus-ring-width` y `--focus-ring-offset` **sin cambiar cómo se ve** (D-014: segundo uso → token).
- **P-7** suma lo que hace que el botón nunca se corte: `.title-row { flex-wrap: wrap; }` y, en `.clear-button`, `flex: none; white-space: nowrap;`. Si el título y el botón no caben en una fila, el botón baja a la línea siguiente, a la derecha (por `margin-left: auto`), sin encogerse ni partir su texto (F-007 §5.9).
- Con `--font-size-group` de 18 px a menos de 360 px (regla que ya existe), el texto del botón baja a 18 px solo: no hace falta otra regla.

**3) Borrar todo (P-2).** En `src/main.ts`, una función `clearAll()` (nombre del glosario propuesto por el architect) que el botón llama en `click`:
```ts
const clearButton = document.querySelector<HTMLButtonElement>(".clear-button")!;

function clearAll() {
  textField.value = "";
  textField.scrollTop = 0;
  acceptedText = "";
  selected = { start: 0, end: 0 };
  refreshScreen();
}
clearButton.addEventListener("click", clearAll);
```
- `acceptedText = ""` es lo que deja la app "como recién abierta": el filtro compara lo que llega contra el último texto aceptado (riesgo de `VS-005.md` §5). Sin esa línea, "sol" se compararía contra "casa".
- `selected` vuelve a `{0, 0}`: una selección de antes del borrado ya no existe (L-031).
- `refreshScreen()` (ya existe) devuelve el campo a 2 líneas, pone los conteos en 0, vacía la capa de colores y copia el desplazamiento.
- **No** toca el aviso: ni `showNotice` ni `hideNotice` (P-4, CA-57). El aviso, si está, sigue con su propio temporizador.
- No pide nada a internet ni guarda nada (C-010).

**4) El cursor y el teclado (P-3, la pregunta P-5 del usuario).** Verificado en Context7 (`/mdn/content`, `HTMLElement.focus()` y "How to build custom form controls", 2026-12-02):
- MDN: "If you call `focus()` from a `mousedown` event handler, you must call `event.preventDefault()` to keep the focus from leaving the element". Su ejemplo de control propio hace exactamente lo que necesitamos: en `mousedown` de la opción, `event.preventDefault()` (el campo no pierde el foco), y en `click`, la acción y `select.focus()`.
- Aplicado aquí:
  - `clearButton.addEventListener("mousedown", (event) => event.preventDefault());` → tocar el botón no le quita el foco al campo (sin parpadeo del teclado);
  - `textField.focus()` como **última** línea de `clearAll()` → el cursor vuelve al campo vacío **también** si el campo no estaba activo (P-5 (b)). Va dentro del `click`, que es una acción del usuario: en el iPhone, `focus()` solo abre el teclado si se llama dentro de un toque del usuario (**no verificado** en Context7; lo confirman la comprobación temprana del lote 2 y P-9).
- El campo vacío tiene el cursor en 0 sin hacer nada más (un texto vacío solo tiene la posición 0).
- **Prioridad (F-007 §5.7):** si esta técnica impide ver el estado presionado, manda P-5 (§3, P-3, "Terminado cuando").

**5) Deshacer después de borrar (P-6, la pregunta P-1 del usuario).** `clearAll()` suma `isHistoryStale = true;` (antes de `refreshScreen()`). Es la misma marca que ya pone `filterChange` cada vez que la app reescribe el campo (DT-003): con ella, deshacer y rehacer del navegador solo vuelven a poner el texto aceptado, que es `""`. Así lo borrado no vuelve (P-1), la "ç" de un aviso tampoco (C-011) y conteos y colores cuadran (C-017). **Consecuencia:** después del primer borrado, deshacer queda apagado hasta recargar, como ya pasa hoy después del primer aviso o filtrado (DT-003, fuera de la slice). Se pide confirmación al usuario en el reporte.

**6) Letra a medio componer (P-5).** No pide código propio: `clearAll()` vacía el campo **y** el texto aceptado, y cuando después llega `compositionend` o un `input`, `filterChange` lee el campo (`""`), no lo que trae el evento. Por eso la letra no vuelve y no hay aviso. TC-108 lo prueba con la composición simulada de VS-003 (`compose` de `color-helpers.ts`).

**Verificado en Context7 (2026-12-02):**
- `mousedown` + `preventDefault()` para no perder el foco, y `focus()` en `click`: `/mdn/content` (`htmlelement/focus`, `how_to_build_custom_form_controls`).
- `:active` "representa un elemento (como un botón) que el usuario está activando": `/mdn/content` (`_colon_active`). **No verificado:** si Safari del iPhone muestra `:active` en un toque sin un `touchstart` registrado. Lo confirma la foto (P-9, punto 4; F-007 §5.11, punto 3).
- `locator.tap()` (toque con `touchstart`/`touchend`; necesita `hasTouch`, que ya trae `devices["iPhone 13"]`), `locator.click()` y `page.mouse.down()`: `/microsoft/playwright/v1.64.1` (`class-locator.md`, `class-touchscreen.md`).
- `page.clock` (`install`, `pauseAt`, `runFor`): `/microsoft/playwright/v1.64.1` (ya verificado en VS-004, D-035).

### 2.4 Mutación (L-081)
- **Ningún archivo nuevo en `src/`.** `clearAll` vive en `src/main.ts`, que **no** está en la mutación (D-020: solo `src/counting.ts` y `src/inputFilter.ts`) y se prueba con E2E, como el resto de `main.ts`. No hay que cambiar `stryker.config.json`.
- `src/inputFilter.ts` y `src/counting.ts` no cambian: la mutación del cierre debe dar los mismos números que VS-004 (counting 97,06 %, inputFilter 93,55 %).

### 2.5 Lo que debe hacer el usuario a mano
| Cuándo | Qué | Tiempo aprox. |
|---|---|---|
| Antes de empezar | Aprobar el plan y responder las preguntas del reporte del planner | 5 min |
| **Al cerrar el lote 2** (comprobación temprana, L-017) | En la preview del lote 2, en su iPhone con Safari: (1) tocar el campo, escribir `casa` y tocar `Borrar`: ¿se borra todo, quedan los 4 en 0 y el teclado **sigue abierto**? Sin tocar el campo, escribir `sol`: ¿entra? (2) Escribir `casa`, tocar "Listo" del teclado para cerrarlo y tocar `Borrar`: ¿se **abre** el teclado con el cursor en el campo? (3) Mientras el dedo está encima del botón, ¿se oscurece? Una foto por punto | 5 min |
| Lote 3, P-9 | La lista completa de TC-114 (§3, P-9), en claro y en oscuro, con fotos | 20 min |
| Al final | Aceptar la preview (commit exacto) y el mensaje de fusión (playbook §5) | — |

La comprobación temprana no detiene el lote 3. Si el punto 1 o 2 falla, es bloqueante: se corrige en un mini-lote que empieza por un diagnóstico con tope de tiempo (L-082), con la foto como evidencia del rojo.

---

## 3. Pasos

### Convenciones para todos los pasos
- **Iguales a las de VS-004** (plan VS-004 §3): "escribir" = `pressSequentially`; "pegar" = `page.keyboard.insertText`; caracteres especiales con su código `\u{…}` (L-009, L-018, L-087); las pruebas de **control** (pasan en el rojo a propósito) se marcan así en el reporte del tester, y el tester demuestra que muerden (L-045), con una implementación de referencia inyectada cuando haga falta (L-086).
- **"Tocar el botón"** = la ayuda nueva `tapClearButton(app)` (§5.3), que usa `locator.tap()` (toque de verdad, `hasTouch`). Una sola función: si en el rojo el tester ve que `tap()` no llega como `click` en WebKit de Playwright (lo comprueba con su implementación de referencia, L-086), la cambia **solo ahí** por `click()` y lo dice en su reporte.
- **"Escribir sin tocar el campo"** = `page.keyboard.type(…)` (escribe donde está el foco). **No** se usa `pressSequentially` ni `paste` de las ayudas después de tocar el botón cuando la prueba quiere comprobar el foco: `pressSequentially` enfoca el campo por su cuenta y escondería un foco perdido.
- **Archivos nuevos del tester:** `tests/e2e/clear-button.spec.ts` (E2E de F-007; el nombre usa el término del glosario `clearButton`). Corre en el proyecto `iphone` sin cambiar `playwright.config.ts`: no coincide con `published` ni con `captures`.
- **Archivos nuevos del coder:** ninguno.
- **Capturas por lote:** el tester agrega a `tests/e2e/captures.spec.ts` los estados de F-007 §5.8 vigentes en el lote (§4), con nombres `f007-estado-<n>-<slug>-<ancho>x<alto>-<modo>.png`. El coder los corre en su cierre con `npx playwright test --project=captures --output=_project/slices/VS-005/evidence/capturas/lote-N`.
- **Lotes en rojo de una vez (L-090):** el tester deja en rojo todo el lote en su trabajo A. Por eso, en cada paso, **"Terminado cuando"** pide que pasen a verde **las pruebas de ese paso**; la E2E completa en verde va **solo** en el cierre del lote (§4).
- **Lecciones de pruebas que aplican a todos los pasos de pantalla:**
  - **L-042:** el texto visible de toda la pantalla, el texto del botón y "estos son los controles" viven en **una** función compartida (§5.3); ningún archivo los copia.
  - **L-051:** los estilos fijos del botón se leen juntos, en una sola evaluación.
  - **L-035 / L-019:** el rojo se comprueba leyendo la aserción que falla; con muchos rojos, correr por grupos con `--grep`.
  - **L-076:** un rojo local por tiempo agotado en la corrida completa se confirma con `--workers=1` o en la CI antes de investigar.
  - **L-010 / L-044 / L-071:** el ancho del botón y del título depende de la letra de cada máquina: ninguna prueba fija el ancho del botón; se prueba "al menos 56", "completo" y "sin desplazamiento".
- **El coder no escribe E2E** que repitan las del tester.

---

### P-1 — El botón en la pantalla (esbozo 1)
- **Feature:** F-007 · **Casos:** TC-100. También los estados 1, 2, 3, 5, 7 y 8 de F-007 §5.8 (diseño).
- **Capa:** pantalla (el botón, todavía sin acción).
- **Qué es, en sencillo:** aparece el botón `Borrar`, verde, con su borrador, a la derecha de "Contapp". El lector de pantalla dice "Borrar, botón". Tocarlo todavía no hace nada.
- **Archivos:**
  - `index.html`: la fila `title-row` con el `<h1>` de hoy y el botón (§2.3, punto 1).
  - `src/styles.css`: tokens, `/* TitleRow */`, margen de `.app-title`, `/* ClearButton */` y el anillo de `.field:focus-visible` con tokens (§2.3, punto 2, **sin** las reglas de P-7).
  - `src/main.ts`: **sin cambios**.
- **Prueba que va primero:** la de aceptación del tester.
  - **Ayudas compartidas** (en `tests/e2e/field-helpers.ts`, trabajo A del tester, L-042):
    - nueva `export const CLEAR_BUTTON_TEXT = "Borrar"`;
    - nueva `export function screenText(counts: string, notice = ""): string` (§5.3): el texto visible de la pantalla;
    - `expectScreenNotice` (`:157-179`) usa `screenText("#/#/#/#", text)` en vez de su lista escrita a mano, y los controles pasan de "1" a **exactamente** `[clear-button, text-field]` (en ese orden, el de la página). Las 263 llamadas a `expectNoNotice`, `expectNoticeShown`, `expectState`, `expectRejected` y `expectCleared` siguen sin tocarse.
  - **Pruebas viejas que se reescriben en este paso** (§7): `screen.spec.ts:67-76` (TC-001), `didactic-screen.spec.ts:214-231` (TC-060), `didactic-screen.spec.ts:298-325` (TC-061, espacios de arriba abajo; **no** estaba en `VS-005.md` §7), `notice.spec.ts:766` (TC-093 c).
  - **`clear-button.spec.ts`:**
    - **TC-100** (en claro y en oscuro, `emulateMedia` antes de abrir; con "casa" escrita):
      - `getByRole("button", { name: CLEAR_BUTTON_TEXT, exact: true })` existe una vez y es `clear-button`; su `textContent` sin espacios de los lados es `Borrar`; `type` = `button`;
      - caja ≥ 56 × 56 (`boundingBox`), con alto de 56 (±0,5);
      - estilos de §5.1 leídos juntos (L-051): fondo, letra, `font-size`, `font-weight`, `line-height`, `border-radius`, `padding`, `border-top-width`, `box-shadow`, `-webkit-tap-highlight-color`;
      - ícono: un `svg` hijo con `aria-hidden="true"`, sin `<title>`, de 24 × 24 px, `stroke` calculado = `color` del botón, a la izquierda del texto con 8 px de separación (±0,5);
      - lugar: dentro de `title-row`; su borde derecho = el de `title-row` (±0,5); centrado en alto con el título (centros a ±0,5);
      - controles y texto visible: `expectState(app, "casa", "2/2/0/0")` (que ya llama `expectNoNotice`: un único `status`, el aviso, vacío; dos controles; texto visible con `Borrar`);
      - árbol accesible de `title-row` (`toMatchAriaSnapshot`): `- heading "Contapp" [level=1]` y `- button "Borrar"`, y nada más.
    - **Diseño 5.6, presionado (estado 5):** con "casa", `page.mouse.move` al centro del botón y `page.mouse.down()` → fondo `--color-text` y letra `--color-bg` (§5.1, leídos juntos); `page.mouse.up()` sobre el mismo punto → vuelve a su color. En claro y en oscuro.
    - **Diseño 5.6, con foco (estado 7):** página recién abierta (sin `openApp`, que enfoca el campo), `page.keyboard.press("Tab")` → `document.activeElement` es `clear-button` y su `outline` es `3px solid <--color-focus>` con `outline-offset` `2px`.
  - **Rojo de verdad:** TC-100, presionado y foco fallan porque no existe `clear-button`. Además, **todas** las E2E que pasan por `expectScreenNotice` fallan con "falta el texto `Borrar`" y "2 controles": es el rojo buscado. TC-061 (espacios) falla porque no existe `title-row`.
- **Lecciones:** L-042, L-051, L-044 / L-071 (ancho que depende de la letra), L-045, L-049 (un estilo calculado no prueba que se pinte: por eso las capturas), L-069 (el cursor no sale en las capturas).
- **Reglas de carpeta o configuración:**
  - el `data-testid` del botón es `clear-button` y el de la fila `title-row`: **no** empiezan por `count-` (si no, los tomaría `looks` de `field-helpers.ts:394-415`, `[data-testid^="count-"]`);
  - el botón **no** es región de anuncio: `NOTICES` (`field-helpers.ts:16-17`) no lo toma;
  - `notice.spec.ts:761-765` (Tab desde el campo) sigue pasando: después del campo no hay otro control.
- **Terminado cuando:**
  - `clear-button.spec.ts` (TC-100, presionado y foco) y las pruebas reescritas de este paso en verde;
  - `git diff -- src/main.ts` vacío;
  - están las capturas del lote 1 (§4).

### P-2 — Tocar el botón borra todo (esbozo 2)
- **Feature:** F-007 · **Casos:** TC-101, TC-102, TC-103, TC-106, TC-107 (la parte de "nada más cambia"; el foco es de P-3), TC-113.
- **Capa:** lógica + pantalla (comportamiento al tocar).
- **Qué es, en sencillo:** al tocar `Borrar`, el campo queda vacío, en 2 líneas y arriba, sin letras pintadas, los 4 en 0 y sin aviso. Con cualquier texto: largo, de solo espacios, de 100 o de 8 líneas. Dos toques, lo mismo. Con el campo vacío, no cambia nada.
- **Archivos:** `src/main.ts`: `clearButton`, `clearAll()` **sin** `isHistoryStale` (llega en P-6) y **sin** `focus()` (llega en P-3), y `clearButton.addEventListener("click", clearAll)` (§2.3, punto 3).
- **Prueba que va primero:** la de aceptación del tester, en `clear-button.spec.ts`, con las ayudas nuevas `tapClearButton` y `expectEmptied` (§5.3):
  - **TC-101:** con "casa" (`expectPainted` `CVCV`, `2/2/0/0`) → `tapClearButton` → `expectEmptied(app, "tapping Borrar")` (campo `""`, capa vacía, `readPainted` `""`, `0/0/0/0`, `expectNoNotice`, sin diálogos).
  - **TC-102:** empezando **cada vez** desde una página recién abierta: `"a"`; `"\u{00A1}Hola, 2026! \u{1F600}"` + `"\u{1F468}\u{200D}\u{1F469}\u{200D}\u{1F467}"` + `"\t"` + `"\n"` + `"ni\u{00F1}o"` (pegado); `"   "` (comprobar **antes** que ya da `0/0/0/0`); `"a".repeat(100)`; 8 líneas, pegadas: `"mam\u{00E1}\npap\u{00E1}\n1, 2, 3\nsol\nluna\n\u{00A1}hola!\nni\u{00F1}o\n\u{1F600} fin"` (el mismo texto de `EIGHT_LINES`, `captures.spec.ts:50`; se escribe en `clear-button.spec.ts`, no se importa de otro `spec`), con `scrollField(app, 1)` antes de tocar → en todos: `expectEmptied`, alto del campo entre 80 y 85 px, `scrollTop` del campo `0` y `expectSameScroll` (capa = campo).
  - **TC-103:** pegar `"a1\u{1F44D}\u{1F3FD}"` → `expectState(app, "a1\u{1F44D}\u{1F3FD}", "1/0/1/1")`; `expectRejected` al pegar `"\u{0663}"`; `tapClearButton` → `expectEmptied`.
  - **TC-106:** con "casa", `tapClearButton` dos veces seguidas, sin espera entre ellas → `expectEmptied`; `window.scrollX` y `window.scrollY` iguales a los de antes de tocar.
  - **TC-107 (nada más cambia):** con la página recién abierta (campo vacío), leer de `clear-button` caja, fondo, letra y texto, y las cajas de `text-field`, `count-grid` y las 4 fichas, y el texto visible (`readVisibleText`). `tapClearButton` → `expectEmptied`, y las mismas cajas (±0,5 px) y el mismo texto visible. Después, escribir "casa" y volver a leer de `clear-button` caja, fondo, letra y texto → iguales a los del campo vacío (±0,5 px en la caja).
  - **TC-113:** `watchRequests` antes de abrir; "casa" → `tapClearButton` → escribir "sol" → `expectOnlyTheApp(requests, baseURL, ["casa", "sol"])` y `expectNothingStored`. Justo después de tocar, el campo es `""` (ninguna palabra propuesta).
  - **Rojo de verdad:** TC-101, TC-102, TC-103, TC-106 y TC-107 fallan porque tocar no hace nada (el texto se queda). TC-113 falla porque el campo sigue con "casa" después de tocar. **Control:** la primera mitad de TC-107 (el botón se ve igual con el campo vacío y con "casa"), que ya pasa con P-1.
- **Lecciones:** L-060 (el alto del campo vuelve al de vacío por este camino nuevo), L-020 (100 caracteres: en el límite), L-075 (conteos, pintado y campo en la misma lectura), L-048 (nada guardado).
- **Reglas de carpeta:** ninguna nueva.
- **Terminado cuando:**
  - TC-101, TC-102, TC-103, TC-106, TC-107 (nada más cambia) y TC-113 en verde;
  - `git diff -- src/main.ts` solo agrega `clearButton`, `clearAll` y su `click`.

### P-3 — Listo para la siguiente palabra (esbozo 3)
- **Feature:** F-007 · **Casos:** TC-104, TC-105, TC-107 (la parte del foco).
- **Capa:** pantalla (foco y escritura después de borrar).
- **Qué es, en sencillo:** después de borrar, el cursor queda en el campo vacío y se escribe la palabra siguiente sin tocar nada más, también si el teclado estaba cerrado. Vuelven a caber 100 caracteres y una "ç" sigue dando el aviso.
- **Archivos:** `src/main.ts`: `textField.focus()` como última línea de `clearAll()` y `clearButton.addEventListener("mousedown", (event) => event.preventDefault())` (§2.3, punto 4).
- **Prueba que va primero:** la de aceptación del tester, en `clear-button.spec.ts`:
  - **TC-105 (a):** `openApp` (el campo con foco), escribir "casa", `tapClearButton` → `text-field` con foco (`toBeFocused`), selección `[0, 0]`; `page.keyboard.type("sol")` → `expectState(app, "sol", "1/2/0/0", 3)` y `expectPainted` `CVC`.
  - **TC-105 (b):** escribir "casa", `app.field.blur()` (el campo sin foco), `tapClearButton` → lo mismo que (a).
  - **TC-104:**
    - "casa" → `tapClearButton` → `page.keyboard.type("sol")` → `"sol"`, pintado `CVC`, `1/2/0/0`, cursor en 3, sin aviso;
    - pegar `"a".repeat(100)` → `tapClearButton` → `page.keyboard.insertText("b".repeat(101))` (pegar sin tocar el campo) → `"b".repeat(100)`, `0/100/0/0`, sin aviso (D-007);
    - `tapClearButton` → `page.keyboard.type("\u{00E7}")` → `expectCleared(app, …)` (la ayuda de VS-004: vacío, foco y el aviso con su texto exacto).
  - **TC-107 (foco):** una prueba aparte de la de P-2, con el mismo comienzo (página recién abierta con `page.goto("/")`, sin `openApp`, así que el campo **no** tiene el foco): después de `tapClearButton`, el campo tiene el foco y la selección es `[0, 0]`.
  - **Estado 6 sin foco en el botón:** después de `tapClearButton`, `document.activeElement` no es `clear-button` y su fondo es otra vez `--color-primary` (F-007 §5.7).
  - **Rojo de verdad:** TC-105 (b) y TC-107 (foco) — sin `focus()` el campo no recupera el foco; TC-105 (a) y TC-104 — al tocar el botón el campo pierde el foco y `page.keyboard.type` no escribe en él. **Control:** la parte "el aviso con la ç" de TC-104 una vez que el foco está (la regla del aviso no cambia).
- **Lecciones:** L-031 (selección después de reescribir), L-091 (un caso por verbo de CA-52: escribir, pegar y la letra de otro idioma).
- **Reglas de carpeta:** ninguna nueva.
- **Terminado cuando:**
  - TC-104, TC-105 y TC-107 (foco) en verde;
  - la prueba de **presionado** de P-1 sigue en verde. Si se pone en rojo **solo** por el `preventDefault` del `mousedown` (el tester lo muestra con su implementación de referencia, quitando esa línea), **manda P-5** (F-007 §5.7): el coder **no** cambia la técnica; la prueba pasa a `test.fail` con un título que lo diga (L-080: "defecto vigente: el presionado no se ve en WebKit con el foco en el campo, manda P-5") y el Manager se lo dice al usuario. La foto de P-9 (punto 4) decide;
  - `git diff -- src/main.ts` solo agrega `focus()` y el `mousedown`.

### P-4 — Borrar con el aviso a la vista (esbozo 4)
- **Feature:** F-007 · **Casos:** TC-109.
- **Capa:** pantalla (comportamiento junto al aviso, F-006).
- **Qué es, en sencillo:** si el aviso para el niño está a la vista y se toca `Borrar`, todo se borra y el aviso se queda hasta cumplir sus 5 segundos, contados desde que apareció. Sin aviso, el botón nunca lo hace aparecer.
- **Archivos:** **ninguno** (0 líneas de app). `clearAll()` ya no toca el aviso desde P-2 (§2.3, punto 3). Es un paso de control, como el cambio de modo de VS-004 P-6.
- **Prueba que va primero:** la de aceptación del tester, en `clear-button.spec.ts`, con `openAppPaused` (reloj pausado):
  - **TC-109:** escribir "casa" y `"\u{00E7}"` → `expectCleared` (el aviso aparece en el tiempo T). Escribir "sol". `runFor(2000)`. Instalar un `MutationObserver` sobre `notice` (como TC-093 e de VS-004). `tapClearButton` → `expectEmptied(app, …, "shown")`: vacío, `0/0/0/0`, sin pintar y **un** aviso con su texto exacto (`expectNoticeShown`). El observador **no** registró ninguna mutación por el toque (el botón no lo reinició ni lo volvió a mostrar, L-093). `runFor(2999)` (T + 4 999 ms) → el aviso **sigue**; `runFor(1)` (T + 5 000 ms) → la región está vacía (`expectNoNotice`). Borde exacto, L-092 (más estricto que el ±0,5 s de TC-109).
  - **TC-109 control:** con "casa" y sin aviso, `tapClearButton` → `expectEmptied` (región vacía); `runFor(6000)` → sigue vacía.
  - **Rojo de verdad:** ninguno: `clearAll` no toca el aviso desde P-2. **Control** (todo TC-109): el tester demuestra que muerde (L-045, L-094) con implementaciones de referencia inyectadas que dañan cada parte: una que llama `showNotice` al tocar (debe fallar el control y el observador), otra que lo reinicia (debe fallar en T + 5 000 ms) y otra que lo quita (debe fallar en T + 4 999 ms).
- **Lecciones:** L-092, L-093, L-094, L-076 (nada de esperas reales), L-086.
- **Reglas de carpeta:** ninguna.
- **Terminado cuando:** TC-109 y su control en verde, y el tester mostró en su reporte que cada daño los pone en rojo.

### P-5 — Borrar mientras se compone una letra (esbozo 5)
- **Feature:** F-007 · **Casos:** TC-108.
- **Capa:** pantalla (comportamiento junto a la letra a medio componer, F-004).
- **Qué es, en sencillo:** si el teclado está armando una letra ("ç" o "ü") que todavía no entró y se toca `Borrar`, todo queda vacío, sin aviso, y la letra no vuelve aunque el teclado termine o cancele después.
- **Archivos:** **ninguno** (0 líneas de app; §2.3, punto 6).
- **Prueba que va primero:** la de aceptación del tester, en `clear-button.spec.ts`, con `compose` de `color-helpers.ts` (la simulación de TC-083 y TC-096):
  - **TC-108, terminar:** con "casa" (`CVCV`): `compose({ kind: "start" })`; `compose({ kind: "composing", value: "casa\u{00E7}" })` → en la misma lectura, pintado `CVCV_`, `2/2/0/0`. `tapClearButton` → `expectEmptied` (sin aviso). Después, **sin cambiar el valor del campo**: `compose({ kind: "end", data: "\u{00E7}" })` y `compose({ kind: "plain input" })` → sigue `expectEmptied`, sin aviso y sin "ç".
  - **TC-108, cancelar:** igual, pero `compose({ kind: "end", data: "" })` → sigue `expectEmptied`.
  - **TC-108, control con "ü":** con "ping" (`CVCC`), componer `"ping\u{00FC}"` sin terminar → `tapClearButton` → `expectEmptied`; terminar con `data: "\u{00FC}"` → sigue vacío.
  - **Rojo de verdad:** ninguno: lo dejan listo P-2 y P-3. **Control:** el tester demuestra que muerde (L-045, L-086) con una referencia que, al tocar, vacía el campo pero **no** `acceptedText` (debe fallar: el conteo y la capa siguen con "casa") y otra que, al terminar la composición, mete `event.data` en el campo (debe fallar: vuelve la "ç" con aviso).
- **Lecciones:** L-075 (el estado intermedio, contra lo que se ve en la misma lectura), L-097 (lo que se une a una letra).
- **Reglas de carpeta:** ninguna.
- **Terminado cuando:** TC-108 (las 3 partes) en verde y el daño de cada control mostrado en el reporte del tester.

### P-6 — Deshacer, recargar y volver atrás después de borrar (esbozo 6)
- **Feature:** F-007 · **Casos:** TC-110, TC-111.
- **Capa:** pantalla (historial del navegador).
- **Qué es, en sencillo:** después de borrar, deshacer y rehacer no traen nada de vuelta. Recargar o volver atrás deja la app como al abrir, con el botón.
- **Archivos:** `src/main.ts`: `isHistoryStale = true;` en `clearAll()`, antes de `refreshScreen()` (§2.3, punto 5).
- **Prueba que va primero:** la de aceptación del tester, en `clear-button.spec.ts`:
  - **TC-110 (a):** página recién abierta (historial **vivo**, L-072): escribir "casa" → `tapClearButton`. `recordChanges(page)` antes de deshacer. Con cada forma de `HISTORY_WAYS` (atajo y orden de edición), deshacer una vez, rehacer una vez, deshacer 3 veces y rehacer 3 veces → después de **cada** paso: `expectEmptied` (campo `""`, `0/0/0/0`, nada pintado, sin aviso) y `expectColorsOfTheText(app, [written("", "")], …)` (ningún cambio intermedio con otro texto).
  - **TC-110 (b):** con `openAppPaused`: "casa" + `"\u{00E7}"` (aviso en T) → "sol" → `tapClearButton` → los mismos deshacer y rehacer → después de cada paso: campo `""`, `0/0/0/0`, nada pintado, nunca `"\u{00E7}"`, ni "casa" ni "sol"; la región `notice` tiene el texto del aviso **una** vez o está vacía (nunca dos). Al final, `runFor(5000)` (con el reloj pausado no corrió tiempo desde T: se llega a T + 5 000 ms) → `expectNoNotice`.
  - **TC-111:** "casa" → `tapClearButton` → `page.keyboard.type("sol")` → `page.reload()` → campo `""`, capa vacía, `0/0/0/0`, `expectNoNotice` y `clear-button` visible con texto `Borrar`. Lo mismo con `page.goto("about:blank")` y `page.goBack()`.
  - **Rojo de verdad:** TC-110 (a) y (b): sin la marca, deshacer en el historial vivo vuelve a poner lo de antes del borrado ("casa" o "sol"). **Control:** TC-111 (lo resuelve el `pageshow` de VS-001 a VS-004). Si en WebKit de Playwright TC-110 ya pasa sin la marca, el tester lo dice como control (con su referencia sin la marca, L-086) y **la línea se agrega igual**: es la misma regla que toda reescritura del campo (`filterChange`), y el iPhone puede guardar otro historial.
- **Lecciones:** L-025, L-031 y L-072 (deshacer en un campo que se reescribe, con historial vivo), L-060.
- **Reglas de carpeta:** ninguna.
- **Terminado cuando:** TC-110 y TC-111 en verde, y `git diff -- src/main.ts` en este paso solo agrega la marca.

### P-7 — El botón con el teclado abierto y a 320 px (esbozo 7)
- **Feature:** F-007 · **Casos:** TC-112.
- **Capa:** pantalla (disposición).
- **Qué es, en sencillo:** con el teclado abierto se siguen viendo el botón, la línea donde se escribe y los 4 grupos; a 320 px el botón se ve completo; con el aviso a la vista el botón se puede tocar. Si algún día una letra más ancha no deja caber el título y el botón en una fila, el botón baja a la línea siguiente, sin cortarse.
- **Archivos:** `src/styles.css`: `.title-row { flex-wrap: wrap; }` y `flex: none; white-space: nowrap;` en `.clear-button` (§2.3, punto 2).
- **Prueba que va primero:** la de aceptación del tester:
  - **TC-112, teclado (aproximación):** en `didactic-screen.spec.ts:436-468` (TC-061 aproximación) se suma `clear-button` a la lista de lo que debe terminar ≤ `KEYBOARD_LIMIT` (`:461`) y el título pasa a decir `TC-061 / TC-112 (aproximación)`. Son exactamente los 4 casos de TC-112 (vacío, "pingüino", "la casa" + salto + "el sol", 2 líneas por texto largo). No se copia la prueba (L-042).
  - **TC-112, separación** (en `clear-button.spec.ts`): a 390 × 427 con el campo con foco, `text-field.top − clear-button.bottom` ≥ 12.
  - **TC-112, anchos:** a 320 × 568 y a 390 × 844, en claro y en oscuro: `clear-button` entero dentro de la pantalla (izquierda ≥ 0, derecha ≤ ancho), ≥ 56 × 56, sin desplazamiento horizontal (`scrollWidth` ≤ `clientWidth` de la página) y su `span` en **una** línea (alto del `span` ≤ su `line-height` + 1). También a 360 × 780 (el más angosto con letra de 20 px, L-047).
  - **TC-112, letra más ancha (F-007 §5.9, L-071):** a 320 × 568, inyectar con `page.addStyleTag` `.app-title { letter-spacing: 20px; }` (un título ≈ 140 px más ancho: con cualquier letra de la máquina ya no deja caber el botón al lado, porque sobraban ≈ 52 px, F-007 §5.9; y el título solo sigue cabiendo en los 288 px) → el botón queda **debajo** del título (su `top` ≥ el `bottom` del título), a la derecha (su borde derecho = el de `title-row` ±0,5), ≥ 56 × 56, el `span` en una línea, sin desplazamiento horizontal y sin cruzarse con el título.
  - **TC-112, con el aviso a la vista:** con `openAppPaused`, "casa" + `"\u{00E7}"` → el elemento en el centro del botón (`document.elementFromPoint`) es `clear-button` o un hijo suyo; `tapClearButton` → `expectEmptied(app, …, "shown")`.
  - **Rojo de verdad:** "letra más ancha" (sin `flex-wrap`, el botón se sale de la pantalla o se encoge y se cruza con el título). **Control** (ya pasan con P-1): teclado, separación, anchos y con el aviso. El tester demuestra que la de anchos muerde inyectando `.clear-button { min-width: 400px }` (debe fallar).
- **Lecciones:** L-010 / L-044 / L-068 (medidas que dependen de la letra: se miran en la CI antes de dar el verde por bueno), L-047, L-071, L-015 / L-040 (el teclado real lo confirma P-9).
- **Reglas de carpeta:** `didactic-screen.spec.ts` ya importa `KEYBOARD_LIMIT` de `field-helpers.ts` (VS-004): no se copia.
- **Terminado cuando:** TC-112 (todas sus partes, también `didactic-screen.spec.ts:436-468`) en verde, y las capturas del lote 3.

### P-8 — Prueba de punta a punta en la versión publicada (esbozo 8)
- **Feature:** F-007 · **Casos:** TC-101 y TC-104 sobre la versión publicada (el camino del esbozo). Siguen las de VS-001 a VS-004.
- **Capa:** prueba de punta a punta. Sin código de la app.
- **Qué es, en sencillo:** en la dirección publicada de verdad: abrir, escribir "casa", tocar `Borrar`, ver el campo vacío y 0/0/0/0, escribir "sol" y ver 1/2/0/0.
- **Archivos:** el tester amplía `tests/e2e/published.spec.ts`:
  - `EVIDENCE` (`:73`) pasa a `"_project/slices/VS-005/evidence/published"`;
  - **TC-001 publicada** (`:138-143`): el texto visible pasa a `screenText("0/0/0/0")` (importada de `field-helpers.ts`, L-042) y el comentario de `:138` dice "el campo y el botón son los únicos controles";
  - **TC-101 y TC-104 publicada (nueva):** `openPublished`, `app.field.focus()`, escribir "casa" → `2/2/0/0`, captura `tc-101-antes-claro.png`; `tapClearButton` → `expectEmptied`, captura `tc-101-despues-claro.png`; `page.keyboard.type("sol")` → `"sol"`, `1/2/0/0`, pintado `CVC`. Lo mismo en oscuro (`-oscuro.png`).
- **Prueba que va primero:** el Manager corre `published.spec.ts` contra la preview **del último commit del lote 1** (el botón sin acción). TC-101/TC-104 publicada debe fallar porque tocar no borra (L-021). Las capturas de ese rojo **se borran** (L-050). Después se corre contra la preview del **commit que se va a aceptar** y debe dar verde. La dirección de cada preview sale de `vercel ls contapp -m githubCommitSha=<sha completo>` (L-026) o de `vercel inspect` (L-089).
- **Lecciones:** L-021, L-026, L-050, L-048 / L-054 (barra de Vercel), L-006, L-055 (CSS publicado), L-089.
- **Reglas de carpeta o configuración:** `published.spec.ts` solo corre en el proyecto `published` (`playwright.config.ts:5`, `/published\.spec\.ts/`) y guarda en una carpeta fija (`EVIDENCE`), porque `npm run test:published` corre sin `--output`. Importa `screenText` y `tapClearButton` de `field-helpers.ts`, como ya importa `expectNoNotice`.
- **Terminado cuando:**
  - `published.spec.ts` en verde sobre la preview del commit a aceptar;
  - las capturas en `_project/slices/VS-005/evidence/published/`;
  - `_project/slices/VS-004/evidence/published/` sin cambios (`git status` lo muestra).

### P-9 — Comprobación en el iPhone del usuario (esbozo 9)
- **Feature:** F-007 · **Casos:** TC-114 (manual), y la parte real de TC-105 (teclado abierto), TC-112 (teclado real) y TC-100 (VoiceOver).
- **Capa:** prueba manual en el dispositivo.
- **Qué es, en sencillo:** usted abre la preview en su iPhone y hace una sola lista (L-017), con foto de cada punto. Es lo único que confirma de verdad el teclado, el cambio de color al tocar, el zoom y VoiceOver.
- **Archivos:** el Manager anota el resultado en `_project/slices/VS-005/evidence/iphone-manual.md` y guarda las fotos en `_project/slices/VS-005/evidence/` con nombres `p9-<punto>-<modo>.jpg`.
- **Configuración de referencia** (D-009, F-003 §2): Safari con la barra de dirección abajo, teclado de letras en español, corrector y sugerencias apagados, y la preview del commit a aceptar. El Manager da la dirección exacta (L-056).
- **Prueba que va primero:** no admite prueba automática (es el teclado real, el dedo y VoiceOver). El respaldo es la lista de abajo, escrita **antes** de construir (PI-5); su "rojo" es la comprobación temprana del lote 2 (§2.5), que corre los puntos 1, 2 y 4 sobre la preview del lote 2.
- **Reglas de carpeta:** las fotos y `iphone-manual.md` van en `_project/slices/VS-005/evidence/`, nunca en la de VS-004.
- **Lista** (criterio escrito antes, PI-5). Cada punto en **claro y en oscuro**, con foto y respuesta sí / no:
  1. **Seguir escribiendo:** tocar el campo, escribir `casa` con el teclado, tocar `Borrar`. ¿Queda vacío, los 4 en 0 y el teclado **sigue abierto** con el cursor en el campo? Sin tocar el campo, escribir `sol`: ¿entra y queda 1 / 2 / 0 / 0? (CA-53)
  2. **Con el teclado cerrado:** escribir `casa`, tocar "Listo" para cerrar el teclado, tocar `Borrar`. ¿Se **abre** el teclado con el cursor en el campo vacío? (CA-53, P-5)
  3. **Teclado abierto con 2 líneas:** escribir `el sol sale y la luna se va a dormir en su camita.` (2 líneas). ¿Se ven completos el botón, la línea donde escribe y las 4 fichas (Números y Otros con su número y su nombre) por encima de las barras de Safari? (CA-60; margen ≈ 10 px)
  4. **Al tocarlo:** dejar el dedo quieto sobre `Borrar` un segundo. ¿Se ve oscuro (casi negro en claro, casi blanco en oscuro) mientras el dedo está encima? ¿Aparece un gris del iPhone? (F-007 §5.11, punto 3)
  5. **Con el aviso a la vista:** escribir `casa`, mantener la "c" y elegir "ç". Con el aviso a la vista, tocar `Borrar`. ¿Queda vacío, el aviso **sigue** y se va solo a los 5 s más o menos contados desde que apareció? (CA-57)
  6. **Dos toques y toque largo:** con `casa`, tocar `Borrar` dos veces rápido. ¿Se acerca (agranda) la pantalla? Luego dejar el dedo apretado 2 s sobre `Borrar`: ¿aparece una lupa, un menú o se selecciona la palabra? (P-6 y borde de `VS-005.md` §6)
  7. **VoiceOver:** encenderlo, deslizar hasta el botón. ¿Dice "Borrar, botón" (sin leer el dibujo)? Con `casa` escrito, tocar dos veces para activarlo: ¿se borra? (CA-61)
  8. **Un niño:** ¿se encuentra el botón sin buscarlo, se acierta al primer toque y un niño entiende el borrador y la palabra? (lo responde usted, experto del dominio; CA-62)
- **Terminado cuando:** los puntos 1 a 8 tienen resultado y foto en los dos modos (el 7 y el 8 solo en uno).
  - Si fallan 1, 2, 3 o 5, es bloqueante: vuelve como mini-lote en el lote 3, con la foto como evidencia del rojo y diagnóstico primero (L-082). Para el 3 ya está la salida del diseño (F-007 §5.2: quitar los 8 px de arriba de la página); si tampoco alcanza, se trae la elección al usuario.
  - Si el 4 muestra que **no** cambia de color: manda P-5 (F-007 §5.7). El usuario elige entre dejarlo como mejora futura o un mini-lote que pruebe un `touchstart` vacío en el botón (técnica **no verificada** en la documentación).
  - Si el 6 muestra zoom: se atiende en VS-005 (P-6 del usuario) con un mini-lote de una línea, `touch-action: manipulation;` en `.clear-button` (F-007 §5.7), con aprobación del usuario. Si no hay zoom, el borde va a "Ver bien en otros tamaños". Lo del toque largo se anota y el usuario elige su slice.
  - Si falla 7: mini-lote con diagnóstico. Si falla 8: se habla con el usuario antes de seguir (cambio de diseño).

---

## 4. Lotes

| Lote | Pasos | Tester (trabajo A, antes del coder) | Coder | Capturas que escribe el tester → el coder las corre a `evidence/capturas/lote-N/` | E2E que el coder corre en su cierre (además de `npm run check` y `npm run test:unit`) | Riesgo |
|---|---|---|---|---|---|---|
| **1** | P-1 | `CLEAR_BUTTON_TEXT`, `screenText` y `expectScreenNotice` en `field-helpers.ts`; reescritura de las pruebas viejas de §7 marcadas "lote 1"; `clear-button.spec.ts` (TC-100, presionado, foco) | `feat(P-1)`: fila del título, botón, ícono, tokens y CSS | Estados 1 (con "casa", teclado cerrado), 2 (vacío), 3 (390 × 427 con foco: vacío, "casa" y la frase de 50), 4 (aviso a la vista, **antes** de tocar), 5 (presionado: `mouse.down()` sin soltar), 7 (foco con Tab) y 8 (320 × 568 y 360 × 780), en claro y en oscuro; 1, 2 y 4 también a 320 × 568 | `npm run test:e2e` completo (`expectScreenNotice` lo usan casi todas) | **Normal** |
| **2** | P-2, P-3, P-4 | Ayudas `tapClearButton` y `expectEmptied`; `clear-button.spec.ts` (+ TC-101 a TC-107, TC-109, TC-113, estado 6 sin foco en el botón) | `feat(P-2)`: `clearAll` y su `click`; `feat(P-3)`: `focus()` y `mousedown`; P-4 sin código | Los del lote 1 + 4b (aviso a la vista, **después** de tocar: vacío y el mismo aviso) y 6 (después de tocar: vacío, campo activo), a 390 × 844 y 320 × 568, en claro y en oscuro, con el reloj pausado para el 4b | `npm run test:e2e` completo | **Alto (2)** |
| **3** | P-5, P-6, P-7, P-8, P-9 | `clear-button.spec.ts` (+ TC-108, TC-110, TC-111, TC-112); `didactic-screen.spec.ts:436-468` (+ `clear-button`); `published.spec.ts` (`EVIDENCE`, TC-001 y TC-101/TC-104 publicadas) | P-5 sin código; `feat(P-6)`: marca del historial; `feat(P-7)`: `flex-wrap`, `flex: none`, `nowrap` | Los del lote 2 otra vez | `npm run test:e2e` completo. El Manager corre `test:published`: rojo contra la preview del lote 1 y verde contra la del commit a aceptar. El usuario hace P-9 | **Alto (2)** (por `src/main.ts` en P-6) |

- **Tamaño (líneas de app, estimado):**
  - **Lote 1, ~60:** `index.html` ~8 (fila, botón, ícono, texto); CSS ~50 (4 tokens, `.title-row` ~6, margen del título 1, `.clear-button` ~18, `:active` ~4, `:focus-visible` ~4, `svg` ~5, anillo del campo con tokens 2, comentarios ~4).
    `Estimación: ~60 líneas · referencia: el aviso de VS-004 lote 2 (región en index.html + CSS del aviso + notice.ts), estimado ~45 y medido +55 (+22 %); el botón no trae archivo de lógica pero sí más CSS (presionado, foco, ícono)`
  - **Lote 2, ~20:** `src/main.ts`: `clearButton` 1, `clearAll` ~9 con su comentario, `click` 1, `focus()` 1, `mousedown` ~3 con su comentario. P-4 sin código.
    `Estimación: ~20 líneas · referencia: manejador de pageshow, VS-001 P-6, 812bfc8 (+7: vaciar el campo y repintar), y VS-004 lote 1, estimado ~30 y medido +33 (+10 %)`
  - **Lote 3, ~5:** `src/main.ts` +1 (marca del historial); CSS +3 (`flex-wrap`, `flex: none`, `white-space: nowrap`). P-5, P-8 y P-9 sin código.
    `Estimación: ~5 líneas · referencia: VS-004 lote 3, estimado ~10 y medido +8 (−20 %)`

  Corrección por el desvío de VS-004 (`reports/clasificacion-9c.md` → "Métricas de la slice": +10 %, +22 %, −20 %; total +13 %): las estimaciones de arriba ya llevan ≈ +15 % en los lotes con CSS o lógica nuevos (1 y 2). El lote 3 queda igual (VS-004 sobreestimó el lote chico).

  **No hubo que partir ningún paso.** El lote 1 es el más pesado **para el tester**: casi toda la E2E se pone en rojo por `expectScreenNotice` (es una sola función) y reescribe 4 pruebas viejas. El lote 2 es el más pesado en pruebas nuevas (9 casos: TC-101 a TC-107, TC-109 y TC-113), pero comparten `tapClearButton` y `expectEmptied`. Si una sesión pesa, se cierra con lo que esté en verde y con commit, y se sigue en otra (PI-4).
- **Revisión visual del designer (trabajo C):** después de los lotes 1 y 2, con su carpeta de capturas. En el lote 3 las capturas que no deben cambiar se comparan por hash con las del lote 2 (L-095).
- **Comprobación temprana en el iPhone:** al cerrar el lote 2 (§2.5). No detiene el lote 3.
- **CI:** existe desde VS-001. El Manager sube la rama al cerrar cada lote, y el siguiente no arranca con la CI en rojo. L-044: la aproximación del teclado (≈ 7 px de sobra, §5.1) se mira en la CI (Linux, otra letra) antes de dar el verde por bueno.
- **Cierre de cada lote:** `npm run check`, `npm run test:unit` y `npm run test:e2e` **completos** en verde (aquí, y no en cada paso, L-090).

---

## 5. Interfaces públicas (contrato del coder y del tester)

### 5.1 Pantalla — ruta `/` (única)
Lo de VS-001 a VS-004 (plan VS-004 §5.1) **sigue igual**: `app-title` (texto `Contapp`, `<h1>`), `text-field` (mismo `<textarea>` y atributos), `colored-text`, `notice` (misma región, texto y tiempos), `count-grid`, `count-card-<grupo>`, `count-<grupo>`, imágenes, colores y medidas de las fichas; cero `[contenteditable='true']`.

**Cambia o es nuevo en VS-005:**

| Elemento | Cómo se lee en una prueba | Valor exacto |
|---|---|---|
| Fila del título | `getByTestId("title-row")` | `<div class="title-row" data-testid="title-row">`, primer hijo de `.app`. Contiene, en este orden, `app-title` y `clear-button`. Arriba = 8 px desde el inicio de la página (±0,5); alto = 56 px (±0,5) en una fila; `display` `flex`, `align-items` `center`, `column-gap` `12px`, `min-height` `56px`, `flex-wrap` `wrap` (desde P-7) |
| Título | `getByTestId("app-title")` | Igual que antes, salvo `margin` `0px` en los 4 lados. Centrado en alto dentro de la fila (centros a ±0,5) |
| Botón | `getByTestId("clear-button")` · `getByRole("button", { name: "Borrar", exact: true })` | `<button type="button" class="clear-button" data-testid="clear-button">`. Es el **único** `button` de la página y el único elemento con papel de botón |
| Texto del botón | `textContent` sin espacios de los lados | **Exactamente** `Borrar`: `B` mayúscula (U+0042) y `orrar` en minúscula, sin tilde, sin punto, sin espacios dentro. En un `<span>` |
| Nombre accesible | árbol accesible | `button "Borrar"`. Sin `aria-label`, sin `title`. El árbol de `title-row` es `- heading "Contapp" [level=1]` y `- button "Borrar"` |
| Ícono | `clear-button` → `svg` | Un `<svg aria-hidden="true" viewBox="0 0 24 24">` sin `<title>`, **antes** del `<span>`, con los 3 `path` de `ICONS.eraser` (§2.3, punto 1). Caja de 24 × 24 px; `stroke` calculado = `color` del botón; `fill` `none`. Su borde derecho + 8 px = el borde izquierdo del `span` (±0,5) |
| Caja del botón | `boundingBox` | Alto 56 px (±0,5); ancho ≥ 56 (≈ 109 a 115 según la letra: **no** se fija). Borde derecho = el de `title-row` (±0,5): 374 px a 390 de ancho, 304 px a 320. Fila del título en una línea: `clear-button.bottom` = 64 (±0,5) |
| Estilo fijo | estilo calculado (leído junto, L-051) | `font-size` `20px` (`18px` a menos de 360 px de ancho), `font-weight` `700`, `line-height` `26px` (`23.4px`), `border-radius` `14px`, `padding` `0px 12px`, `border-top-width` `0px`, `box-shadow` `none`, `-webkit-tap-highlight-color` `rgba(0, 0, 0, 0)`, `white-space` `nowrap` y `flex-shrink` `0` (desde P-7) |
| Colores en reposo | `backgroundColor` / `color` | claro: `rgb(31, 107, 51)` / `rgb(255, 255, 255)` · oscuro: `rgb(255, 221, 85)` / `rgb(20, 32, 23)`. **Iguales** con el campo vacío y con texto (P-3, CA-55) |
| Colores presionado | `page.mouse.down()` en el centro, sin soltar | claro: `rgb(17, 34, 17)` / `rgb(255, 255, 255)` · oscuro: `rgb(245, 245, 238)` / `rgb(20, 32, 23)`. Al soltar vuelve a reposo. Sin animación (`transition-duration` `0s`) |
| Con foco (teclado físico) | `Tab` desde la página recién abierta | `document.activeElement` = `clear-button`; `outline` `3px solid` + `rgb(31, 107, 51)` (claro) / `rgb(255, 221, 85)` (oscuro); `outline-offset` `2px` |
| Anillo del campo | `text-field` con foco | Igual que antes (`3px`, `2px`, `--color-focus`): solo cambia que sale de los tokens |
| Etiqueta | `label[for="text-field"]` | Pegada a la fila: `label.top − title-row.bottom` = 0 (±0,5). Etiqueta → campo: 8 px (sin cambios) |
| Campo (vacío, 2 líneas) | `boundingBox` | Arriba ≈ 95,4; abajo ≈ 177,8 (±1). Alto de 80 a 85 px (sin cambios) |
| Segunda fila de fichas | `boundingBox` | Abajo ≈ 409,8 (±1) con el campo vacío; ≤ `KEYBOARD_LIMIT` (417) en la aproximación del teclado |
| Botón → campo | cajas | `text-field.top − clear-button.bottom` ≈ 31,4 (≥ 12) |
| Controles de la página | `input, textarea, select, button` | **Exactamente 2**, en este orden: `clear-button`, `text-field` |
| Regiones de anuncio | `NOTICES` | Sin cambios: **una**, `notice` |
| Texto visible sin aviso | `readVisibleText` | `Contapp Borrar Escribe una palabra o frase Vocales # Consonantes # Números # Otros #` (con `\d+` → `#`). Un espacio normal (U+0020) entre partes |
| Texto visible con aviso | `readVisibleText` | `Contapp Borrar Escribe una palabra o frase ¡Uy! Esa letra es de otro idioma. Escribe tu palabra otra vez 😊 Vocales # Consonantes # Números # Otros #` (el aviso, letra por letra, como en plan VS-004 §5.1: `¡` U+00A1 al inicio y `😊` U+1F60A al final) |

**Comportamientos al tocar el botón** (desde P-2, P-3 y P-6):
- **En el mismo `click`, de una vez:** campo `""`; `scrollTop` del campo `0`; alto de 2 líneas (80 a 85 px); capa de colores sin hijos y con `textContent` `""`; `0/0/0/0`; **ningún** cambio en `notice` (ni texto, ni temporizador, ni mutaciones). Una sola lectura después del toque los encuentra al día, sin esperas.
- **Foco (desde P-3):** después del `click`, `document.activeElement` es `text-field` y la selección es `[0, 0]`, haya tenido o no el foco antes. `mousedown` sobre el botón **no** le quita el foco al campo (`preventDefault`). El botón no se queda con el foco ni con el color de presionado.
- **Dos toques seguidos:** el segundo no cambia nada.
- **Campo vacío:** tocar no cambia nada visible (texto, cajas y colores iguales); solo el campo queda con el foco.
- **Con el aviso a la vista:** el aviso sigue con su texto exacto y se va a los **5 000 ms** contados desde que apareció (a 4 999 ms sigue; a 5 000 ms la región está vacía). El botón nunca lo muestra ni lo reinicia.
- **Después:** lo que se escriba o pegue entra con las reglas de siempre (C-001 a C-008, C-011, C-014, C-015, C-017, C-018); caben 100 caracteres (A-001) y el 101 no entra, sin aviso (D-007).
- **Deshacer y rehacer (desde P-6):** no cambian nada: el campo sigue `""`, `0/0/0/0`, sin pintar, sin aviso nuevo. Deshacer queda apagado hasta recargar (DT-003).
- **Recargar, volver atrás o `pageshow`:** como al abrir (sin cambios), con el botón a la vista.
- **No se anuncia nada** al borrar: no hay región de anuncio nueva.
- **Nada** se pide a internet ni se guarda.

### 5.2 Funciones
No hay funciones nuevas que se prueben con unitarias. `src/inputFilter.ts`, `src/counting.ts`, `src/coloredText.ts` y `src/notice.ts` **no cambian**.

**`src/main.ts`** (sin funciones exportadas):
- `clearButton`: `document.querySelector<HTMLButtonElement>(".clear-button")!`.
- `function clearAll(): void` (no exportada): en este orden, `textField.value = ""`, `textField.scrollTop = 0`, `acceptedText = ""`, `selected = { start: 0, end: 0 }`, `isHistoryStale = true` (desde P-6), `refreshScreen()`, `textField.focus()` (desde P-3). No llama `showNotice` ni `hideNotice`. No lanza errores.
- `clearButton.addEventListener("click", clearAll)` (P-2) y `clearButton.addEventListener("mousedown", (event) => event.preventDefault())` (P-3).
- `filterChange`, `applyChange`, `undoStaleHistory`, el manejador de `input`, `compositionend`, `scroll` y `pageshow`: **sin cambios**.

### 5.3 Herramientas de prueba (lo que el tester puede leer y escribir)
- Proyectos de Playwright **sin cambios**: `iphone`, `captures` y `published`, todos con `devices["iPhone 13"]` (WebKit, 390 de ancho, `hasTouch`).
- **Ayudas** (en `tests/e2e/field-helpers.ts`; exportar solo lo que otro archivo importa y correr `npx knip`, L-058):
  - `export const CLEAR_BUTTON_TEXT = "Borrar"` — el **único** lugar de las pruebas con el texto del botón (L-042).
  - `export function screenText(counts: string, notice = ""): string` — `counts` es `"v/c/d/o"` (puede ser `"#/#/#/#"`). Devuelve `` `Contapp ${CLEAR_BUTTON_TEXT} Escribe una palabra o frase` `` + (` ${notice}` si no está vacío) + `` ` Vocales ${v} Consonantes ${c} Números ${d} Otros ${o}` ``. La usan `expectScreenNotice`, TC-001 (`screen.spec.ts` y `published.spec.ts`) y TC-060 (`didactic-screen.spec.ts`); ninguno escribe el texto a mano.
  - `expectScreenNotice` (privada, cambia en P-1): visible = `screenText("#/#/#/#", text)`; controles = exactamente `["clear-button", "text-field"]` (los `data-testid` de `input, textarea, select, button`, en orden); regiones y diálogos sin cambios.
  - `export async function tapClearButton(app: App): Promise<void>` — `app.page.getByTestId("clear-button").tap()` (§3, convenciones).
  - `export async function expectEmptied(app: App, what: string, notice: "none" | "shown" = "none")` — en **una** lectura: campo `""`, `textContent` de `colored-text` `""`, `readPainted` `""`, `0/0/0/0`; luego `expectNoNotice` o `expectNoticeShown` según `notice`. **No** comprueba el foco (lo comprueban TC-104, TC-105 y TC-107 foco), para que las pruebas de P-2 pasen a verde con P-2 (L-090).
  - Siguen igual y se reutilizan: `openApp`, `openAppPaused`, `expectState`, `expectRejected`, `expectCleared` (borrado por letra de otro idioma, con aviso y foco), `expectNoNotice`, `expectNoticeShown`, `readVisibleText`, `selectionOf`, `watchRequests`, `expectOnlyTheApp`, `expectNothingStored`, `HISTORY_WAYS`, `written`, `expectColorsOfTheText`, `KEYBOARD_LIMIT`.
- De `color-helpers.ts`, sin cambios: `compose` (composición simulada), `scrollField`, `expectSameScroll`, `recordChanges`, `readPainted`, `expectPainted`, `markDocument`, `expectSameDocument`.
- **Sin aviso por el toque (TC-109):** un `MutationObserver` sobre `notice` (`childList: true, characterData: true, subtree: true`) instalado con `page.evaluate` justo antes de `tapClearButton`; se lee el número de registros después.
- Evidencia de la prueba publicada: `_project/slices/VS-005/evidence/published/` (constante `EVIDENCE`, desde P-8).
- Capturas por lote: `npx playwright test --project=captures --output=_project/slices/VS-005/evidence/capturas/lote-N`.

---

## 6. Trazabilidad

| Caso | Paso(s) | Tipo | Quién lo escribe |
|---|---|---|---|
| TC-100 | P-1 (+ VoiceOver real en P-9) | E2E + manual | tester + usuario |
| TC-101 | P-2, P-8 | E2E | tester |
| TC-102 | P-2 | E2E | tester |
| TC-103 | P-2 | E2E | tester |
| TC-104 | P-3, P-8 | E2E | tester |
| TC-105 | P-3 (+ teclado real en P-9 y la comprobación temprana del lote 2) | E2E + manual | tester + usuario |
| TC-106 | P-2 (+ zoom en P-9) | E2E + manual | tester + usuario |
| TC-107 | P-2 (nada más cambia), P-3 (foco) | E2E | tester |
| TC-108 | P-5 | E2E (composición simulada) | tester |
| TC-109 | P-4 (+ aviso real en P-9) | E2E (reloj simulado) + manual | tester + usuario |
| TC-110 | P-6 | E2E | tester |
| TC-111 | P-6 | E2E | tester |
| TC-112 | P-7 (+ teclado real en P-9) | E2E + manual | tester + usuario |
| TC-113 | P-2 | E2E | tester |
| TC-114 | P-9 (+ comprobación temprana del lote 2) | Manual en el iPhone | usuario (anota el Manager) |
| Estados 5 (presionado), 6 (sin foco en el botón) y 7 (foco) de F-007 §5.8 (diseño, sin TC) | P-1 (5 y 7), P-3 (6) | E2E + capturas | tester |

Los 15 casos (TC-100 a TC-114) quedan cubiertos. Las restricciones duras quedan como en F-007 §7:
- C-012 por P-2 a P-6 y P-9; C-008 por P-2 (TC-102); C-017 por P-2, P-3, P-5 y P-6; C-018 por P-2 (TC-101, TC-103), P-3 (TC-104), P-4 y P-5; C-011 por P-3 y P-6; C-015 por P-2 (TC-103);
- C-009 y C-010 por P-2 (TC-113) y P-6 (TC-111); C-013 por P-1 (texto exacto; el código en inglés lo revisa el reviewer);
- A-001 y D-007 por P-2 (TC-102) y P-3 (TC-104); A-002 por P-4; D-017 por P-6; D-021 por P-7 y P-9.

---

## 7. Pruebas existentes: qué cambia de verdad y qué sigue en verde
Lista final, tomada de `VS-005.md` §7 y comprobada contra la técnica elegida (Grep en `tests/`, 2026-12-02). Las marcadas "nueva" no estaban en esa lista.

| Archivo y líneas | ¿Cambia? | Por qué | Lote (paso) |
|---|---|---|---|
| `tests/e2e/field-helpers.ts:154-179` (`expectScreenNotice`) | **Sí** | Texto visible con `Borrar` (vía `screenText`) y controles = `clear-button` + `text-field`. Las 263 llamadas siguen sin tocarse | 1 (P-1) |
| `tests/e2e/field-helpers.ts` (`CLEAR_BUTTON_TEXT`, `screenText`) — **nueva** | **Sí** | Una sola fuente del texto de la pantalla (L-042) | 1 (P-1) |
| `tests/e2e/field-helpers.ts` (`tapClearButton`, `expectEmptied`) — **nueva** | **Sí** | Ayudas de F-007 | 2 (P-2) |
| `tests/e2e/screen.spec.ts:67-76` (TC-001) | **Sí** | Deja de copiar el conteo de controles y el texto visible: los comprueba `expectNoNotice` (`:77`), que ya cambió. Conserva ruta `/` y `password` = 0 | 1 (P-1) |
| `tests/e2e/didactic-screen.spec.ts:214-231` (TC-060) | **Sí** | Texto visible con `screenText("0/0/0/0")` y `screenText("2/2/0/0")`; `a[href], [contenteditable='true']` = 0 y `getByRole("button")` = **1**, con nombre `Borrar`. El título pasa a "…el campo y el botón Borrar son los únicos controles…" | 1 (P-1) |
| `tests/e2e/didactic-screen.spec.ts:298-325` (TC-061, espacios) — **nueva** | **Sí** | Con la fila del título: 8 sobre la fila; la fila mide 56; el título centrado en ella (±0,5); fila → etiqueta 0; etiqueta → campo 8; campo → fichas 12; entre filas y columnas 12. El título de la prueba lo dice | 1 (P-1) |
| `tests/e2e/notice.spec.ts:766` (TC-093 c) | **Sí** | La línea se quita: `expectCleared` de `:742` ya comprueba los controles con la ayuda compartida (L-042). `:767` (`contenteditable` = 0) sigue | 1 (P-1) |
| `tests/e2e/captures.spec.ts` | **Sí** | Se suman los estados de F-007 (§4). Los de VS-001 a VS-004 siguen y ahora muestran el botón (no hay comparación píxel a píxel: 0 usos de `toHaveScreenshot`) | 1, 2, 3 |
| `tests/e2e/didactic-screen.spec.ts:436-468` (TC-061 aproximación) | **Sí** | Suma `clear-button` a lo que termina ≤ `KEYBOARD_LIMIT` (TC-112); título `TC-061 / TC-112 (aproximación)` | 3 (P-7) |
| `tests/e2e/published.spec.ts:73` (`EVIDENCE`) | **Sí** | Carpeta de VS-005 | 3 (P-8) |
| `tests/e2e/published.spec.ts:138-143` (TC-001 publicada) | **Sí** | Texto visible con `screenText("0/0/0/0")`; comentario "el campo y el botón" | 3 (P-8) |
| `tests/e2e/notice.spec.ts:1235-1255` (TC-098 aproximación) | **No** | El botón no va entre el campo y el aviso: el campo baja 14,4 px y el aviso con él; con el campo en 5 líneas el aviso termina ≈ 387 ≤ 417 | — |
| `tests/e2e/notice.spec.ts:1262` en adelante (TC-098 después de que se va) | **No** | Compara contra una página recién abierta, que ya tiene el botón | — |
| `tests/e2e/screen.spec.ts:117-124` (TC-026, orden) | **No** | Título (y ≈ 19,2) → etiqueta (64) → campo → fichas sigue ordenado. El botón no está en esa lista | — |
| `tests/e2e/screen.spec.ts:245-280` (P-3, fichas a 390 y 320) y `didactic-screen.spec.ts:238` en adelante (TC-063, TC-064) | **No** | El botón no cambia el ancho de la columna | — |
| `tests/e2e/color-helpers.ts:148-155` (`expectReadOnce`) | **No** | Cuenta las veces del texto escrito ("mi casa 7") en el árbol; `Borrar` y `Contapp` no lo contienen | — |
| `tests/e2e/field-helpers.ts:394-415` (`looks`) | **No** | Toma `text-field` y `[data-testid^="count-"]`; `clear-button` no entra | — |
| `tests/e2e/screen.spec.ts:282-298` ("sin botón" de modo) | **No** | El título habla de un botón de modo, que sigue sin existir; no cuenta botones | — |

**Deben seguir en verde sin cambios:** las unitarias (`src/*.test.ts`, `tests/unit/*`); `foreign-letters.spec.ts`, `round1.spec.ts`, `max-length.spec.ts`, `colored-text.spec.ts` (con sus `test.fixme` de DT-023, que siguen así), `group-look.spec.ts` (incluido el árbol de `count-grid`, `:413`), `typing.spec.ts`, `skeleton.spec.ts` y `notice.spec.ts` salvo `:766`: todas cambian **solo** a través de `expectScreenNotice`.

---

## 8. Riesgos y supuestos técnicos

| # | Riesgo o supuesto | Cómo se detecta / qué se hace |
|---|---|---|
| R-1 | **El iPhone cierra el teclado al tocar el botón** (P-5), o no lo abre si estaba cerrado. `focus()` dentro del toque abre el teclado en el iPhone: **no verificado** en Context7 | Comprobación temprana del lote 2 (puntos 1 y 2) y P-9 (1 y 2). Si falla: mini-lote bloqueante con diagnóstico primero y tope de tiempo (L-082) |
| R-2 | **El estado presionado no se ve**: en WebKit de Playwright, por el `preventDefault` del `mousedown`; en el iPhone, porque Safari no aplica `:active` sin un `touchstart` (no verificado) | En Playwright, la prueba de presionado de P-1 sigue en P-3; si falla solo por la técnica, manda P-5 (§3, P-3). En el iPhone, P-9 punto 4; el usuario elige mejora futura o mini-lote |
| R-3 | **Zoom por doble toque** sobre el botón | Playwright no lo emula. P-9 punto 6. Salida preparada: `touch-action: manipulation;` en `.clear-button` (una línea), según P-6 del usuario |
| R-4 | **Margen con el teclado de ≈ 10 px**: con la letra del iPhone la 2.ª fila podría quedar tapada | Aproximación ≤ 417 en la CI (≈ 7 px de sobra con la letra de la máquina, L-044). P-9 punto 3. Salida del diseño: quitar los 8 px de arriba de la página (F-007 §5.2); si no alcanza, el usuario elige |
| R-5 | **Deshacer queda apagado después del primer borrado** hasta recargar (DT-003, que ya pasa tras un aviso o un filtrado). Con el botón se usará más seguido | Es lo que pide P-1 (lo borrado no vuelve) con la técnica de hoy. Se pide confirmación al usuario en el reporte. DT-003 sigue como deuda, con su disparador |
| R-6 | **Composición real**: en un teclado real, al tocar el botón el iPhone podría terminar la letra (`compositionend`) **antes** del `click` y mostrar el aviso, o volver a ponerla después del borrado | TC-108 cubre la lógica con la composición simulada. En el teclado español del iPhone, mantener una tecla entrega la letra como `input` normal, no como composición (VS-004 R-1). Si aparece en el uso real, mini-lote con diagnóstico |
| R-7 | **`tap()` de Playwright no llega como `click`** en WebKit | Una sola ayuda (`tapClearButton`): el tester lo comprueba en el rojo con su referencia y, si hace falta, la cambia a `click()` solo ahí (§3) |
| R-8 | **La fila del título pasa a dos líneas** con una letra ancha (a 320) y empuja las fichas 56 px | A 390 sobran ≈ 116 px y a 320 ≈ 52 (F-007 §5.9). TC-112 "letra más ancha" prueba que el botón no se corta; la foto lo confirma con SF Pro |
| R-9 | **Casi toda la E2E en rojo en el lote 1** por `expectScreenNotice` | Es esperado: es una sola función. El tester lo dice en su reporte y corre por grupos (L-019) |
| R-10 | **`focus()` desplaza la página** | TC-106 compara `scrollX` y `scrollY` antes y después; TC-112 comprueba que la página no se movió con el teclado (aproximación) |
| R-11 | **La barra de Vercel** en la preview rompe "nada se guarda" (P-8) | L-048 / L-054: se apaga y la prueba no se relaja |
