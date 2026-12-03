# Ronda 1

# Reporte del breaker-code — VS-005
**Fecha:** 2026-12-03 · **Commit revisado:** `9541b0d` (rama `feature/VS-005-borrar-todo`, base `main`) · **Nivel:** Alto (aprobado por el usuario)

## Resumen
**0 hallazgos confirmados.** Leí todo lo que cambió en `src/main.ts`, `src/styles.css` e `index.html` y probé `clearAll` contra cada parte del estado de `main.ts`: el texto aceptado, `selected`, la letra a medio componer, `isHistoryStale`, el desplazamiento, la capa de colores, el temporizador del aviso y `pageshow`. Corrí 12 sondas unitarias y las 12 resistieron, 3 de 3 veces. Queda **1 sospecha sin confirmar** de probabilidad muy baja: un teclado que siga componiendo una letra después de `Borrar`. No se puede demostrar sin un teclado real.

**Límite de herramienta:** mi guarda solo deja correr `npx vitest run`, git y Context7, así que no puedo correr Playwright. El entorno de Vitest es `node`, sin DOM. Por eso las sondas cargan el `src/main.ts` real sobre un **DOM falso mínimo** escrito en la prueba. Comprueban la lógica y el orden del estado. No comprueban cómo se comporta de verdad WebKit (foco, composición real, deshacer nativo). Eso lo cubren el E2E del tester y la lista del iPhone.

## Hallazgos
| ID | Qué se rompe | Causa (archivo:línea) | Esperado vs. obtenido | Gravedad propuesta (Alta/Media/Baja) | Restricción o criterio afectado |
|---|---|---|---|---|---|
| — | Ninguno confirmado | — | — | — | — |

## Reproducciones
No hay hallazgos, así que ninguna reproducción falla. Abajo va el código **completo** de las sondas como evidencia de lo que resistió. Para correrlo: `npx vitest run tests/unit/BRK-C-vs005.test.ts`.

