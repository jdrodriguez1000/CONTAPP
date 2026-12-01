# Plan de trabajo — VS-004 "Aviso amable"
**Aprobación del plan:** Aprobado — usuario, 2026-11-30 (con la prueba del cambio de modo en P-6) · Corrección aprobada — usuario, 2026-12-01 (referencia de estimación por lote; `contrast` y `KEYBOARD_LIMIT` como ayudas compartidas, tras la prueba en seco de la autorrevisión)

**Fecha:** 2026-11-30 · **Autor:** planner · **Feature:** F-006 (aprobada, alcance + diseño, 2026-11-30, commit `1807c24`) · **Esbozo:** `_project/slices/VS-004.md` §8 (aprobado 2026-11-30, commit `d5252c0`) · **Diseño:** `_project/design/F-006/mockup-a.html` (la B está descartada), `_project/design-system.md` · **Stack:** D-011, sin cambios · **Navegador mínimo:** iOS / Safari 16.4 (D-026)

---

## 1. Resumen
Cuando el niño escribe, pega o termina de componer una letra de otro idioma, la app **borra todo**, deja los 4 grupos en 0 y muestra **el aviso para el niño** durante 5 s (A-002), encima de la primera fila de fichas. Lo que hoy se rechaza en silencio y no es una letra de otro idioma (٣, invisibles, tildes sueltas, el carácter 101) sigue en silencio.

- **9 pasos** (P-1 a P-9): son los del esbozo aprobado, con el mismo número, nombre y orden. No se agregó, partió ni juntó ninguno.
- **3 lotes.** Cada uno cabe en una sesión y termina en verde.

| Lote | Pasos | Qué ve el usuario al terminar | Líneas de app (`src/` + `index.html`, estimado) | Nivel de riesgo esperado (archivos que lo deciden) |
|---|---|---|---|---|
| 1 | P-1, P-2, P-3 | En la preview: con "casa", escribir "ç" o pegar "façade" deja el campo vacío y 0/0/0/0, **todavía sin mensaje**. "٣" y los invisibles siguen en silencio | ~30 | **Alto (2)**: `src/inputFilter.ts` (la regla de la letra de otro idioma) y `src/main.ts` (el borrado pasa por el flujo del filtro) |
| 2 | P-4, P-5 | Aparece el mensaje con su texto exacto, en claro y en oscuro, y se va solo a los 5 s. Se puede seguir escribiendo con el mensaje a la vista | ~45 | **Alto (2), ante la duda**: `src/main.ts` (`filterChange` llama al aviso), `src/notice.ts` (nuevo), `index.html`, `src/styles.css`. Si el diff real de `main.ts` solo agrega las llamadas al aviso, el Manager puede proponer **Normal** |
| 3 | P-6, P-7, P-8, P-9 | El mensaje tapa justo la primera fila, cabe con el teclado abierto y a 320 px, y cambia de colores si el celular pasa a oscuro; volver atrás lo quita; prueba publicada y comprobación en su iPhone | ~10 | **Normal**: `src/styles.css` (token y alto mínimo) y `src/main.ts` (`pageshow`, estado de la pantalla sin datos guardados). P-8 y P-9 son solo pruebas y evidencia |

Total de la slice: ~85 líneas de app. Ningún lote pasa de ~200. Lo pesado de esta slice son las **pruebas** que cambian (§7), no el código.

**Revisión de cierre (etapas 9b y 10):** el diff de la slice toca `src/inputFilter.ts`, así que es **Alta**. No hay dependencias nuevas (no hay tipo 6).

**Para explicárselo al usuario:**
- **Lote 1:** primero se le enseña a la app a reconocer, carácter por carácter, cuándo una letra es de otro idioma (y cuándo un rechazo debe seguir en silencio). Después, cuando llega una de esas letras, la app borra todo. En este lote todavía no hay mensaje: es un estado de la rama, nunca llega a producción. Muchas pruebas viejas que decían "la ç no entra y lo demás se queda" pasan a decir "se borra todo".
- **Lote 2:** aparece el mensaje "¡Uy! Esa letra es de otro idioma. Escribe tu palabra otra vez 😊". Se va solo a los 5 segundos. Las pruebas no esperan 5 segundos de verdad: usan un **reloj de mentiras** que la prueba adelanta a mano (§2.3). Usted prueba en su iPhone que VoiceOver lo dice y que el teclado sigue abierto.
- **Lote 3:** se ajusta el tamaño exacto del mensaje (que tape justo la primera fila de fichas), se revisa con el teclado abierto y a 320 px, y que al volver atrás no quede el mensaje. Al final, la prueba en la versión publicada y su lista completa en el iPhone.

---

## 2. Preparación

### 2.1 Rama y carpeta
- Rama `feature/VS-004-aviso-amable`, creada desde `main` al aprobarse este plan, en la carpeta `../CONTAPP-VS-004` (playbook §8).
- Preparar con `npm ci` y `npx playwright install webkit`.

### 2.2 Dependencias nuevas
**Ninguna.** El aviso es HTML, CSS y TypeScript propios. El reloj de las pruebas (`page.clock`) ya viene en Playwright 1.64.1, que está instalado.

### 2.3 Técnica (lo central de esta slice)

**1) Una sola regla para "letra de otro idioma" (P-1).** Hoy `src/inputFilter.ts` decide en un solo lugar qué letra no entra: la rama `if (LETTER.test(character)) return SPANISH_LETTER.test(character) ? character : ""` de `keepAllowed`. Esa misma condición pasa a ser la regla del aviso (C-011, C-014). Las demás formas de no entrar (٣, invisibles, tilde suelta, tilde sobre algo que no es letra, el 101) son otras ramas y siguen en silencio. Así no existen dos versiones de la regla: el coder extrae la condición a una función privada (p. ej. `isForeignLetter(plain)`) y la usan las dos, `keepAllowed` y la nueva `hasForeignLetter`.

**2) El borrado vive en `applyInput` (P-2).** `applyInput` calcula ya la parte nueva (`added`). Justo después de calcularla, y **antes** de filtrar y recortar a 100, si `hasForeignLetter(added)` devuelve `{ text: "", cursor: 0, notice: true }`. Como ese texto es distinto del campo, `filterChange` de `main.ts` ya hace lo demás sin cambios: reescribe el campo, pone el cursor en 0, marca el historial como viejo (`isHistoryStale`, DT-003) y repinta la capa y los conteos. Por ir antes del recorte, la letra de otro idioma en el carácter 101 o en la parte de un pegado que no cabría también da aviso (CA-46).

**3) La selección completa (P-3).** `applyChange` de `main.ts` trata un pegado sobre una selección. Si lo que queda fuera de la selección está vacío (se seleccionó todo), hoy confunde "se borró todo" con "no entró nada" y devuelve el texto de antes (rechazo silencioso). Con `notice` el resultado se devuelve tal cual.

**4) El aviso: una región de anuncio que siempre existe (P-4).**
- En `index.html`, dentro de `.field-box` y después de la capa de colores: `<p class="notice" data-testid="notice" role="status" aria-atomic="true"></p>`. Vacía desde el inicio, como pide MDN ("la forma más confiable de que se registre una región de anuncio es incluirla en el HTML inicial, vacía").
- **Sin `display: none`** (lo advierte el designer, F-006 §5.8): vacía no dibuja nada porque el recuadro (relleno, borde y fondo) solo se aplica con `.notice:not(:empty)`. Así la región está siempre en el árbol de accesibilidad.
- `position: absolute` con `top: calc(100% + var(--space-3))`, `left: 0` y `right: 0` dentro de `.field-box`, que ya es `position: relative`: queda pegada 12 px debajo del campo, encima de la primera fila de fichas, **no ocupa alto** y baja sola si el campo crece (F-006 §5.1).
- **Mostrar** = `region.replaceChildren(document.createTextNode(NOTICE_TEXT))`; **quitar** = `region.replaceChildren()`. Nunca `innerHTML`.
- **Otra letra de otro idioma con el aviso a la vista** (CA-40): se vuelve a llamar a "mostrar". Cambia el nodo de texto por uno nuevo **en el mismo instante**, sin pasar por vacío: la región tiene un cambio (el lector lo vuelve a decir) y en pantalla no hay parpadeo. La maqueta vacía la región y la vuelve a llenar en el cuadro siguiente: eso deja un cuadro sin recuadro, así que **no** se copia (riesgo R-2).

**5) El tiempo (P-5).** `src/notice.ts` guarda el temporizador: "mostrar" cancela el anterior (`clearTimeout`) y arranca uno nuevo de `NOTICE_DURATION_MS = 5000` (A-002) que llama a "quitar". Escribir letras del español no toca el aviso.

**6) Cómo se mide el tiempo sin esperar 5 s (L-076).** Playwright trae un **reloj simulado** (`page.clock`). La prueba lo instala **antes** de abrir la página, lo pausa y lo adelanta a mano con `runFor`, que dispara los temporizadores de la página. Ninguna prueba espera 5 s reales. Verificado en Context7 (`/microsoft/playwright/v1.64.1`, `docs/src/clock.md`):
```ts
await page.clock.install({ time: new Date("2026-01-01T08:00:00") });
await page.goto("/");
await page.clock.pauseAt(new Date("2026-01-01T08:00:01"));
// …escribir "ç"…
await page.clock.runFor(4500); // el aviso sigue
await page.clock.runFor(1000); // el aviso se fue
```
- Con el reloj pausado tampoco corre `requestAnimationFrame`: una prueba con reloj **no** espera cuadros de animación (algunas capturas lo hacen hoy, `captures.spec.ts:197-200`).
- Solo las pruebas que miden el tiempo o encadenan muchas acciones con el aviso a la vista usan el reloj (ayuda `openAppPaused`, §5.3). Las demás leen el aviso justo después de la acción, mucho antes de 5 s.

**7) El tamaño exacto (P-6).** El token nuevo `--size-card-min-height: 104px` va en `:root`. Lo usan `.count` (hoy `min-height: 104px`, sin cambiar su alto) y `.notice:not(:empty)` (F-006 §5.9).

**8) Volver atrás (P-7).** El manejador de `pageshow`, que hoy vacía el campo (D-017), también quita el aviso y cancela su temporizador. Si Safari restaura la página de su memoria (bfcache), sin esto volvería el mensaje con su temporizador detenido.

