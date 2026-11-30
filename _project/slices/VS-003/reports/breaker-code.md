# Breaker-code — Ronda 1 — VS-003
**Fecha:** 2026-11-30 · **Commit revisado:** d66ac2e (carpeta aparte, HEAD suelto) · **Diff leído:** `git diff main...HEAD -- src/ index.html` (`src/counting.ts`, `src/coloredText.ts`, `src/main.ts`, `src/styles.css`, `index.html`)

## Resumen
Un hallazgo, de gravedad **Baja**: **BRK-C-1**. Ocurre cuando se compone una letra **sobre una selección**. Mientras la letra está en espera, las fichas siguen contando las letras borradas. Con "casa", "asa" seleccionado y una letra en espera, el campo muestra "c¨" y las fichas dicen Vocales 2 · Consonantes 2. Además, las fichas cambian dos veces durante la misma composición.
- Solo pasa con un teclado que deja la letra en espera dentro del campo, como un teclado físico con tecla muerta "¨". Con el teclado normal del iPhone no pasa: al mantener la "u" no aparece nada en el campo (F-004 §5.4).
- No toca ninguna restricción dura (C-XXX).
- Entra en conflicto con **CA-23** y **CA-33**. En el segundo, solo si Safari manda los eventos en el orden que se describe abajo.

Lo central resistió. Un barrido de 36 000 ediciones al azar (emojis, ZWJ, selectores de variación, `\r\n`, U+2028, letras en dos piezas, signos raros) no encontró ninguna diferencia entre color y conteo después del filtro.

## Hallazgos
| ID | Qué se rompe | Causa (archivo:línea) | Esperado vs. obtenido | Gravedad propuesta | Restricción o criterio afectado |
|---|---|---|---|---|---|
| BRK-C-1 | Se compone una letra sobre una selección. Mientras la letra está en espera, las fichas cuentan lo que ya se borró de la pantalla y no coinciden con las letras pintadas. Además, las fichas suben y bajan durante la composición | `src/main.ts:37` (`showCounts(pending ? acceptedText : textField.value)`). Mientras hay parte pendiente, se cuenta `acceptedText` completo, también la parte seleccionada que la composición ya quitó del campo. Si solo se borró algo, `findPending` (`src/coloredText.ts:37`) devuelve `undefined` y se cuenta el campo. Por eso el conteo cambia de fuente a mitad de la composición | **Caso:** "casa", "asa" seleccionado, letra "¨" en espera → campo "c¨".<br>**Esperado:** fichas 0/1/0/0, igual que las letras pintadas (solo la "c" azul), y sin cambios mientras se compone.<br>**Obtenido:** fichas **2/2/0/0** y 1 letra pintada. La secuencia de las fichas es 2/2 → 0/1 (se borra la selección) → **2/2** (aparece la "¨") → 1/1 (entra la "ü") | **Baja**: solo con teclados que componen dentro del campo y por un momento; al entrar la letra todo cuadra | **CA-23** (los caracteres de cada color = su ficha). **CA-33** ("los conteos no cambian" mientras se compone), si Safari manda primero el borrado de la selección con `isComposing` (ver sospecha 3). Ninguna C-XXX |

## Reproducciones
### BRK-C-1
Archivo `tests/unit/BRK-C-vs003.test.ts`, ejecutado solo con `npx vitest run tests/unit/BRK-C-vs003.test.ts`.
- La prueba copia, línea por línea, lo que hace `refreshScreen` en `src/main.ts:35-38`, porque `main.ts` necesita una página y la unitaria corre en Node.
- Usa solo las interfaces públicas del plan §5: `findPending`, `paintPieces`, `countCharacters` y `applyInput`.