```ts
// breaker-code, VS-005 ronda 1. Sondas de caja blanca sobre clearAll (src/main.ts) con un DOM
// falso mínimo: el entorno de Vitest es "node" y la guarda solo deja correr Vitest.
// Cada prueba carga main.ts de nuevo sobre un DOM nuevo.
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

type Listener = (event: FakeEvent) => void;
type FakeEvent = Record<string, unknown> & { type: string; defaultPrevented: boolean; preventDefault(): void };

class FakeElement {
  listeners: Record<string, Listener[]> = {};
  children: FakeElement[] = [];
  scrollTop = 0;
  className = "";
  style: Record<string, string> = {};
  ownText: string | undefined;
  addEventListener(type: string, fn: Listener) {
    (this.listeners[type] ??= []).push(fn);
  }
  dispatch(type: string, extra: Record<string, unknown> = {}): FakeEvent {
    const event: FakeEvent = {
      type,
      defaultPrevented: false,
      preventDefault() {
        this.defaultPrevented = true;
      },
      ...extra,
    };
    for (const fn of this.listeners[type] ?? []) fn(event);
    return event;
  }
  replaceChildren(...nodes: FakeElement[]) {
    this.children = nodes;
  }
  get textContent(): string {
    return this.ownText ?? this.children.map((child) => child.textContent).join("");
  }
  set textContent(text: string) {
    this.ownText = text;
  }
}

class FakeTextArea extends FakeElement {
  private current = "";
  selectionStart = 0;
  selectionEnd = 0;
  focusCalls = 0;
  // Like the browser: setting the value puts the caret at the end.
  get value() {
    return this.current;
  }
  set value(text: string) {
    this.current = text;
    this.selectionStart = this.selectionEnd = text.length;
  }
  setSelectionRange(start: number, end: number) {
    this.selectionStart = start;
    this.selectionEnd = end;
  }
  get offsetHeight() {
    return 82;
  }
  get clientHeight() {
    return 78;
  }
  get scrollHeight() {
    return 78 + 26 * Math.max(0, this.current.split("\n").length - 2);
  }
  focus() {
    this.focusCalls += 1;
  }
}

let field: FakeTextArea;
let layer: FakeElement;
let notice: FakeElement;
let button: FakeElement;
let counts: Record<string, FakeElement>;
let windowListeners: Record<string, Listener[]>;

async function openApp() {
  field = new FakeTextArea();
  layer = new FakeElement();
  notice = new FakeElement();
  button = new FakeElement();
  counts = { vowel: new FakeElement(), consonant: new FakeElement(), digit: new FakeElement(), other: new FakeElement() };
  windowListeners = {};
  const bySelector: Record<string, FakeElement> = {
    "#text-field": field,
    "#text-field + .colored-text": layer,
    ".notice": notice,
    ".clear-button": button,
  };
  for (const [group, element] of Object.entries(counts)) bySelector[`[data-testid="count-${group}"]`] = element;
  vi.stubGlobal("document", {
    querySelector: (selector: string) => bySelector[selector] ?? null,
    createTextNode: (text: string) => {
      const node = new FakeElement();
      node.textContent = text;
      return node;
    },
    createElement: () => new FakeElement(),
  });
  vi.stubGlobal("window", {
    addEventListener: (type: string, fn: Listener) => (windowListeners[type] ??= []).push(fn),
    setTimeout: (fn: () => void, ms: number) => setTimeout(fn, ms),
    clearTimeout: (id: number) => clearTimeout(id),
  });
  vi.resetModules();
  await import("../../src/main.ts");
}

// The browser, one step at a time.
function insert(text: string, inputType: string, isComposing: boolean) {
  field.dispatch("beforeinput", { inputType });
  const { selectionStart: start, selectionEnd: end, value } = field;
  field.value = value.slice(0, start) + text + value.slice(end);
  field.setSelectionRange(start + text.length, start + text.length);
  field.dispatch("input", { inputType, isComposing });
}
function type(text: string) {
  for (const character of text) insert(character, "insertText", false);
}
function paste(text: string) {
  insert(text, "insertFromPaste", false);
}
function tapClear() {
  const down = button.dispatch("mousedown");
  button.dispatch("click");
  return down;
}
function screen() {
  return {
    value: field.value,
    layer: layer.textContent,
    counts: ["vowel", "consonant", "digit", "other"].map((group) => counts[group].textContent).join("/"),
    notice: notice.textContent,
  };
}
const EMPTY = { value: "", layer: "", counts: "0/0/0/0", notice: "" };
const NOTICE = "\u{00A1}Uy! Esa letra es de otro idioma. Escribe tu palabra otra vez \u{1F60A}";

beforeEach(async () => {
  vi.useFakeTimers();
  await openApp();
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("BRK-C sondas VS-005 — clearAll y el estado de main.ts", () => {
  test("resiste — casa → Borrar → pegar ٣: no vuelve casa (texto aceptado vaciado)", () => {
    type("casa");
    expect(screen()).toStrictEqual({ value: "casa", layer: "casa", counts: "2/2/0/0", notice: "" });
    tapClear();
    expect(screen()).toStrictEqual(EMPTY);
    paste("\u{0663}");
    expect(screen()).toStrictEqual(EMPTY);
  });

  test("resiste — mousedown con preventDefault y focus en el click, también con el campo vacío", () => {
    const down = tapClear();
    expect(down.defaultPrevented).toBe(true);
    expect(field.focusCalls).toBe(1);
    expect(screen()).toStrictEqual(EMPTY);
  });

  test("resiste — 8 líneas desplazadas: scrollTop del campo y de la capa en 0, alto de 2 líneas", () => {
    paste("a\nb\nc\nd\ne\nf\ng\nh");
    field.scrollTop = 156;
    layer.scrollTop = 156;
    tapClear();
    expect(field.scrollTop).toBe(0);
    expect(layer.scrollTop).toBe(0);
    expect(field.style.height).toBe("82px");
  });

  test("resiste — ç a medio componer → Borrar → compositionend con el campo vacío: sin aviso", () => {
    type("casa");
    insert("\u{00E7}", "insertCompositionText", true);
    expect(screen().counts).toBe("2/2/0/0");
    tapClear();
    field.dispatch("compositionend", { data: "\u{00E7}" });
    // Safari manda un input final después de compositionend.
    field.dispatch("input", { inputType: "insertCompositionText", isComposing: false });
    expect(screen()).toStrictEqual(EMPTY);
  });

  test("resiste — composición empezada sobre una selección (as de casa) → Borrar → compositionend", () => {
    type("casa");
    field.setSelectionRange(1, 3);
    insert("\u{00E7}", "insertCompositionText", true);
    tapClear();
    field.dispatch("compositionend", {});
    expect(screen()).toStrictEqual(EMPTY);
    type("sol");
    expect(screen()).toStrictEqual({ value: "sol", layer: "sol", counts: "1/2/0/0", notice: "" });
  });

  test("resiste — deshacer y rehacer tras Borrar con historial vivo (sin reescritura previa)", () => {
    type("casa");
    tapClear();
    insert("casa", "historyUndo", false);
    expect(screen()).toStrictEqual(EMPTY);
    insert("casacasa", "historyRedo", false);
    expect(screen()).toStrictEqual(EMPTY);
  });

  test("resiste — aviso a la vista → Borrar a los 2 s: el aviso se va a los 5 s desde que apareció", () => {
    type("casa");
    type("\u{00E7}");
    expect(screen().notice).toBe(NOTICE);
    type("sol");
    vi.advanceTimersByTime(2000);
    tapClear();
    expect(screen()).toStrictEqual({ ...EMPTY, notice: NOTICE });
    vi.advanceTimersByTime(2999);
    expect(screen().notice).toBe(NOTICE);
    vi.advanceTimersByTime(1);
    expect(screen()).toStrictEqual(EMPTY);
  });

  test("resiste — 100 a → Borrar → pegar 101 b: entran 100", () => {
    paste("a".repeat(100));
    tapClear();
    paste("b".repeat(101));
    expect(screen()).toStrictEqual({ value: "b".repeat(100), layer: "b".repeat(100), counts: "0/100/0/0", notice: "" });
  });

  test("resiste — Borrar dos veces y luego ç: aviso con el texto exacto, campo vacío", () => {
    type("casa");
    tapClear();
    tapClear();
    type("\u{00E7}");
    expect(screen()).toStrictEqual({ ...EMPTY, notice: NOTICE });
  });

  test("resiste — Borrar y luego volver atrás (pageshow): vacío, sin aviso", () => {
    type("casa");
    tapClear();
    type("sol");
    field.value = "sol";
    for (const fn of windowListeners.pageshow ?? []) fn({ type: "pageshow" } as FakeEvent);
    expect(screen()).toStrictEqual(EMPTY);
  });

  // Sospecha, no hallazgo: describe lo que haría la app SI el navegador siguiera la composición
  // después de que clearAll vacía el campo (el foco no se pierde por el preventDefault del
  // mousedown, así que nada termina la composición) y volviera a meter la letra compuesta.
  test("documenta — si el navegador vuelve a meter la ç compuesta tras Borrar, sale el aviso", () => {
    type("casa");
    insert("\u{00E7}", "insertCompositionText", true);
    tapClear();
    insert("\u{00E7}", "insertCompositionText", true); // el teclado sigue componiendo
    expect(screen()).toStrictEqual({ value: "\u{00E7}", layer: "\u{00E7}", counts: "0/0/0/0", notice: "" });
    field.dispatch("compositionend", { data: "\u{00E7}" });
    expect(screen()).toStrictEqual({ ...EMPTY, notice: NOTICE });
  });

  test("resiste — selección vieja de un beforeinput sin input (deshacer) no ensucia lo siguiente tras Borrar", () => {
    type("casa");
    tapClear();
    type("casa");
    field.setSelectionRange(1, 3);
    insert("casa", "historyUndo", false); // beforeinput guarda {1,3}; undoStaleHistory no lo limpia
    field.setSelectionRange(4, 4);
    insert("\u{00E7}", "insertCompositionText", true); // beforeinput lo pisa con {4,4}
    field.dispatch("compositionend", {});
    expect(screen()).toStrictEqual({ ...EMPTY, notice: NOTICE });
  });
});
```