**Verificado en Context7 (2026-11-30):**
- `page.clock.install`, `pauseAt`, `runFor` y `fastForward`: `/microsoft/playwright/v1.64.1` (la versión instalada).
- Regiones de anuncio: crear la región vacía en el HTML inicial, `aria-atomic`, `role="status"` = `aria-live="polite"`; "el comportamiento varía entre navegadores y lectores": `/mdn/content`, guía *ARIA live regions*.
- **No verificado:** si VoiceOver del iPhone repite un texto **idéntico** cuando se cambia su nodo. Lo dice la comprobación temprana del lote 2 (§2.5, punto 4) y TC-099 (riesgo R-2).

### 2.4 Mutación (L-081)
- `hasForeignLetter` va en `src/inputFilter.ts`, que **ya** está en la mutación (D-020). No hay que cambiar `stryker.config.json`.
- `src/notice.ts` (nuevo) **no** entra en la mutación: no tiene reglas del conteo, solo el texto, el temporizador y dos cambios del DOM; Stryker corre solo Vitest y ese archivo se prueba con E2E. Aprobado por el usuario el 2026-11-30, con el plan.
- DT-024 (`src/coloredText.ts` fuera de la mutación) no se dispara: esta slice no toca la composición en `coloredText.ts`.

### 2.5 Lo que debe hacer el usuario a mano
| Cuándo | Qué | Tiempo aprox. |
|---|---|---|
| Antes de empezar | Aprobar el plan y responder las preguntas del reporte del planner | 5 min |
| **Al cerrar el lote 1** (comprobación temprana, L-017) | En la preview del lote 1, en su iPhone con Safari: (1) escribir `casa`, mantener la tecla "c" y elegir "ç". ¿Se borra todo, quedan los 4 en 0 y el teclado sigue abierto? ¿La "ç" **no** vuelve a aparecer al escribir la siguiente letra? (2) Escribir `pe`, mantener la "e" y elegir "è": ¿se borra todo? (3) Copiar `façade` en Notas y pegarlo: ¿queda vacío? Todavía **no** hay mensaje: es lo esperado. Una foto por punto | 5 min |
| **Al cerrar el lote 2** (comprobación temprana) | En la preview del lote 2: (1) `casa` + "ç": ¿se ve el mensaje completo debajo del campo, con el teclado abierto? Foto. (2) Contar en voz alta: ¿se va solo a los 5 s más o menos? (3) Con el mensaje a la vista, escribir `sol`: ¿entra y se pinta? (4) Con VoiceOver encendido: `casa` + "ç" → ¿lo dice una vez, con la carita al final? Luego, antes de que se vaya, otra "ç" → ¿lo **vuelve** a decir? | 10 min |
| Lote 3, P-9 | La lista completa de TC-099 (§3, P-9), en claro y en oscuro, con fotos | 20 min |
| Al final | Aceptar la preview (commit exacto) y el mensaje de fusión (playbook §5) | — |

Las comprobaciones tempranas no detienen el lote siguiente (como en VS-003, cambio del usuario del 2026-11-30): si muestran un problema, se corrige en un mini-lote empezando por el diagnóstico (L-082).

---

## 3. Pasos

### Convenciones para todos los pasos
- **Iguales a las de VS-003** (plan VS-003 §3):
  - "escribir" = `pressSequentially`;
  - "pegar" = `page.keyboard.insertText`;
  - caracteres especiales con su código `\u{…}`, en pruebas y en la app (L-009, L-018);
  - las pruebas de **control** (pasan en el rojo a propósito) se marcan así en el reporte del tester, y el tester demuestra que muerden (L-045).
- **Archivos nuevos del tester:**
  - `tests/unit/notice.test.ts` (unitarias de aceptación de TC-085, sobre `hasForeignLetter` y `applyInput`; el nombre usa el término del glosario `notice`);
  - `tests/e2e/notice.spec.ts` (E2E de F-006).

  `notice.spec.ts` corre en el proyecto `iphone` sin cambiar `playwright.config.ts`: no coincide con `published` ni con `captures`.
- **Archivos nuevos del coder:** `src/notice.ts` (P-4). Las unitarias de TDD de la regla van en `src/inputFilter.test.ts`, que ya existe.
- **Capturas por lote:** el tester actualiza `tests/e2e/captures.spec.ts` con los estados del diseño de F-006 vigentes en el lote (§4). El coder lo corre en su cierre con `npx playwright test --project=captures --output=_project/slices/VS-004/evidence/capturas/lote-N`.
- **Lecciones de pruebas que aplican a todos los pasos de pantalla:**
  - **L-076:** un rojo local **por tiempo agotado** en la corrida completa se confirma con `--workers=1` o en la CI antes de investigar. Por eso el aviso se mide con el reloj simulado y nunca con esperas reales.
  - **L-042:** el texto visible de toda la pantalla y la comprobación "sin aviso" viven en **una** función compartida (§5.3); ningún archivo los copia.
  - **L-035:** el rojo se comprueba leyendo la aserción que falla. **L-019:** con muchos rojos, correr por grupos con `--grep`.
  - **L-010 / L-044:** en Windows y en la CI la letra no es SF Pro. Cuántas líneas ocupa el mensaje depende de la letra: ninguna prueba fija 3 líneas; se prueba el alto mínimo y que nada se corte.
  - **L-051:** los estilos fijos del aviso se leen juntos, en una sola evaluación.
- **El coder no escribe E2E** que repitan las del tester.
- **Pruebas que pasan antes de existir el código (PI-5):** en P-3, P-6 y P-7 varias pruebas **ya pasan** con lo de pasos anteriores, porque todo cambio del campo pasa por `applyInput` y `filterChange`. Se escriben primero igual, como control, y cada paso dice cuál es su rojo de verdad.

---

### P-1 — Qué letra pide aviso (esbozo 1)
- **Feature:** F-006 · **Casos:** TC-085. Atiende la parte (a) de DT-011 ("casa" + U+0D4E + "a" → aviso). La parte (b) (un carácter invisible delante de una tecla de número) pide una regla nueva y **no** entra en esta slice: pasa al próximo lote de mantenimiento (decisión del usuario, 2026-11-30, L-057). El Manager actualiza la fila de DT-011 en `tech-debt.md`.
- **Capa:** lógica de las reglas.
- **Qué es, en sencillo:** la app aprende a responder "¿esto trae una letra de otro idioma?" con la **misma** regla que hoy usa para no dejarla entrar. En pantalla no cambia nada todavía.
- **Archivos:**
  - `src/inputFilter.ts`: nueva `export function hasForeignLetter(text: string): boolean` (§5.2). La condición "es letra y no es exactamente una del español" sale de `keepAllowed` a una función privada que usan las dos. `keepAllowed`, `filterGrapheme`, `applyInput` y las expresiones regulares no cambian de comportamiento.
  - `src/inputFilter.test.ts` (coder, TDD).
- **Prueba que va primero:** la de aceptación del tester, `tests/unit/notice.test.ts`, con la tabla completa de §5.2 (TC-085): cada fila llama `hasForeignLetter` con **un** carácter y compara `true` / `false`. Más 3 textos mezclados (`"fa\u{00E7}ade"` → `true`; `"\u{00A1}Hola, 2026! \u{1F600}"` → `false`; `""` → `false`).
  - **Rojo:** falla porque `hasForeignLetter` no existe. Es un solo error de importación: el tester muestra el rojo de cada fila con la corrida temporal de L-062 (una constante `undefined` tipada) y la retira.
  - **Control:** todas las unitarias de hoy siguen en verde **sin tocarlas** (`applyInput` no cambia en este paso).
- **Lecciones:** L-009 / L-018 (caracteres por su código), L-023 (un carácter se juzga por lo que es en total), L-024 (sin la bandera `i`), L-030 (un carácter Prepend delante: `\u{0D4E}` y `\u{0600}`), L-062.
- **Terminado cuando:**
  - `npm run test:unit` en verde: lo nuevo y todo lo de antes sin cambios;
  - `git diff -- src/inputFilter.ts` no cambia el contenido de `SPANISH_LETTER`, `LETTER`, `INVISIBLE`, `NUMBER_KEY`, `EMOJI_START` ni `STUCK_TO_EMOJI`;
  - `npm run test:e2e` completo en verde (la pantalla no cambió).

### P-2 — Escribir una letra de otro idioma borra todo (esbozo 2)
- **Feature:** F-006 · **Casos:** TC-087, TC-086 (sin la parte del mensaje, que llega en P-4), TC-095 (la parte de escribir "ç").
- **Capa:** lógica + pantalla (comportamiento al escribir).
- **Qué es, en sencillo:** cuando llega una letra de otro idioma, la app borra **todo** el texto (también lo de antes y lo de después del cursor), los 4 grupos quedan en 0 y no queda ninguna letra pintada. El cursor queda en el campo vacío y el teclado no se cierra.
- **Archivos:**
  - `src/inputFilter.ts`:
    - `InputResult` pasa a `{ text: string; cursor: number; notice?: true }`;
    - en `applyInput`, justo después de calcular `added` y **antes** de filtrar y recortar: si `hasForeignLetter(added)`, devuelve `{ text: "", cursor: 0, notice: true }` (§2.3, punto 2).
  - `src/inputFilter.test.ts` (coder): sus casos de hoy con letras de otro idioma (`:34-39`, `:128` salvo "٣", `:157-173`, `:244`) pasan a esperar `{ text: "", cursor: 0, notice: true }`.
  - `src/main.ts`: **sin cambios** en este paso. `filterChange` ya reescribe el campo cuando el texto aceptado es distinto.