```ts
// Breaker-code, VS-003, round 1. Reproductions with the public interfaces of plan §5.
// main.ts needs a page, so its refreshScreen (src/main.ts:35-38) is copied here line by line:
//   const pending = findPending(acceptedText, textField.value);
//   showCounts(pending ? acceptedText : textField.value);
//   showColoredText(coloredText, paintPieces(textField.value, pending));
import { describe, expect, test } from "vitest";
import { findPending, paintPieces } from "../../src/coloredText";
import { countCharacters, type CharacterCounts } from "../../src/counting";
import { applyInput } from "../../src/inputFilter";

const DIAERESIS_ALONE = "\u{00A8}"; // the accent that waits for its letter (dead key)

// What the cards show (src/main.ts:35-37).
function cards(accepted: string, field: string): CharacterCounts {
  const pending = findPending(accepted, field);
  return countCharacters(pending ? accepted : field);
}

// How many letters of each color the layer shows (src/main.ts:38); an emoji counts in "other".
function colored(accepted: string, field: string): CharacterCounts {
  const counts: CharacterCounts = { vowel: 0, consonant: 0, digit: 0, other: 0 };
  for (const { paint } of paintPieces(field, findPending(accepted, field))) {
    if (paint === null) continue;
    counts[paint === "char--emoji" ? "other" : (paint.slice(6) as keyof CharacterCounts)] += 1;
  }
  return counts;
}

const c = (vowel: number, consonant: number, digit = 0, other = 0) => ({ vowel, consonant, digit, other });

describe("BRK-C-1 — composing a letter over a selection: the cards keep counting the deleted letters", () => {
  // "casa" accepted; "asa" selected; a keyboard that composes (dead key "¨", then "u")
  // replaces the selection with the letter in wait. The field shows "c¨": "asa" is gone.
  const accepted = "casa";
  const field = `c${DIAERESIS_ALONE}`;

  test("BRK-C-1 — the cards equal the colored letters on screen (CA-23)", () => {
    expect(colored(accepted, field)).toEqual(c(0, 1)); // only the blue "c" is colored
    expect(cards(accepted, field)).toEqual(colored(accepted, field)); // gets 2/2: "asa" still counted
  });

  test("BRK-C-1 — the cards do not change while the letter is being composed (CA-33)", () => {
    // Step 1, the selection is deleted by the composition (field "c"): nothing pending yet.
    const afterDelete = cards(accepted, "c");
    // Step 2, the letter in wait appears (field "c¨"), still composing.
    const whileWaiting = cards(accepted, field);

    expect(afterDelete).toEqual(c(0, 1));
    expect(whileWaiting).toEqual(afterDelete); // gets 2/2: the cards go back up while composing
  });

  test("BRK-C-1 — control: when the letter enters, both agree", () => {
    const entered = applyInput("c", "cü", 2).text;

    expect(entered).toBe("cü");
    expect(cards(entered, entered)).toEqual(c(1, 1));
    expect(colored(entered, entered)).toEqual(c(1, 1));
  });
});

// Resisted (kept green on purpose): after the filter, the colors and the cards never disagree.
const POOL = [
  "a", "á", "á", "ñ", "ü", "Ü", "b", "ñ", "y", "K", "1", "²", "½", "ª", " ", "\n",
  "\t", "\r\n", " ", " ", "​", "‍", "️", "︎", "⃣", "1️⃣",
  "#⃣", "😀", "😀︎", "👨‍👩‍👧", "🇨", "🇴", "🇨🇴", "©", "©️", "❤", "👍🏽", "🏽",
  "́", "´", "¨", "؀", "ç", "α", "٣", "!", "<b>", "`", ";", "Ω", "ﬁ", "ß", "ſ",
];

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 2 ** 32;
  };
}

test("BRK-C resisted — 3000 random edits through applyInput: colors = cards and the text stays NFC", () => {
  const random = rng(7);
  const bad: string[] = [];
  for (let run = 0; run < 3000; run += 1) {
    let text = "";
    for (let step = 0; step < 12; step += 1) {
      const piece = POOL[Math.floor(random() * POOL.length)]!;
      const at = Math.floor(random() * (text.length + 1));
      text = applyInput(text, text.slice(0, at) + piece + text.slice(at), at + piece.length).text;
      const joined = paintPieces(text).map((p) => p.text).join("");
      if (
        JSON.stringify(countCharacters(text)) !== JSON.stringify(colored(text, text)) ||
        text !== text.normalize("NFC") ||
        joined !== text
      ) {
        bad.push(JSON.stringify(text));
      }
    }
  }
  expect(bad).toEqual([]);
});
```

Salida (2 fallan, como se espera; el control y la prueba de lo que resistió pasan):
```
 ❯ tests/unit/BRK-C-vs003.test.ts (4 tests | 2 failed) 1350ms
     × BRK-C-1 — the cards equal the colored letters on screen (CA-23) 10ms
     × BRK-C-1 — the cards do not change while the letter is being composed (CA-33) 1ms

 FAIL  ... > BRK-C-1 — the cards equal the colored letters on screen (CA-23)