**Salida (3 corridas, todas iguales; la 3.ª con `--reporter=verbose`):**
```
 ✓ … resiste — casa → Borrar → pegar ٣: no vuelve casa (texto aceptado vaciado) 87ms
 ✓ … resiste — mousedown con preventDefault y focus en el click, también con el campo vacío 2ms
 ✓ … resiste — 8 líneas desplazadas: scrollTop del campo y de la capa en 0, alto de 2 líneas 2ms
 ✓ … resiste — ç a medio componer → Borrar → compositionend con el campo vacío: sin aviso 2ms
 ✓ … resiste — composición empezada sobre una selección (as de casa) → Borrar → compositionend 2ms
 ✓ … resiste — deshacer y rehacer tras Borrar con historial vivo (sin reescritura previa) 2ms
 ✓ … resiste — aviso a la vista → Borrar a los 2 s: el aviso se va a los 5 s desde que apareció 3ms
 ✓ … resiste — 100 a → Borrar → pegar 101 b: entran 100 5ms
 ✓ … resiste — Borrar dos veces y luego ç: aviso con el texto exacto, campo vacío 2ms
 ✓ … resiste — Borrar y luego volver atrás (pageshow): vacío, sin aviso 2ms
 ✓ … documenta — si el navegador vuelve a meter la ç compuesta tras Borrar, sale el aviso 2ms
 ✓ … resiste — selección vieja de un beforeinput sin input (deshacer) no ensucia lo siguiente tras Borrar 3ms
 Test Files  1 passed (1)
      Tests  12 passed (12)
```
**Las sondas sí muerden:** la primera muestra que el banco corre la app de verdad ("casa" → `2/2/0/0` con la capa pintada). Por construcción, si `clearAll` no vaciara `acceptedText` (`src/main.ts:112`), el "٣" pegado devolvería "casa", como el daño del tester en TC-104 borde. Si no pusiera `isHistoryStale` (`:114`), el `historyRedo` aceptaría "casacasa" (el rojo de TC-110 (a)). No dañé el código para comprobarlo: no puedo tocar `src/`.