- **Prueba que va primero:** la de aceptación del tester.
  - **Unitarias** (`tests/unit/notice.test.ts`): los casos de `applyInput` de §5.2 (borrar al final, en medio y al principio; campo vacío; 101; silencios iguales, con `toStrictEqual` para comprobar que **no** traen `notice`).
  - **Ayuda nueva** en `tests/e2e/field-helpers.ts`: `expectCleared(app, what)` (§5.3). En este paso comprueba campo vacío, cursor en 0, `0/0/0/0`, capa de colores vacía (`readPainted` = `""` y `textContent` = `""`) y campo con foco. **En P-4 la misma función suma "y el aviso a la vista"**, y así todas las pruebas de P-2 y P-3 pasan a exigirlo sin tocarlas (L-042).
  - **`tests/e2e/notice.spec.ts`:**
    - **TC-086 (sin mensaje):** con `casa` escrita y pintada, escribir `"\u{00E7}"` → `expectCleared`. Luego escribir `sol` sin tocar nada más → `sol`, `1/2/0/0`, pintado `CVC` (el foco siguió en el campo).
    - **TC-087:** con `casa`, escribir de a una (empezando de nuevo cada vez con `casa`) `à â ö ß α ж`, sus mayúsculas (`À Â Ö Α Ж`; `ß` no tiene mayúscula de una pieza), `"\u{FF21}"` (Ａ) y `"\u{017F}"` (ſ), con el cursor al final, en medio (posición 2) y al principio (0) → cada vez `expectCleared`. En el campo vacío, escribir `"\u{00E7}"` → `expectCleared`.
    - **TC-095 (escribir):** en una página recién abierta (historial del navegador **vivo**, L-072) escribir `casa` y luego `"\u{00E7}"` → vacío. Deshacer y rehacer con atajo (`Meta+z`, `Meta+Shift+z`) y con orden de edición (`document.execCommand("undo")` / `"redo"`), una y tres veces: después de cada paso, el campo nunca tiene `ç`, ningún texto se repite, y conteos y `readPainted` cuadran con el texto del campo.
  - **Pruebas viejas que se reescriben en este paso** (las de "escribir", §7): `foreign-letters.spec.ts:35-48`, `:50-60`, `:62-72`, `:74-88`; `round1.spec.ts:144-203` (la parte de "ç" escrita, junto con TC-095); `colored-text.spec.ts:620-652` (la parte de "ç" escrita); `group-look.spec.ts:344-357`. Pasan a `expectCleared`.
  - **Rojo de verdad:** TC-086, TC-087, TC-095 y las unitarias de `applyInput` fallan porque la letra no entra pero **el resto se queda** (`casa`). **Control:** el control de TC-086 (`sol` entra) y los silencios de las unitarias.
- **Lecciones:** L-025 y L-072 (en un campo que se reescribe, atacar deshacer/rehacer con un caso en que el historial esté vivo), L-031 (deshacer y selección decididos antes), L-075 (un estado intermedio se prueba contra lo que se ve: después del borrado, conteos y pintado se comparan con el texto del campo en la misma lectura).
- **Reglas de carpeta:** ninguna nueva.
- **Terminado cuando:**
  - `notice.spec.ts`, `notice.test.ts` y las pruebas reescritas en verde;
  - `npm run test:unit` y `npm run test:e2e` completos en verde;
  - `git diff -- src/main.ts` vacío.

### P-3 — Pegar o componer una letra de otro idioma borra todo (esbozo 3)
- **Feature:** F-006 · **Casos:** TC-088, TC-089, TC-090, TC-096, TC-097, TC-095 (la parte de pegar "façade").
- **Capa:** pantalla (comportamiento al pegar y componer).
- **Qué es, en sencillo:** lo mismo al pegar (también sobre una parte seleccionada o sobre **todo** el texto seleccionado) y cuando el teclado termina de componer una letra. No entra nada de lo pegado, ni siquiera las letras del español que venían junto a la ajena. Lo que no es letra de otro idioma sigue sin entrar, en silencio.
- **Archivos:**
  - `src/main.ts`, `applyChange`: si el resultado trae `notice`, se devuelve tal cual, también cuando lo que queda fuera de la selección está vacío (§2.3, punto 3). Es **una** condición; nada más cambia.
- **Prueba que va primero:** la de aceptación del tester, en `notice.spec.ts`:
  - **TC-088:**
    - pegar `"fa\u{00E7}ade"` en el campo vacío;
    - pegar `"fa\u{00E7}ade"` en medio de `casa` (cursor en 2);
    - con `casa`, seleccionar `as` (1 a 3) y pegar `"a\u{00E7}"`;
    - con `casa`, **seleccionar todo** (0 a 4) y pegar `"fa\u{00E7}ade"`; lo mismo escribiendo `"\u{00E7}"` sobre todo seleccionado;
    - pegar `"\u{00A1}Ho\u{00E0}la, 2026! \u{00E7}\u{1F468}\u{200D}\u{1F469}\u{200D}\u{1F467}\n\tni\u{00F1}o\u{00DF}"`.

    En todos: `expectCleared`.
  - **TC-089 (silencio, sin cambios de hoy):** con `a1`, pegar `"\u{0663}"` → `expectRejected`; pegar cada invisible suelto (`\u{200B}`, `\u{200D}`, `\u{2060}`, `\u{FEFF}`, `\u{00AD}`, `\u{FE0F}`) → `expectRejected`; con `casa`, pegar `"\u{0301}"` → `expectRejected`; con `e`, pegar `"\u{0300}"` → `expectRejected` (no forma "è", C-015); con `casa`, pegar `" \u{0301}"` → `casa ` con `expectState`; con 100 `a`, escribir `b` → `expectRejected`. Control: escribir `´ ¨ \` ^` → entran como otros (`0/0/0/4`), con `expectState`.
  - **TC-090:** con `casa`, pegar `"e\u{0300}"` → `expectCleared`; en el vacío, pegar `"ca\u{0300}sa"` → `expectCleared`; pegar `"c\u{0327}"` → `expectCleared`. Control: pegar `"a\u{0301}"` y `"n\u{0303}"` → entran como `á` y `ñ` (`expectState`).
  - **TC-096 (composición simulada, como TC-083 de VS-003):** con `casa` (`CVCV`, 2/2/0/0): `compositionstart`; valor `casa\u{00E7}` con `input` `isComposing: true` → en la misma evaluación, pintado `CVCV_`, `2/2/0/0` y campo con `casaç`; `compositionend` con `data: "\u{00E7}"` → en la misma lectura, campo vacío, `0/0/0/0` y capa vacía. Después, un `input` sin `isComposing` (como el que Safari manda tras `compositionend`) no cambia nada. Control: componer `"\u{00FC}"` detrás de `ping` entra como hoy (`CVCCV`, 2/3/0/0).
  - **TC-097:** con 100 `a`, escribir `"\u{00E7}"` → `expectCleared`; con 100 `a`, pegar `"\u{00E7}"` → `expectCleared`; en el vacío, pegar 150 caracteres con `"\u{00E7}"` en la posición 130 → `expectCleared`; con 99 `a`, pegar `"\u{00E7}b"` → `expectCleared`.
  - **TC-095 (pegar):** en una página recién abierta, pegar `"fa\u{00E7}ade"` → vacío; deshacer y rehacer como en P-2 → nunca `ç` ni `faade` repetido, conteos y colores cuadran.
  - **Pruebas viejas que se reescriben en este paso** (las de "pegar", "componer" y "largo", §7). Las que siguen en silencio (`٣`, invisibles, tilde suelta) **no** se tocan.
  - **Rojo de verdad:** "seleccionar todo y pegar o escribir una letra de otro idioma" de TC-088. Hoy deja `casa` (rechazo silencioso). **Control** (ya pasan con P-2, porque todo pasa por `applyInput`): el resto de TC-088, TC-089, TC-090, TC-096, TC-097 y TC-095 (pegar). El tester demuestra que muerden (L-045), p. ej. con un script inyectado antes de cargar la app que envuelve `textField.value` y anota los valores que la app escribe: deben ser exactamente `""`.
- **Lecciones:** L-031 (pegar sobre una selección: la función sin la selección no lo distingue de escribir), L-075, L-009, L-020 (el tope de 100 se prueba en el límite y pasado el límite), L-080 (si alguna prueba fija un defecto aceptado, lo dice el título).
- **Terminado cuando:**
  - `notice.spec.ts`, `notice.test.ts` y todas las pruebas reescritas en verde;
  - `npm run test:unit` y `npm run test:e2e` completos en verde;
  - `git diff -- src/main.ts` solo agrega la condición de `applyChange`;
  - están las capturas del lote 1 (§4) y el Manager pidió las fotos de la comprobación temprana (§2.5). Las fotos no detienen el lote 2.

### P-4 — El mensaje para el niño (esbozo 4)
- **Feature:** F-006 · **Casos:** TC-086 (completo), TC-093.
- **Capa:** pantalla (el aviso, camino feliz).
- **Qué es, en sencillo:** cuando la app borra todo, aparece el mensaje con el texto aprobado, en claro y en oscuro, debajo del campo y encima de Vocales y Consonantes. El lector de pantalla lo dice una vez. El campo sigue activo. Todavía no se va solo (eso es P-5).
- **Archivos:**
  - `index.html`: dentro de `.field-box`, después de `colored-text`: `<p class="notice" data-testid="notice" role="status" aria-atomic="true"></p>`.
  - `src/notice.ts` (nuevo): el texto exacto (constante **no** exportada, L-058; el emoji como `\u{1F60A}`, L-018), `showNotice(region)` y `hideNotice(region)` (§5.2).
  - `src/main.ts`: toma la región (`.notice`) y, en `filterChange`, **después** de `refreshScreen`, llama `showNotice` si el resultado trae `notice`. Nada más cambia.
  - `src/styles.css`, bajo un comentario `/* Notice */` después de `/* TextField */`: `.notice` (posición, letra y color) y `.notice:not(:empty)` (recuadro), con los valores de §5.1, **sin** `min-height` (llega en P-6).