AssertionError: expected { vowel: 2, consonant: 2, …(2) } to deeply equal { vowel: +0, consonant: 1, …(2) }
-   "consonant": 1,
+   "consonant": 2,
-   "vowel": 0,
+   "vowel": 2,
 ❯ tests/unit/BRK-C-vs003.test.ts:39:36

 FAIL  ... > BRK-C-1 — the cards do not change while the letter is being composed (CA-33)
AssertionError: expected { vowel: 2, consonant: 2, …(2) } to deeply equal { vowel: +0, consonant: 1, …(2) }
 ❯ tests/unit/BRK-C-vs003.test.ts:49:26

 Test Files  1 failed (1)
      Tests  2 failed | 2 passed (4)
```

**Lo que se vería en pantalla** (para que el Manager lo reproduzca en navegador si quiere). Se usa un teclado físico con tecla muerta "¨", o cualquier teclado que deje la letra en espera dentro del campo:
1. Escribir "casa" y seleccionar "asa".
2. Pulsar "¨". El campo muestra **"c¨"**, con la "c" en azul y la "¨" en el color del texto.
3. Las fichas dicen **Vocales 2 · Consonantes 2 · Números 0 · Otros 0**.
4. Pulsar "u". Queda "cü" y las fichas pasan a 1 · 1 · 0 · 0.

En WebKit de Playwright se puede simular con CDP/`Input.imeSetComposition` o despachando `compositionstart`/`input` con `isComposing: true` sobre una selección.

**Corrección posible** (la decide el Manager): contar lo que queda del campo sin la parte pendiente, es decir `fieldText.slice(0, start) + fieldText.slice(end)`, en vez de `acceptedText`. Así las fichas cuadran con los colores y no suben y bajan. En el caso normal (nada seleccionado), ese texto es igual a `acceptedText`, salvo cuando la parte pendiente se agrandó a una letra entera ("a" + tilde suelta). Ese caso habría que decidirlo.

## Sospechas sin confirmar
1. **Emoji con selector de texto (U+FE0E) pintado con el color del texto, no en morado.** `isEmoji` (`src/coloredText.ts:4`) marca como emoji todo lo que tenga `Emoji_Presentation`, aunque lleve U+FE0E, que pide dibujarlo como letra. El filtro (`inputFilter.ts`, sin cambios en la slice) deja pasar el U+FE0E pegado a un emoji: `applyInput("", "⚽︎", 3)` lo conserva.
   - **Comprobado en unitaria:** `isEmoji("⚽︎") === true`, así que el carácter recibe `char--emoji`, sin regla de color, y hereda `--color-text`.
   - **Sin confirmar:** si Safari del iPhone dibuja "⚽︎" como letra en blanco y negro, se vería un "Otro" contado en el color del texto, que es el de la letra a medio componer, y no en morado (CA-23).
   - **Cómo confirmarlo:** pegar "⚽︎" en el iPhone y mirar si se ve a color o en negro.
   - Es parecido al borde que espera "Símbolos que el iPhone puede dibujar como emoji sin selector", pero aquí la página **sí sabe** que se pidió letra.
2. **Ligaduras ("fi", "fl") distintas entre el campo y la capa.**
   - **Qué pasa:** la geometría compartida (`src/styles.css`, bloque `.field, .colored-text`) apaga el kerning, pero no las ligaduras (`font-variant-ligatures`). En el `<textarea>` "fi" es un solo tramo de texto. En la capa, la "f" y la "i" van en `span` distintos, con colores distintos, y WebKit puede no unirlas.
   - **Consecuencia posible:** si la letra del sistema tiene esas ligaduras y su ancho difiere, el cursor y la selección (del campo transparente) quedarían corridos respecto de las letras pintadas después de "fi".
   - **Por qué no lo confirmé:** no lo pude medir sin navegador.
   - **Cómo confirmarlo:** la prueba de alineación de TC-074 con "fila flor fino oficina".
3. **Orden de eventos de BRK-C-1 en Safari.** La parte CA-33 de BRK-C-1 (2/2 → 0/1 → 2/2) supone que, al empezar una composición sobre una selección, Safari manda primero un `input` de borrado (`deleteByComposition`) con `isComposing: true`. Ese `input` va por `refreshScreen` sin filtro (`src/main.ts:97`) y, como solo hubo borrado, cuenta el campo. Si Safari no manda ese paso aparte, queda solo la parte CA-23 del hallazgo (fichas 2/2 con 1 letra pintada).
4. **U+2028 / U+2029 al final del texto.** La capa agrega `<br>` solo si el texto termina en `"\n"` (`src/coloredText.ts:69`). Los separadores U+2028 y U+2029 entran por el filtro (son espacio, sin color). Si el `<textarea>` de WebKit muestra una línea vacía extra después de uno de ellos al final, como hace con `"\n"`, la capa quedaría una línea más corta. Con más de 5 líneas y desplazado abajo del todo, sus letras quedarían corridas. No lo pude ver sin navegador.

## Lo que revisé y resistió
- **`classifyCharacters` contra `countCharacters`** (`src/counting.ts:24-40`). El conteo normaliza todo el texto a NFC y la pintura normaliza grafema por grafema, así que podrían no coincidir. Probé 36 000 ediciones al azar a través de `applyInput` (letras en dos piezas, Kelvin, Ω, U+1FEF, U+037E, ZWJ, FE0E/FE0F, U+20E3, banderas sueltas, modificadores de piel, Prepend U+0600, `\r\n`, U+2028, U+00A0, "ﬁ", "ß", "ſ").
  - Siempre hubo los mismos números por color que en las fichas.
  - El texto aceptado siempre quedó en NFC.
  - Las piezas, unidas, siempre dan el texto exacto.
  - Por qué resiste: el filtro quita toda marca combinante fuera de un emoji, así que nada se compone de nuevo en la unión entre lo anterior y lo nuevo.
- **`findPending`** (`src/coloredText.ts:34-43`):
  - `commonEnd` nunca se mete en el inicio común (`"aa"` → `"aaa"`, `"llama"` → `"lllama"`).
  - El rango siempre cumple `start < end ≤ length`, y `containing(end - 1)` nunca queda fuera.
  - Una mitad de surrogate (😀 → 😁) se agranda a la letra entera.
  - Cuando la letra en espera es igual a su vecina (`"casa"` → `"caasa"`), queda sin color la otra "a". Como las dos letras se ven iguales, no cambia nada en pantalla.
  - Si solo se borró algo, devuelve `undefined` (ver BRK-C-1 para lo que eso implica en las fichas).
- **`paintPieces` con parte pendiente.** Clasifica por separado lo de antes y lo de después. Como el corte cae en un borde de letra del texto completo, cada lado se parte igual que en el texto entero. Probé banderas: con `"🇦🇨🇴🇪🇸"` la parte de después queda `[🇴🇪][🇸]`, igual que en el texto entero.
- **`showColoredText`** (`src/coloredText.ts:66-71`):
  - Usa `textContent` y `createTextNode`, nunca `innerHTML`: `"<b>"` y `"&amp;"` se muestran como texto.
  - Agrega `<br>` solo cuando el último trozo termina en `"\n"`. `"\r\n"` no llega, porque el `<textarea>` lo convierte en `"\n"`.
  - Con el texto vacío no queda nada en la capa.
- **`isEmoji` / `paintFor`.** `char--emoji` solo se da a un carácter del grupo `other`: ninguna letra ni dígito puede perder su color por parecer emoji. `"1️"` sin U+20E3 pierde el selector en el filtro y queda como dígito naranja. `"1️⃣"` y `"#⃣"` son emoji y suman en Otros.
- **Tope de 100.** No cambió en la slice (`inputFilter.ts` sin diff). La letra 101 en espera se ve sin color y no se cuenta, y al terminar la composición el filtro la rechaza.
- **Desajuste entre campo y capa.** Todas las escrituras a `textField.value` llaman a `refreshScreen`: `filterChange`, `undoStaleHistory` y `pageshow`. La capa siempre recibe el texto completo del campo. `followScroll` corre después de pintar y en cada `scroll`.
- **Fuera de alcance de la slice:** una mitad de surrogate suelta (`"\uD83D"`) pasa el filtro y se pinta morada. Es de `inputFilter.ts` (VS-001, sin cambios aquí) y no se puede producir desde el portapapeles del iPhone, que guarda texto bien formado. Lo dejo anotado; no es hallazgo.

## Lecciones propuestas
- Cuando la pantalla toma dos fuentes distintas, una para las fichas (`acceptedText`) y otra para los colores (`textField.value`), probar la coherencia también en los estados de paso: componer sobre una selección, o un borrado a mitad de la composición. No basta con el estado final. Por qué: el barrido del estado final salió limpio y el único desajuste apareció en el estado intermedio.

STATUS: DONE