## Sospechas sin confirmar
- **La letra compuesta podría volver después de `Borrar` si el teclado sigue componiendo** (`src/main.ts:110-121`). El `preventDefault` del `mousedown` (`:121`) es justo lo que mantiene el foco y el teclado abiertos. Por eso nada obliga al navegador a terminar la composición cuando `clearAll` vacía el campo. Si WebKit siguiera componiendo y volviera a meter la letra (p. ej. "ç") en el campo vacío, la app la trataría como escritura nueva: con "ç" saldría el aviso para el niño y con "ü" entraría la "ü". Eso iría contra CA-56 ("la letra que se estaba componiendo no vuelve a aparecer… sin aviso"). La sonda "documenta" muestra que **la app** se comporta así si el navegador lo hace. Lo que no pude demostrar es que **WebKit** lo haga: hace falta un teclado real con letra en espera, y Playwright WebKit no tiene composición real (el TC-108 del tester usa la simulación, que termina la composición con el campo vacío). **Probabilidad:** muy baja para este usuario. El teclado español del iPhone mete la "ç" o la "ü" con toque largo, sin letra en espera. La composición aparece con teclados chinos o japoneses, o con el dictado (borde que espera en `VS-005.md` §6). **Impacto, si pasara:** el niño ve el aviso sin haber escrito nada. Propuesta: dejarla anotada. Si algún día se quisiera cerrar, la prueba sería en el iPhone con un teclado que componga.