- **Prueba que va primero:** la de aceptación del tester.
  - **Cambios a ayudas compartidas** (van antes, en el trabajo A del tester):
    - `expectNoNotice` (`field-helpers.ts:137-145`): la región `notice` existe siempre. Pasa a comprobar que **hay exactamente una** región de anuncio en la página (`NOTICES`), que es `[data-testid="notice"]`, y que su texto es `""`. El texto visible esperado no cambia (la región vacía no aporta texto). El conteo de controles (1) y los diálogos (0) no cambian.
    - `screen.spec.ts:76-78` (TC-001) y `typing.spec.ts:202-206` (TC-027) cuentan hoy por su cuenta las regiones de anuncio (0) y fallarían. Dejan de copiar esa comprobación y usan la de `field-helpers.ts` (L-042). `typing.spec.ts` conserva `[role="listbox"]` y `datalist` en 0.
    - `expectCleared` suma `expectNoticeShown` (§5.3): desde aquí, toda prueba de P-2 y P-3 exige también el mensaje.
    - Ayudas nuevas: `expectNoticeShown`, `readNotice`, `openAppPaused` (§5.3).
  - **`notice.spec.ts`:**
    - **TC-086 completo:** con `casa`, escribir `"\u{00E7}"` → `expectCleared` (ya con el aviso): el texto de `notice` es **exactamente** el de §5.1. El texto visible de la página es el de "con aviso" (§5.1). En claro y en oscuro, el aviso tiene los estilos de §5.1, leídos juntos (L-051), y el contraste de su letra sobre su fondo es ≥ 4,5:1, calculado en la prueba como en TC-052.
    - **TC-093:**
      - (a) después del aviso, `text-field` sigue con foco (`toBeFocused`) y la selección es `[0, 0]`; escribir `sol` sin tocar nada entra en el campo;
      - (b) el árbol accesible de `body` (`ariaSnapshot`) tiene **una** región `status` con el texto exacto del aviso, y ese texto aparece **una** vez en todo el árbol;
      - (c) `notice` no es enfocable (`tabIndex` = -1 y no está en el orden de tabulación) y la página sigue con **un** control (`input, textarea, select, button` = 1);
      - (d) sin aviso (al abrir): `expectNoNotice` (la región existe y está vacía);
      - (e) **un solo aviso:** con el aviso a la vista, otra `"\u{00E7}"` deja **una** región `notice` con el texto una vez. Un `MutationObserver` instalado antes de la segunda letra registra que la región **cambió** (hubo al menos una mutación de hijos: el lector puede volver a decirlo) y que **nunca** quedó vacía entre medias (sin parpadeo, L-078).
  - **Rojo de verdad:** TC-086 y TC-093 (a, b, e) fallan porque no existe `notice`. Además, **todas** las pruebas de P-2 y P-3 que usan `expectCleared` fallan con "falta el aviso" (es el rojo buscado: el borrado ya estaba, faltaba el mensaje). **Control:** TC-093 (c) y (d), y las pruebas que usan `expectNoNotice`, que con la ayuda nueva deben fallar si la región **no** existe y pasar cuando existe vacía. Esto se verifica en el rojo: antes del coder, `expectNoNotice` falla en todas por "no hay región". Es esperado, y el tester lo dice en su reporte.
- **Lecciones:** L-042 (una sola función para "sin aviso" y para el texto de la pantalla), L-045 (el tester inyecta la región y el CSS del plan y deben pasar; los daña, p. ej. con `display: none` en la región o con otro texto, y deben fallar), L-066 (correr contra una implementación de referencia inyectada y retirada), L-061 (revisar el color de lo que el sistema pone encima: el recuadro tapa las fichas, no el campo), L-078.
- **Reglas de carpeta:** el `data-testid` del aviso es `notice`, **no** empieza por `count-` (si no, lo tomaría `looks`, `[data-testid^="count-"]`). La región está **fuera** de la lista `<dl>` de las fichas (no cambia TC-061 ni el árbol de `count-grid`, `group-look.spec.ts:426`).
- **Terminado cuando:**
  - `notice.spec.ts` en verde;
  - `npm run test:e2e` completo en verde;
  - `git diff -- src/main.ts` solo agrega la región y la llamada a `showNotice`;
  - están las capturas del lote 2.

### P-5 — El mensaje se va solo (esbozo 5)
- **Feature:** F-006 · **Casos:** TC-091, TC-092.
- **Capa:** pantalla (comportamiento en el tiempo).
- **Qué es, en sencillo:** el mensaje se queda 5 segundos y se va solo, sin botón. Si el niño sigue escribiendo letras del español, entran y el mensaje sigue hasta cumplir su tiempo. Si llega otra letra de otro idioma, se borra todo de nuevo y los 5 segundos empiezan otra vez.
- **Archivos:** `src/notice.ts`: `NOTICE_DURATION_MS = 5000` (A-002, no exportada) y el temporizador (§2.3, punto 5).
- **Prueba que va primero:** la de aceptación del tester, en `notice.spec.ts`, con `openAppPaused` (§2.3, punto 6):
  - **TC-091:** con `casa`, escribir `"\u{00E7}"`; `runFor(4500)` → aviso a la vista con su texto; `runFor(1000)` → `notice` vacía y `expectNoNotice`. No hay botón ni control nuevo en ningún momento (un solo control). Después, el texto visible es el de la app vacía y `count-grid` tiene la misma caja que en una página recién abierta (±0,5 px).
  - **TC-092:** con `casa` + `"\u{00E7}"`; `runFor(3000)`; escribir `sol` → `sol`, pintado `CVC`, `1/2/0/0`, aviso a la vista; escribir `"\u{00E7}"` → `expectCleared`, **una** región con el texto una vez; `runFor(4500)` → el aviso **sigue** (son 7,5 s desde la primera letra); `runFor(1000)` → se fue. Variante: escribir `sol` con el aviso a la vista y `runFor(2500)` → el aviso se fue a los 5 s de la **primera** letra, y `sol` sigue con sus colores y conteos (escribir no reinicia el tiempo).
  - **Rojo de verdad:** TC-091 (el aviso nunca se va) y TC-092 (no se va, o no reinicia). **Control:** la parte "escribir `sol` con el aviso a la vista" de TC-092, que ya pasa con P-4.
- **Lecciones:** L-076 (nada de esperas reales), L-075 (lo que se lee a los 4,5 s cuadra con lo que se ve), L-080.
- **Terminado cuando:** `notice.spec.ts` en verde, `npm run test:e2e` completo en verde y las capturas del lote 2 incluyen el estado 6 (después de que se va).

### P-6 — El aviso con el teclado abierto y a 320 px (esbozo 6)
- **Feature:** F-006 · **Casos:** TC-098 y la prueba del **cambio de modo con el aviso a la vista** (borde de `VS-004.md` §6, que entra en esta slice: decisión del usuario, 2026-11-30).
- **Capa:** pantalla (disposición).
- **Qué es, en sencillo:** el mensaje tapa **justo** la primera fila de fichas (al menos su alto), se ve completo con el teclado abierto y a 320 px, y al irse la pantalla queda exactamente como estaba. Si el celular cambia de claro a oscuro mientras el mensaje está a la vista, el mensaje cambia de colores junto con todo lo demás.
- **Archivos:** `src/styles.css`:
  - `--size-card-min-height: 104px` en `:root`, junto a `--size-group-image`;
  - `.count { min-height: var(--size-card-min-height); }` (reemplaza `104px`, el alto no cambia);
  - `.notice:not(:empty) { min-height: var(--size-card-min-height); }`.
- **Prueba que va primero:** la de aceptación del tester, en `notice.spec.ts`, con `openAppPaused`:
  - **Tamaño y lugar** (a 390 × 844 y 320 × 568, claro y oscuro): con el aviso a la vista,
    - `min-height` calculado de `notice` = `104px` y de `count-card-vowel` = `104px` (leídos juntos, L-051);
    - la parte de arriba de `notice` = la de abajo de `text-field` + 12 (±1 px); sus bordes izquierdo y derecho = los de `count-grid` (±0,5 px);
    - la parte de abajo de `notice` ≥ la de abajo de `count-card-vowel` y de `count-card-consonant` (tapa la fila completa);
    - `count-card-digit` y `count-card-other` tienen **la misma caja** que sin aviso (±0,5 px): el aviso no empujó nada;
    - nada se corta: `scrollWidth` ≤ `clientWidth` y `scrollHeight` ≤ `clientHeight` en `notice`, y la página no tiene desplazamiento horizontal.
  - **Con el teclado abierto** (aproximación de VS-002, viewport 390 × 427, `KEYBOARD_LIMIT = 417`): con el campo con foco y el aviso a la vista, la parte de abajo de `notice` y la de `text-field` quedan ≤ 417. Lo mismo con el campo en 3 líneas, armadas con saltos de línea (`a\nb\nc`, L-052) escritos con el aviso a la vista: el aviso baja con el campo, sigue 12 px debajo y ≤ 417.
  - **Después de que se va** (`runFor(5000)`): el campo vacío mide de 80 a 85 px de alto y la caja de `count-grid` y de cada ficha es la misma que en una página recién abierta (±0,5 px).
  - **Red y datos:** todas las peticiones van al origen de la app, ninguna lleva `casa` ni `ç`, y `expectNothingStored`.
  - **Cambio de modo con el aviso a la vista** (control, 0 líneas de app; decisión del usuario, 2026-11-30):
    - abrir en claro con `openAppPaused`, escribir `casa` + `"\u{00E7}"` y dejar una marca en `window` (`markDocument`), para comprobar que no se recargó;
    - `page.emulateMedia({ colorScheme: "dark" })`, **sin recargar** y **sin** adelantar el reloj → el aviso sigue a la vista con su texto exacto, y su letra, fondo y borde toman los colores oscuros de §5.1, leídos juntos (L-051). Campo vacío, selección `[0, 0]`, `0/0/0/0` y capa vacía, iguales que antes. Caja de `notice` igual (±0,5 px). La marca de `window` sigue ahí (`expectSameDocument`);
    - volver a claro y comprobar lo mismo con los colores claros;
    - después, `runFor(5000)` → el aviso se fue (`expectNoNotice`).

    **No** se usa `changeMode` de `field-helpers.ts` tal cual, porque termina con `expectNoNotice`, y aquí el aviso está a la vista. El tester usa sus piezas (`expectModeLooks`, `expectSameDocument`) o le agrega un parámetro. No copia el código (L-042).
  - **Rojo de verdad:** el `min-height` de `notice` (hoy sin alto mínimo). Según la letra de la máquina, el recuadro puede no llegar al borde de abajo de la primera fila. **Control:** el resto (lugar, teclado, 320, después de que se va, red y cambio de modo), que ya pasa con P-4 porque el aviso va en `position: absolute` y solo usa tokens. El tester demuestra que el cambio de modo muerde (L-045): inyecta un CSS que fija el borde de `.notice` a un color fijo, y la prueba debe fallar al pasar a oscuro.