## Lo que revisé y resistió
- **`clearAll` vacía el texto aceptado** (`main.ts:112`): después de borrar, "٣" no trae "casa"; "sol" da `1/2/0/0`; 100 "a" → Borrar → pegar 101 "b" deja entrar 100; "ç" después de borrar (también tras dos toques) da el aviso con su texto exacto.
- **Orden del estado:** `value` → `scrollTop` → `acceptedText` → `selected` → `isHistoryStale` → `refreshScreen` → `focus`. Cuando corre `refreshScreen`, `findPending("", "")` da `undefined`, `showCounts("")` da 0/0/0/0, la capa queda vacía y `followScroll` copia el 0. Ningún paso lee un valor que todavía no se puso.
- **Desplazamiento y alto:** con 8 líneas desplazadas, el campo y la capa vuelven a `scrollTop` 0 y el alto a 2 líneas (82 en el banco).
- **Letra a medio componer** (`findPending`, `beforeinput :52-56`, `compositionend :104`): con la "ç" en espera, también sobre una selección ("as" de "casa"), `Borrar` y luego `compositionend` con el campo vacío dejan todo vacío, sin aviso. Después "sol" entra bien. `selected` se pone en `{0,0}` en `clearAll`, y el siguiente `beforeinput` lo vuelve a tomar porque `value === acceptedText`.
- **`selected` viejo:** `undoStaleHistory` (`:91-94`, de antes) no lo limpia. Aun así, el siguiente `beforeinput` lo pisa siempre, porque después de deshacer `value === acceptedText`. Ninguna sonda logró ensuciar lo que viene.
- **Deshacer y rehacer** (`isHistoryStale`, `:99` y `:114`): con historial vivo (sin una reescritura antes), deshacer que trae "casa" y rehacer que trae "casacasa" dejan el campo vacío. Que deshacer quede apagado desde el primer `Borrar`, incluso con el campo ya vacío (P-3), es lo aprobado (plan §2.3 punto 5, P-1, DT-003): no se reporta.
- **Aviso:** `clearAll` no llama `showNotice` ni `hideNotice`. Si se toca `Borrar` 2 s después de que aparece el aviso, el aviso sigue a los 4 999 ms y se va a los 5 000 ms, contados desde que apareció (`notice.ts:11-15`, un solo temporizador).
- **`mousedown` + `click`** (`:119-121`): el `mousedown` queda con `defaultPrevented`. `focus()` se llama una vez por toque, también con el campo vacío. El botón es `type="button"` y no está dentro de ningún `<form>` (`index.html`): no envía nada.
- **`pageshow`** (`:125-130`, sin cambios): después de borrar y escribir "sol", deja todo vacío y sin aviso.
- **CSS de la fila del título** (`styles.css:75-130`): `flex-wrap`, `flex: none`, `white-space: nowrap`, `margin-left: auto` y `min-height: 56px` impiden que el botón se encoja o parta su texto. Que la fila pase a dos líneas solo ocurre con una letra mucho más ancha (sobran ≈ 52 px a 320, F-007 §5.9). En ese caso la fila crece ≈ 34 px, sin separación entre el título y el botón, y empujaría las fichas en la aproximación del teclado (D-021). Eso es "letra del sistema agrandada", un borde que espera (§6): no se reporta.
- **`.field:focus-visible`** solo cambió a tokens con los mismos valores (3 px, 2 px): no cambia cómo se ve.

## Lecciones propuestas
- **Sin DOM en Vitest, `main.ts` igual se puede sondear:** un DOM falso de ~100 líneas (`vi.stubGlobal("document"/"window")` + `vi.resetModules()` + `import` dinámico) ejercita la máquina de estado real del campo (texto aceptado, `selected`, composición, historial, aviso con `vi.useFakeTimers`). Sirve al breaker-code cuando su guarda no deja correr Playwright. — Sin esto, el breaker-code de una slice que solo toca `main.ts` no tiene cómo demostrar nada.
- **Cuando se pide mantener el foco con `mousedown` + `preventDefault`, anotar en el plan qué pasa con una composición en curso:** el mismo truco que deja el teclado abierto deja viva la composición. — Así esa pregunta va a la lista del iPhone y no queda como sospecha al final.

## Autorrevisión
**Rondas:** 2 · **Ronda 1:** 1 ❌ → punto 5: en la prosa había dicho "con ü entraría la ü" sin una sonda propia para la "ü". Lo dejé dicho solo como consecuencia dentro de la **sospecha**, no como algo comprobado. · **Ronda 2:** 0 ❌

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | Cada categoría revisada | ✅ | **`main.ts`:** validación → resistió (texto aceptado vaciado; ٣, ç, 101); límites → resistió (100/101 después de borrar); valores exactos → resistió (0/0/0/0, `1/2/0/0`, `0/100/0/0`); fechas → no aplica (la app no usa fechas, AGENTS.md); base de datos → no aplica (C-010); errores → resistió (sin `throw` nuevo; `querySelector(...)!` del botón existe en `index.html`); composición → sospecha; historial → resistió; aviso y temporizador → resistió; `pageshow` → resistió. **`styles.css`:** límites (anchos) → resistió, salvo el borde de letra agrandada (§6); lo demás no aplica (solo presentación). **`index.html`:** validación → resistió (`type="button"`, sin `<form>`); lo demás no aplica. **Catálogo de bordes:** §3 largo (99/100/101 → resistió), C-011/C-018 → resistió, C-015 (٣) → resistió, §7 doble envío → resistió (dos toques), estados vacío → resistió; §4 fechas y §6 catálogo → no aplican |
| 2 | Lo que llama al código nuevo | ✅ | `refreshScreen`, `findPending`, `paintPieces`/`showColoredText`, `showCounts`, `followScroll`, `applyChange`/`applyInput` (en lo que se escribe después), `beforeinput`, `undoStaleHistory`, `showNotice`/`hideNotice`, `pageshow`: todos los ejercitan las sondas |
| 3 | No repetí al tester | ✅ | Contra `tester.md`: lo nuevo es la composición sobre una selección + Borrar, el `selected` viejo después de deshacer, `historyUndo`/`historyRedo` a nivel de estado y la composición que sigue después de Borrar. Los casos de TC-104/108/109/110 aparecen solo como base para llegar a esos estados (tester: E2E; yo: estado interno) |
| 4 | Cada reproducción falla por la razón dicha | ✅ | No aplica: 0 hallazgos. Las sondas pasan y se nombran "resiste"/"documenta"; ninguna se presenta como hallazgo |
| 5 | Cada variante en prosa se corrió | ✅ | Corridas: ç en espera, ç sobre una selección, deshacer, rehacer, aviso a 2 s / 4 999 / 5 000, 100→101, dos toques, pageshow, 8 líneas, campo vacío, ç que vuelve. La "ü" que vuelve queda solo dentro de la sospecha (corregido en la ronda 1) |
| 6 | 3 corridas | ✅ | 12/12 en las 3 corridas (09:55:19, 09:55:29, 09:55:34) |
| 7 | Código completo y corre solo | ✅ | El archivo entero está arriba. Solo depende de `vitest` y de `../../src/main.ts` |
| 8 | Nada fuera de alcance, en §6 ni en deuda | ✅ | Deshacer apagado después de borrar = aprobado (P-1, DT-003): está en "resistió", no es hallazgo. La fila en dos líneas por letra ancha = §6 "letra agrandada". La sospecha de composición no está en §4, §6 ni en DT-003/021/023/026/027/028; el dictado (§6) se cita solo como contexto |
| 9 | Gravedad razonada | ✅ | No hay hallazgos. La sospecha trae impacto (el aviso sin motivo) y probabilidad (muy baja: el teclado español del iPhone no deja letras en espera) |
| 10 | Prueba del coder | ✅ | No aplica: no hay prueba en rojo que entregar |
| 11 | Prueba del usuario | ✅ | La sospecha está dicha como se vería en el celular ("el niño ve el aviso sin haber escrito nada") |
| 12 | Causas existen y están en el diff | ✅ | `src/main.ts:110-121` (la sospecha) está en el diff (`git diff main...HEAD -- src/`, bloque `@@ -103,6 +104,22 @@`). Nada de estilo ni de seguridad |

STATUS: DONE