- **Lecciones:** L-010 / L-044 / L-068 (las medidas que dependen de la letra se calculan con los estilos medidos en la misma prueba y se corren en la CI antes de dar el verde por bueno), L-047 (también a 360 px, el ancho más angosto del tramo sin `@media`: mismo chequeo de "nada se corta"), L-052, L-060 (el alto vuelve al del campo vacío).
- **Terminado cuando:** `notice.spec.ts` en verde, `npm run test:e2e` completo en verde (incluidas `didactic-screen.spec.ts:297-460` y `screen.spec.ts:180-228` sin cambios) y las capturas del lote 3.

### P-7 — Volver atrás, recargar y deshacer con el aviso (esbozo 7)
- **Feature:** F-006 · **Casos:** TC-094, TC-095 (con el aviso a la vista).
- **Capa:** pantalla (límites).
- **Qué es, en sencillo:** si se recarga o se vuelve atrás con el mensaje a la vista, la app queda como al abrir, sin mensaje. Deshacer y rehacer nunca traen la letra de otro idioma ni hacen aparecer otro aviso.
- **Archivos:** `src/main.ts`: el manejador de `pageshow` llama también `hideNotice` (§2.3, punto 8).
- **Prueba que va primero:** la de aceptación del tester, en `notice.spec.ts`, con `openAppPaused`:
  - **TC-094:**
    - con el aviso a la vista, recargar → campo vacío, capa vacía, `0/0/0/0` y `expectNoNotice`;
    - escribir `casa`, escribir `"\u{00E7}"`, ir a `about:blank` y volver con `page.goBack()` → lo mismo;
    - **restaurada de la memoria del navegador:** con el aviso a la vista, disparar en la página `new PageTransitionEvent("pageshow", { persisted: true })` → lo mismo, y `runFor(6000)` no cambia nada (el temporizador viejo no hace aparecer ni quitar nada).
  - **TC-095 (con el aviso a la vista):** después de cada deshacer y rehacer de P-2 y P-3, además: el aviso no se duplica y no aparece un aviso nuevo por deshacer (la región tiene el texto una vez o está vacía, nunca dos veces; el `MutationObserver` no registra una mutación por el deshacer).
  - **Rojo de verdad:** el `pageshow` con `persisted: true` (el mensaje se queda). **Control:** recargar, `goBack` (WebKit de Playwright puede cargar la página de nuevo, sin memoria) y TC-095.
- **Lecciones:** L-025, L-072, L-060.
- **Terminado cuando:** `notice.spec.ts`, `round1.spec.ts` y `colored-text.spec.ts` en verde, y `npm run test:e2e` completo en verde.

### P-8 — Prueba de punta a punta en la versión publicada (esbozo 8)
- **Feature:** F-006 · **Casos:** TC-086, TC-091, TC-093 y TC-098 (red) sobre la versión publicada. Siguen las de VS-001 a VS-003.
- **Capa:** prueba de punta a punta. Sin código de la app.
- **Qué es, en sencillo:** se repite el recorrido en la dirección publicada de verdad: abrir, escribir `casa`, escribir `ç`, ver el mensaje, el campo vacío y 0/0/0/0, esperar a que se vaya (con el reloj simulado) y escribir de nuevo.
- **Archivos:** el tester amplía `tests/e2e/published.spec.ts`:
  - `EVIDENCE` (`:59`) pasa a `"_project/slices/VS-004/evidence/published"`;
  - **TC-086 publicada:** con el reloj instalado y pausado antes de `goto`, `casa` + `"\u{00E7}"` → `expectCleared` con el aviso; estilos del aviso en claro (L-055: el CSS publicado lo reescribe Vite); captura `tc-086-aviso-claro.png`; en oscuro, `tc-086-aviso-oscuro.png`;
  - **TC-091 publicada:** `runFor(4500)` → sigue; `runFor(1000)` → se fue; escribir `sol` → `1/2/0/0`;
  - **TC-093 publicada:** una región `status` con el texto una vez, el campo con foco;
  - **TC-098 publicada (red):** peticiones al origen, ninguna con el texto, `expectNothingStored`.
- **Prueba que va primero:** el Manager corre `published.spec.ts` contra la preview **del último commit del lote 1** (borra, pero sin mensaje). TC-086 y TC-091 deben fallar porque falta el aviso (L-021). Las capturas de ese rojo **se borran** (L-050). Después se corre contra la preview del **commit que se va a aceptar** y debe dar verde. La dirección de cada preview sale de `vercel ls contapp -m githubCommitSha=<sha completo>` (L-026).
- **Lecciones:** L-021, L-026, L-050, L-048 / L-054 (barra de Vercel), L-006, L-055.
- **Terminado cuando:**
  - `published.spec.ts` en verde sobre la preview del commit a aceptar;
  - las capturas en `_project/slices/VS-004/evidence/published/`;
  - `_project/slices/VS-003/evidence/published/` sin cambios (`git status` lo muestra).

### P-9 — Comprobación en el iPhone del usuario (esbozo 9)
- **Feature:** F-006 · **Casos:** TC-099 (manual), y la parte real de TC-093 (VoiceOver) y TC-096 (teclado real).
- **Capa:** prueba manual en el dispositivo.
- **Qué es, en sencillo:** usted abre la preview en su iPhone y hace una sola lista (L-017), con foto de cada punto. Es lo único que confirma de verdad el teclado real, VoiceOver y si un niño lo entiende.
- **Archivos:** el Manager anota el resultado en `_project/slices/VS-004/evidence/iphone-manual.md` y guarda las fotos en `_project/slices/VS-004/evidence/` con nombres `p9-<punto>-<modo>.jpg`.
- **Configuración de referencia** (D-009, F-003 §2): Safari con la barra de dirección abajo, teclado de letras en español, corrector y sugerencias apagados, y la preview del commit a aceptar. El Manager da la dirección exacta (L-056).
- **Lista** (criterio escrito antes, PI-5). Cada punto en **claro y en oscuro**, con foto y respuesta sí / no:
  1. **Mantener la "c":** escribir `casa`, mantener la tecla "c" y elegir "ç". ¿Se borra todo, quedan los 4 en 0, aparece el mensaje y el teclado **sigue abierto** con el cursor en el campo?
  2. **Mantener la "e":** escribir `pe`, mantener la "e" y elegir "è". ¿Lo mismo?
  3. **Pegar desde Notas:** copiar `façade` en Notas y pegarlo en el campo. ¿Lo mismo?
  4. **Tiempo:** contar en voz alta desde que aparece. ¿Se va solo a los 5 s más o menos, sin tocar nada?
  5. **Seguir escribiendo:** con el mensaje a la vista, escribir `sol`. ¿Entra, se pinta y se cuenta (1 / 2 / 0 / 0) mientras el mensaje sigue? Luego otra "ç": ¿se borra de nuevo, un solo mensaje, sin parpadeo?
  6. **Teclado abierto:** con el mensaje a la vista y el teclado abierto, ¿se ven completos el mensaje y la línea donde escribe? ¿Se ven Números y Otros en 0?
  7. **VoiceOver:** encenderlo, escribir `casa` + "ç". ¿Dice el mensaje una vez, con la carita al final? Otra "ç" antes de que se vaya: ¿lo dice otra vez?
  8. **Un niño:** ¿el mensaje se lee bien y un niño lo entendería? (lo responde usted, experto del dominio).
- **Terminado cuando:** los puntos 1 a 8 tienen resultado y foto en los dos modos (el 7 solo en uno).
  - Si fallan 1, 2, 3, 4, 5 o 6, es bloqueante: vuelve como mini-lote en el lote 3, con la foto como evidencia del rojo y diagnóstico primero (L-082).
  - Si falla solo la segunda parte del 7 (no repite el mensaje), se aplica la alternativa de R-2 en un mini-lote, si el usuario lo aprueba.
  - Si falla 8, se habla con el usuario antes de seguir (cambio de texto = cambio de diseño).

---

## 4. Lotes

| Lote | Pasos | Tester (trabajo A, antes del coder) | Coder | Capturas que escribe el tester → el coder las corre a `evidence/capturas/lote-N/` | E2E que el coder corre en su cierre (además de `npm run check` y `npm run test:unit`) | Riesgo |
|---|---|---|---|---|---|---|
| **1** | P-1, P-2, P-3 | `tests/unit/notice.test.ts` (TC-085 y casos de `applyInput`); `expectCleared` en `field-helpers.ts`; `notice.spec.ts` (TC-086 sin mensaje, TC-087 a TC-090, TC-095, TC-096, TC-097); reescritura de las pruebas viejas de §7 marcadas "lote 1"; `captures.spec.ts`: se **quitan** los estados 7 y 7b de VS-003 (`:180-188`, `:205-214`) porque muestran un comportamiento que ya no existe | `feat(P-1)`: `hasForeignLetter`; `feat(P-2)`: borrar todo en `applyInput`; `feat(P-3)`: selección completa en `applyChange` | Los estados vigentes de VS-003 (1 a 6 y 8), sin el 7 | `npm run test:e2e` completo (casi todas las E2E pasan por el filtro) | **Alto (2)** |
| **2** | P-4, P-5 | `expectNoNotice` con la región siempre presente; `screen.spec.ts:76-78` y `typing.spec.ts:202-206` usan la función compartida; `expectCleared` + `expectNoticeShown`; ayudas `readNotice`, `openAppPaused`; `notice.spec.ts` (+ TC-086 completo, TC-093, TC-091, TC-092); `captures.spec.ts` con los estados 1 a 6 de F-006 | `feat(P-4)`: región, `src/notice.ts`, CSS del aviso; `feat(P-5)`: temporizador | Estados 1 (sin aviso), 2 (aviso, teclado abierto: 390 × 427 con foco), 3 (aviso, teclado cerrado), 4 (aviso + `sol`), 5 (otra "ç" con el aviso: `sol` borrado, un aviso) y 6 (después de que se va), a 390 × 844 y 320 × 568, en claro y en oscuro, con el reloj pausado | `npm run test:e2e` completo (`field-helpers.ts` lo usan casi todas) | **Alto (2)** ante la duda; **Normal** si el diff real de `main.ts` solo agrega las llamadas al aviso |
| **3** | P-6, P-7, P-8, P-9 | `notice.spec.ts` (+ TC-098, cambio de modo con el aviso a la vista, TC-094, TC-095 con el aviso); `published.spec.ts` (`EVIDENCE` y TC-086, TC-091, TC-093, TC-098 publicadas); `captures.spec.ts` con los estados 1 a 6 otra vez (ya con el alto mínimo) | `feat(P-6)`: token y alto mínimo; `feat(P-7)`: `pageshow` quita el aviso | Los estados 1 a 6 | `npm run test:e2e` completo. El Manager corre `test:published`: rojo contra la preview del lote 1 y verde contra la del commit a aceptar. El usuario hace P-9 | **Normal** |

- **Tamaño (líneas de app, estimado):**
  - **Lote 1, ~30:** `hasForeignLetter` y la función privada compartida ~18, tipo y retorno en `applyInput` ~5, condición en `applyChange` ~3.
    `Estimación: ~30 líneas · referencia: selección en applyChange, VS-001 P-7, a6f81c6 (+28/−2) y tildes en filterGrapheme, VS-001 P-7, dfb5ba4 (+8/−5)`
  - **Lote 2, ~45:** `index.html` +1; `src/notice.ts` ~22 (texto, mostrar, quitar, temporizador); `src/main.ts` ~4; CSS ~18.
    `Estimación: ~45 líneas · referencia: capa de colores, VS-003 P-3, de855b0 (index.html + CSS + main.ts, +74/−8); el aviso es más chico porque no pinta letra por letra`
  - **Lote 3, ~10:** CSS ~4 (token, `.count`, `.notice`); `pageshow` ~1. P-8 y P-9 no tienen código de app.
    `Estimación: ~10 líneas · referencia: manejador de pageshow, VS-001 P-6, 812bfc8 (+7)`

  Medidas tomadas por el Manager con `git show --shortstat`, solo `src/` e `index.html`, sin pruebas (2026-12-01). Las "Métricas de la slice" de VS-001 a VS-003 (`reports/clasificacion-9c.md`) **todavía no registran** líneas estimadas ni reales: no hay desvío con el que corregir estas estimaciones.

  **No hubo que partir ningún paso.** El lote 1 es el más pesado **para el tester**: reescribe unas 20 pruebas viejas (§7) y escribe las nuevas. El código del coder es poco. Ojo: desde P-2 **también** pegar borra todo (todo pasa por `applyInput`), así que las pruebas viejas de pegar se reescriben en el trabajo A del lote 1, antes del coder, y no en una sesión aparte. Si la sesión pesa, se cierra con lo que esté en verde y con commit, y se sigue en otra (PI-4).
- **Revisión visual del designer (trabajo C):** después de los lotes 2 y 3, con su carpeta de capturas.
- **Comprobación temprana en el iPhone:** al cerrar los lotes 1 y 2 (§2.5). No detienen el lote siguiente.
- **CI:** existe desde VS-001. El Manager sube la rama al cerrar cada lote, y el siguiente no arranca con la CI en rojo. L-044: las medidas del aviso (P-6) se miran en la CI (Linux, otra letra) antes de dar el verde por bueno.

---

## 5. Interfaces públicas (contrato del coder y del tester)

### 5.1 Pantalla — ruta `/` (única)
Lo de VS-001 a VS-003 (plan VS-003 §5.1) **sigue igual**: `app-title`, `text-field` (mismo `<textarea>` y atributos), `colored-text`, `count-grid`, `count-card-<grupo>`, `count-<grupo>`, imágenes, colores, medidas; **un** control (`input, textarea, select, button` = 1); cero `[contenteditable='true']`.

**Nuevo en VS-004:**

| Elemento | Cómo se lee en una prueba | Valor exacto |
|---|---|---|
| Región del aviso | `getByTestId("notice")` | `<p class="notice" data-testid="notice" role="status" aria-atomic="true">`. Hija de `.field-box`, **después** de `colored-text`. **Siempre** está en la página. Es la **única** región de anuncio de la página (`[role="alert"], [role="status"], [role="dialog"], [role="alertdialog"], [aria-live], dialog` = 1). No es enfocable y no es un control |
| Sin aviso | `textContent` de `notice` | `""` (sin hijos). No dibuja nada: alto 0, sin borde, relleno ni fondo (`border-top-width` `0px`, `padding-top` `0px`) |
| Con aviso | `textContent` de `notice` | **Exactamente** `¡Uy! Esa letra es de otro idioma. Escribe tu palabra otra vez 😊`. Letra por letra: signo de admiración que abre `¡` (U+00A1), `Uy!`, espacio normal (U+0020) entre palabras, punto después de `idioma`, espacio normal y el emoji `😊` (U+1F60A) al final, **sin** punto final ni salto de línea. Un solo nodo de texto. 63 caracteres (el emoji cuenta como 1; en JavaScript, `.length` = 64) |
| Texto visible sin aviso | `readVisibleText` (sin la capa) | `Contapp Escribe una palabra o frase Vocales # Consonantes # Números # Otros #` (con `\d+` → `#`, sin cambios) |
| Texto visible con aviso | `readVisibleText` (sin la capa) | `Contapp Escribe una palabra o frase ¡Uy! Esa letra es de otro idioma. Escribe tu palabra otra vez 😊 Vocales # Consonantes # Números # Otros #` |
| Lugar | `getBoundingClientRect` | `position: absolute`. Arriba = abajo de `text-field` + 12 px (±1). Izquierda y derecha = las de `count-grid` (±0,5): 358 px de ancho a 390, 288 px a 320. **No ocupa alto**: con o sin aviso, `count-grid` y las 4 fichas tienen la misma caja (±0,5). Pinta **encima** de la primera fila (`z-index` `1`) |
| Alto | `min-height` calculado (con aviso) | `104px` (`--size-card-min-height`, desde P-6). Si el texto necesita más, crece hacia abajo |
| Letra | estilo calculado (con aviso) | `font-size` `20px` (`18px` a menos de 360 px de ancho), `font-weight` `700`, `line-height` 1,3 × el tamaño (`26px` / `23.4px`), `text-align` `center`, `display` `flex`, `align-items` `center`, `justify-content` `center`, `overflow-wrap` `break-word` |
| Recuadro | estilo calculado (con aviso) | `padding` `8px 12px`, `border` `2px solid`, `border-radius` `20px`, sin `box-shadow`, sin `animation-name` ni `transition` (aparece y se va de una vez) |
| Colores claro | estilo calculado | letra `rgb(17, 34, 17)` (`--color-text`) · fondo `rgb(255, 255, 255)` (`--color-bg`) · borde `rgb(31, 107, 51)` (`--color-primary`) |
| Colores oscuro | estilo calculado | letra `rgb(245, 245, 238)` · fondo `rgb(20, 32, 23)` · borde `rgb(255, 221, 85)` |
| Ficha | `min-height` de `count-card-<grupo>` | `104px`, sin cambios (desde P-6 sale del token) |
| Foco | `document.activeElement` | Sigue siendo `text-field` antes, durante y después del aviso. La app **no** abre ni cierra el teclado y **no** llama `focus()` ni `blur()` |

**Comportamientos con tiempo:**
- El borrado, el pintado, los conteos y el aviso cambian **en el mismo evento** (`input` o `compositionend`): una sola lectura después de la acción los encuentra al día, sin esperas.
- El aviso dura **5 000 ms** (A-002) desde la **última** letra de otro idioma. A los 4 500 ms sigue; a los 5 500 ms la región está vacía. Escribir letras del español, borrar o deshacer **no** cambian ese tiempo.
- Otra letra de otro idioma con el aviso a la vista: se cambia el nodo de texto por uno nuevo con el mismo texto, sin pasar por vacío, y el tiempo vuelve a empezar.
- Recargar, volver atrás o `pageshow` (también con `persisted: true`): región vacía y sin temporizador pendiente.
- Al quitarse, no se anuncia nada.

### 5.2 Funciones (las prueba el tester en `tests/unit/`)

**`src/inputFilter.ts`**
- `export function hasForeignLetter(text: string): boolean`
  - `true` si **algún** carácter (grafema de `Intl.Segmenter("es-CO")`, del texto en NFC) trae una letra de otro idioma: la parte del carácter que se juzga como texto (todo el carácter, o lo que va **antes** de un emoji; sin invisibles y en NFC) tiene una letra (`\p{L}`) y no es **exactamente** una letra del español (`SPANISH_LETTER`). Una tecla de número (`NUMBER_KEY`, p. ej. 1️⃣) no tiene letra. **Manda la tabla de abajo, no esta frase al pie de la letra** (aclarado por el Manager, 2026-12-01, pregunta 1 del tester en el lote 1): `ª` y `º` son `\p{L}` pero **no** avisan (C-015), igual que hoy entran; por eso `hasForeignLetter` reutiliza **la misma condición** del filtro de hoy (§2.3, punto 1; R-8), no una regla nueva escrita desde esta frase.
  - No lanza errores. `""` → `false`.
  - Tabla de TC-085 (cada fila, un carácter, con su código):

| Resultado | Caracteres |
|---|---|
| `true` (aviso) | `\u{00E7}` ç · `\u{00C7}` Ç · `\u{00E0}` à · `\u{00E2}` â · `\u{00F6}` ö · `\u{00DF}` ß · `\u{017F}` ſ · `\u{0130}` İ · `\u{0131}` ı · `\u{03B1}` α · `\u{03A9}` Ω · `\u{0436}` ж · `\u{4E2D}` 中 · `\u{FF21}` Ａ · `e\u{0300}` (è en dos piezas) · `c\u{0327}` (ç en dos piezas) · `e\u{0302}` (ê en dos piezas) · `\u{00E1}\u{0300}` (á + tilde grave) · `a\u{0301}\u{0301}` (a + dos tildes) · `\u{00E7}\u{20E3}` y `\u{03B1}\u{20E3}` (con el signo de tecla) · `\u{0D4E}\u{1F600}` (letra de otro alfabeto delante de un emoji) · `\u{0D4E}a` (DT-011 a) · `\u{0D4E}1\u{FE0F}\u{20E3}` (delante de una tecla de número) · `a\u{20E3}` (letra del español + signo de tecla: una letra del español con una marca ajena es de otro idioma, C-011; decisión del usuario, 2026-11-30) |
| `false` (silencio: no entra, sin aviso) | `\u{0663}` ٣ · `\u{0663}\u{20E3}` · `\u{0600}\u{1F600}` · `\u{200B}` · `\u{200D}` · `\u{2060}` · `\u{FEFF}` · `\u{00AD}` · `\u{FE0F}` · `\u{0301}` (tilde sola) · `\u{0300}` · ` \u{0301}` (espacio + tilde) · `1\u{0301}` · `?\u{0301}` · `\u{1F600}\u{0301}` |
| `false` (entran sin aviso) | `á é í ó ú ü ñ` y `Á É Í Ó Ú Ü Ñ` (una pieza) · `a\u{0301}` · `n\u{0303}` · `u\u{0308}` (dos piezas) · `a`…`z`, `A`…`Z` · `\u{00B4}` ´ · `\u{00A8}` ¨ · `` ` `` · `^` · `\u{00B2}` ² · `\u{00BD}` ½ · `\u{00AA}` ª · `\u{00BA}` º · `1\u{FE0F}\u{20E3}` (1️⃣) · `\u{1F600}` · `\u{1F468}\u{200D}\u{1F469}\u{200D}\u{1F467}` (familia) · `\u{1F1E8}\u{1F1F4}` (🇨🇴) · `0`…`9` · ` ` · `\t` · `\n` |

- `export type InputResult = { text: string; cursor: number; notice?: true }`
- `export function applyInput(previousText: string, nextText: string, cursor: number): InputResult`
  - **Cambia** solo cuando la parte nueva (lo que el usuario acaba de escribir o pegar) trae una letra de otro idioma: devuelve `{ text: "", cursor: 0, notice: true }`, **sin importar el largo** (antes de recortar a 100).
  - En todo lo demás, el resultado es **idéntico** al de hoy y **no** trae la propiedad `notice` (se compara con `toStrictEqual`).
  - Casos del contrato:

| Llamada | Resultado |
|---|---|
| `("casa", "casa\u{00E7}", 5)` | `{ text: "", cursor: 0, notice: true }` |
| `("casa", "ca\u{00E7}sa", 3)` y `("casa", "\u{00E7}casa", 1)` | igual |
| `("", "\u{00E7}", 1)` | igual |
| `("casa", "cafa\u{00E7}adesa", 8)` | igual (pegar en medio) |
| `("casa", "casa\u{0D4E}a", 6)` | igual (DT-011 a) |
| `("a" × 100, "a" × 100 + "\u{00E7}", 101)` | igual |
| `("a" × 99, "a" × 99 + "\u{00E7}b", 101)` | igual |
| `("", <150 caracteres con "\u{00E7}" en la posición 130>, 150)` | igual |
| `("a1", "a1\u{0663}", 3)` | `{ text: "a1", cursor: 2 }` (sin `notice`) |
| `("e", "e\u{0300}", 2)` | `{ text: "e", cursor: 1 }` (sin `notice`, C-015) |
| `("casa", "casa \u{0301}", 6)` | `{ text: "casa ", cursor: 5 }` (sin `notice`, D-018) |
| `("a" × 100, "a" × 100 + "b", 101)` | `{ text: "a" × 100, cursor: 100 }` (sin `notice`, D-007) |
| `("", "fa\u{00E7}ade", 6)` | `{ text: "", cursor: 0, notice: true }` (antes `faade`) |

- Sin cambios: `textLength` y `MAX_TEXT_LENGTH`.

**`src/notice.ts`** (nuevo; lo usa `main.ts`, el tester lo prueba por la pantalla)
- `export function showNotice(region: HTMLElement): void`: pone el texto exacto de §5.1 como **un** nodo de texto nuevo (`replaceChildren`), cancela el temporizador anterior y arranca uno de 5 000 ms que llama `hideNotice`. Nunca usa `innerHTML`, no mueve el foco.
- `export function hideNotice(region: HTMLElement): void`: deja la región sin hijos y cancela el temporizador.
- El texto y la duración son constantes **no** exportadas (L-058).

**`src/main.ts`** (sin funciones exportadas): `applyChange` devuelve el resultado con `notice` tal cual; `filterChange` llama `showNotice` después de `refreshScreen` si el resultado trae `notice`; `pageshow` llama `hideNotice`.

### 5.3 Herramientas de prueba (lo que el tester puede leer y escribir)
- Proyectos de Playwright **sin cambios**: `iphone`, `captures` y `published`, todos con `devices["iPhone 13"]` (WebKit, 390 de ancho).
- **Ayudas** (en `tests/e2e/field-helpers.ts`; exportar solo lo que otro archivo importa y correr `npx knip`, L-058):
  - `expectCleared(app, what)`: campo `""`, selección `[0, 0]`, `0/0/0/0`, `readPainted` = `""`, `textContent` de `colored-text` = `""`, `text-field` con foco. Desde P-4, además `expectNoticeShown`.
  - `expectNoticeShown(app)` (desde P-4): **una** región de anuncio, `notice`, con el texto exacto de §5.1; el texto visible de la página es el de "con aviso"; un control; ningún diálogo.
  - `readNotice(page)`: el `textContent` de `notice`.
  - `expectNoNotice(app)` (cambia en P-4): **una** región de anuncio, `notice`, con texto `""`; el texto visible sin aviso; un control; ningún diálogo. Es la **única** función que comprueba "sin aviso": `screen.spec.ts` (TC-001) y `typing.spec.ts` (TC-027) la usan en vez de su copia (L-042).
  - `openAppPaused(page)`: `page.clock.install({ time })` **antes** de `openApp` y `page.clock.pauseAt(time + 1 s)` después. Las pruebas adelantan el tiempo con `page.clock.runFor(ms)`. No esperan `requestAnimationFrame` (con el reloj pausado no corre).
  - `expectRejected` y `expectState` siguen igual (siguen llamando `expectNoNotice`).
- **Ayudas que pasan a ser compartidas** (L-042; aprobado por el usuario, 2026-12-01). Se mueven sin cambiar lo que calculan, y las copias viejas pasan a importarlas en el mismo trabajo A:
  - `contrast(first: string, second: string): number` — contraste WCAG 2.x de dos colores opacos `"rgb(r, g, b)"`. Pasa a `export` en `tests/e2e/color-helpers.ts`. Lote 2, trabajo A del tester, en P-4 (TC-086). `notice.spec.ts` la importa; `group-look.spec.ts:77` y `colored-text.spec.ts:435` borran su copia y la importan. Sus controles de hoy (21:1 y 1:1, `group-look.spec.ts:203-204`, `colored-text.spec.ts:445-446`) siguen igual.
    - Con `contrast` se mueve su función privada `luminance` (`group-look.spec.ts:67-75`, `colored-text.spec.ts:425-433`), que **no** se exporta.
    - Las dos copias difieren en el corte de la curva sRGB: `0.04045` en `group-look.spec.ts:72` y `0.03928` en `colored-text.spec.ts:430`. Queda **`0.04045`** (el valor de la norma sRGB). Con canales enteros de 0 a 255 dan el mismo resultado, porque ningún `n / 255` cae entre los dos: 10/255 ≈ 0,0392 y 11/255 ≈ 0,0431. Ninguna prueba cambia de resultado.
  - `KEYBOARD_LIMIT = 417` — borde de abajo de lo visible con el teclado abierto (aproximación de VS-002, viewport 390 × 427). Pasa a `export const` en `tests/e2e/field-helpers.ts`. Lote 3, trabajo A del tester, en P-6 (TC-098). `notice.spec.ts` la importa; `didactic-screen.spec.ts:396` borra su copia y la importa.
  - Después de moverlas se corre `npx knip` (L-058).
- **Composición simulada (TC-096):** `CompositionEvent` y `InputEvent` con `isComposing: true`, disparados con `page.evaluate` sobre `text-field`, como TC-083 de VS-003 (plan VS-003 §5.3).
- **Sin parpadeo y un solo anuncio (TC-093 e, TC-095):** un `MutationObserver` sobre `notice` (`childList: true, characterData: true, subtree: true`) instalado con `page.evaluate` antes de la acción, que guarda el `textContent` de la región después de cada mutación. Se leen sus registros después de la acción.
- **Restaurar la página (TC-094):** `page.evaluate(() => window.dispatchEvent(new PageTransitionEvent("pageshow", { persisted: true })))`.
- Evidencia de la prueba publicada: `_project/slices/VS-004/evidence/published/` (constante `EVIDENCE`, desde P-8).
- Capturas por lote: `npx playwright test --project=captures --output=_project/slices/VS-004/evidence/capturas/lote-N`.

---

## 6. Trazabilidad

| Caso | Paso(s) | Tipo | Quién lo escribe |
|---|---|---|---|
| TC-085 | P-1 (y los casos de `applyInput` en P-2) | Unitaria | tester (+ unitarias de TDD del coder) |
| TC-086 | P-2 (borrado), P-4 (mensaje), P-8 | E2E | tester |
| TC-087 | P-2 | E2E | tester |
| TC-088 | P-3 | E2E | tester |
| TC-089 | P-3 | E2E | tester |
| TC-090 | P-3 | E2E | tester |
| TC-091 | P-5, P-8 | E2E (reloj simulado) | tester |
| TC-092 | P-5 | E2E (reloj simulado) | tester |
| TC-093 | P-4, P-8, P-9 (VoiceOver real) | E2E + manual | tester + usuario |
| TC-094 | P-7 | E2E | tester |
| TC-095 | P-2 (escribir), P-3 (pegar), P-7 (con el aviso a la vista) | E2E | tester |
| TC-096 | P-3 (simulada), P-9 (teclado real) | E2E + manual | tester + usuario |
| TC-097 | P-3 | E2E | tester |
| TC-098 | P-6, P-8 (red) | E2E | tester |
| TC-099 | P-9 (+ comprobaciones tempranas de los lotes 1 y 2) | Manual en el iPhone | usuario (anota el Manager) |
| DT-011 (a) | P-1, P-2 | Unitaria | tester |
| Cambio de modo con el aviso a la vista (borde de `VS-004.md` §6; entra por decisión del usuario, 2026-11-30) | P-6 | E2E (control, reloj pausado) | tester |

Los 15 casos (TC-085 a TC-099) quedan cubiertos. Las restricciones duras quedan como en F-006 §7:
- C-011 por P-1 a P-3 y P-9; C-014 por P-1 y P-3 (TC-090, TC-096); C-015 y D-018 por P-1 y P-3 (TC-089);
- C-012 por P-2 y P-7; C-016 (que se reemplaza) por P-3 (TC-088); C-017 por P-2, P-3 y P-5;
- A-001 y D-007 por P-3 (TC-089, TC-097); D-017 por P-7;
- C-009 y C-010 por P-6 y P-8 (red y nada guardado); C-013 por P-4 (el texto exacto; el código en inglés lo revisa el reviewer).

---

## 7. Pruebas existentes: qué cambia de verdad y qué sigue en verde
Lista final, tomada de `VS-004.md` §7 y comprobada contra la técnica elegida. Las marcadas "nueva" no estaban en esa lista.

| Archivo y líneas | ¿Cambia? | Por qué | Lote (paso) |
|---|---|---|---|
| `src/inputFilter.test.ts:34-39`, `:128` (salvo "٣"), `:157-173`, `:244` (coder) | **Sí** | Esperaban que entrara lo demás; ahora `{ text: "", cursor: 0, notice: true }` | 1 (P-2) |
| `tests/unit/round1.test.ts:49-70`, `:146-184`, `:255-260` | **Sí** | Mismo motivo (TC-045 con ç, α, ж y "a" + tecla; ſ, İ, ı; dos tildes). Las variantes con "٣" siguen | 1 (P-2) |
| `tests/unit/colored-text-pending.test.ts:38` | **Sí** | "a" + ç + tecla + "b" pasa a borrar todo | 1 (P-2) |
| `tests/unit/colored-text.test.ts:249-250`, `:288` ("faade") | **No** | Es solo un texto de ejemplo para pintar | — |
| `foreign-letters.spec.ts:35-48`, `:50-60`, `:62-72`, `:74-88` (escribir) | **Sí** | Pasan a `expectCleared` | 1 (P-2) |
| `foreign-letters.spec.ts:90-99`, `:101-112`, `:137-168`, `:306-340` (pegar, dos piezas) | **Sí** | Pasan a `expectCleared` | 1 (P-3) |
| `round1.spec.ts:144-203` (TC-044) | **Sí** | La parte de "ç" va a TC-095 en P-2 y la de "façade" en P-3. **El archivo conserva** las variantes que no tienen letra ajena | 1 (P-2, P-3) |
| `round1.spec.ts:210-241`, `:265-276`, `:308-323`, `:329-391` | **Sí** | Pasan a `expectCleared`; "٣" + tecla, U+0600 y "ban" + "٣" siguen igual | 1 (P-3) |
| `colored-text.spec.ts:620-652`, `:654-665` (TC-072) | **Sí** | `expectCleared` (sin letras pintadas). El control `:594-618` no cambia | 1 (P-2, P-3) |
| `colored-text.spec.ts:776`, `:797-856` (TC-076) | **Sí** | Después de cada deshacer, colores = texto del campo; el texto pasa a ser `""` y no `faade` | 1 (P-3) |
| `colored-text.spec.ts:1146-1165` (TC-083 borde) | **Sí** | Al terminar la composición: `expectCleared` (TC-096) | 1 (P-3) |
| `group-look.spec.ts:344-357` (TC-054) | **Sí** | `expectCleared`; fichas en 0 con su imagen y color | 1 (P-2) |
| `max-length.spec.ts:132-147` | **Sí** | Letra ajena aunque no quepa: `expectCleared` (TC-097) | 1 (P-3) |
| `captures.spec.ts:180-188`, `:205-214` (estados 7b y 7) | **Sí, se quitan** | Muestran un comportamiento que ya no existe; los estados de F-006 llegan en el lote 2 | 1 |
| `field-helpers.ts:8-9`, `:137-145` (`expectNoNotice`) | **Sí** | La región existe siempre: exactamente una, vacía | 2 (P-4) |
| `screen.spec.ts:76-78` (TC-001) — **nueva** | **Sí** | Cuenta 0 regiones de anuncio por su cuenta: usa la función compartida | 2 (P-4) |
| `typing.spec.ts:202-206` (TC-027) — **nueva** | **Sí** | Igual; conserva `listbox` y `datalist` en 0 | 2 (P-4) |
| `color-helpers.ts:132-139` (`expectReadOnce`) — **nueva, a vigilar** | **Probablemente no** | `toMatchAriaSnapshot` compara por partes; la región vacía puede salir como `- status` sin texto. El tester lo confirma en el rojo de P-4 y, si falla, la ajusta para aceptar la región vacía | 2 (P-4) |
| `color-helpers.ts` (`contrast`) — **nueva** | **Sí** | Recibe y exporta `contrast` (con su `luminance` privada y el corte `0.04045`, §5.3). Con colores `rgb` enteros da los mismos resultados que las dos copias | 2 (P-4) |
| `group-look.spec.ts:77` y `colored-text.spec.ts:435` (`contrast`) — **nueva** | **Sí** | Borran su copia de `contrast` y la importan de `color-helpers.ts` (L-042). Sus pruebas no cambian | 2 (P-4) |
| `field-helpers.ts` (`KEYBOARD_LIMIT`) — **nueva** | **Sí** | Recibe y exporta `KEYBOARD_LIMIT = 417` (§5.3) | 3 (P-6) |
| `didactic-screen.spec.ts:396` (`KEYBOARD_LIMIT`) — **nueva** | **Sí** | Borra su copia y la importa de `field-helpers.ts` (L-042). Sus pruebas (`:393-460`) no cambian | 3 (P-6) |
| `published.spec.ts:59` (`EVIDENCE`) | **Sí** | Carpeta de VS-004 | 3 (P-8) |
| `field-helpers.ts:222-239` (`expectRejected`) | **No** | Sigue siendo el rechazo silencioso; llama la `expectNoNotice` nueva | — |

**Deben seguir en verde sin cambios:**
- `foreign-letters.spec.ts:114-135`, `:170-216`, `:218-245`, `:247-293`, `:295-304`, `:342-351`;
- `round1.spec.ts:243-302` y `:397-417`;
- `colored-text.spec.ts:408-420` y `:1167-1189`, y las pruebas en `test.fixme` de DT-023, que **siguen** en `test.fixme`;
- `max-length.spec.ts` salvo `:132-147`;
- `didactic-screen.spec.ts:297-391` y `:393-460`, `screen.spec.ts:82-127` y `:180-228`, `group-look.spec.ts:426` (árbol de `count-grid`);
- las unitarias del conteo y del pintado (`src/counting.test.ts`, `src/coloredText.test.ts`, `tests/unit/counting.test.ts`, `tests/unit/colored-text.test.ts`).

---

## 8. Riesgos y supuestos técnicos

| # | Riesgo o supuesto | Cómo se detecta / qué se hace |
|---|---|---|
| R-1 | **Borrar todo a mitad de una composición** deja la letra "colgada" o la hace volver (VS-004.md §5) | La app borra solo **después** de `compositionend` o de un `input` sin `isComposing`, nunca mientras se compone. TC-096 lo simula (también el `input` que Safari manda después de `compositionend`). Lo confirman la comprobación temprana del lote 1 (puntos 1 y 2) y P-9. En el iPhone, mantener una tecla y elegir "ç" suele llegar como un `input` normal, no como composición |
| R-2 | **VoiceOver no repite un texto idéntico** al cambiar el nodo (CA-42 con otra letra) | No verificado en la documentación (MDN: "varía entre navegadores y lectores"). Lo dice la comprobación temprana del lote 2 (punto 4). **Alternativa, si falla:** el recuadro pasa a depender de una clase (`notice--shown`) en vez de `:not(:empty)`, y la región se vacía y se vuelve a llenar en el cuadro siguiente: el recuadro no desaparece, solo el texto por un cuadro (≈ 16 ms). Va en un mini-lote, con diagnóstico primero (L-082), y lo aprueba el usuario |
| R-3 | **`expectNoNotice` falla en casi todas las E2E** porque la región existe siempre (VS-004.md §5) | Se cambia en P-4 para exigir una sola región, `notice`, vacía. Las dos copias (TC-001 y TC-027) pasan a usarla. El rojo de P-4 lo muestra en todas: es esperado |
| R-4 | **El tiempo en las pruebas** (L-076) | Reloj simulado (`page.clock`) en todas las pruebas que miden el tiempo. Ninguna espera 5 s reales. Las demás leen el aviso justo después de la acción |
| R-5 | **Con el reloj pausado no corre `requestAnimationFrame`** y una prueba se queda esperando | Las pruebas con reloj no esperan cuadros (§5.3). Si alguna captura lo necesita, adelanta el reloj con `runFor` |
| R-6 | **El aviso tapa las fichas de forma distinta con otra letra** (Windows, Linux, SF Pro: 2, 3 o 4 líneas) | El alto mínimo de 104 px tapa siempre la fila completa. Se prueba el alto mínimo y que nada se corte, nunca el número de líneas (L-044, L-010). Con 4 líneas a 320 px tapa ≈ 6 px de la 2.ª fila: lo aceptó el diseño (F-006 §5.2) |
| R-7 | **Deshacer después del borrado** trae la letra o repite texto (TC-044, DT-003) | El borrado pasa por la misma reescritura de hoy, que marca el historial como viejo: deshacer y rehacer no cambian nada. TC-095 parte de una página con el historial **vivo** (L-072). DT-003 no empeora: ninguna escritura nueva al campo fuera de `filterChange` |
| R-8 | **Un rechazo silencioso se vuelve aviso por error** (un invisible, "٣", una tilde suelta) | La regla sale de **la misma** condición de hoy (§2.3, punto 1). TC-085 y TC-089 cubren cada silencio. La mutación (Stryker) mide `hasForeignLetter` |
| R-9 | **La región `status` vacía cambia el árbol accesible** que comparan pruebas viejas | `expectReadOnce` y `group-look.spec.ts:426` se vigilan en el rojo de P-4 (§7) |
| R-10 | **Safari restaura la página con el aviso** y su temporizador detenido | `pageshow` quita el aviso (P-7), probado con `persisted: true` |
| R-11 | **La barra de Vercel** en la preview rompe "nada se guarda" | L-048 / L-054: se apaga y la prueba no se relaja |
