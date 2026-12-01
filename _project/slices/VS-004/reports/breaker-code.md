# Ronda 1 — breaker-code — VS-004
**Fecha:** 2026-12-01 · **Commit:** `9f563fa` (punta de `feature/VS-004-aviso-amable`) · **Base:** `main`

## Resumen
**1 hallazgo, gravedad Baja.** BRK-C-1: algunos caracteres **invisibles** (el CGJ U+034F, los selectores de variación U+E0100–U+E01EF y el selector mongol U+180B; U+180C y U+180D son de la misma clase, pero no los corrí) pegados detrás de una letra del español **borran todo el texto** y muestran "Esa letra es de otro idioma". Con el selector U+FE0F, que también es invisible, la misma letra entra en silencio. Ya pasaba antes (VS-001), pero esta slice lo agrava: antes se perdía una letra en silencio y ahora se borra todo y sale un mensaje equivocado. Es muy poco probable con el teclado del iPhone.
El resto del código nuevo resistió: la regla del aviso es **la misma** del filtro (no hay dos versiones), la letra ajena no puede quedar fuera de la parte que se revisa, y el temporizador y `pageshow` no dejan avisos colgados. Además dejo 3 observaciones sobre reglas que el contrato no cubre, para que decida el usuario. No son hallazgos.

Pruebas: `tests/unit/BRK-C-vs004.test.ts`. Corrí solo ese archivo con `npx vitest run tests/unit/BRK-C-vs004.test.ts`: 4 en rojo (BRK-C-1) y 12 en verde (control, sondas que resistieron y observaciones), igual en las 3 corridas.

## Hallazgos
| ID | Qué se rompe | Causa (archivo:línea) | Esperado vs. obtenido | Gravedad propuesta (Alta/Media/Baja) | Restricción o criterio afectado |
|---|---|---|---|---|---|
| BRK-C-1 | Con "casa" escrita, pegar una "a" que trae pegado un carácter invisible (CGJ U+034F, selector de variación U+E0100…U+E01EF o selector mongol U+180B) **borra todo**, deja 0/0/0/0 y muestra "¡Uy! Esa letra es de otro idioma…". En pantalla el niño ve una "a" normal, así que el mensaje no tiene sentido. Con el selector U+FE0F, también invisible, entra "a" en silencio | `src/inputFilter.ts:12`: `INVISIBLE` quita `[\u{FE00}-\u{FE0F}]`, pero no los selectores del suplemento (U+E0100–U+E01EF), ni el CGJ, ni los de mongol, que son marcas (`\p{Mn}`) invisibles. Por eso, en `src/inputFilter.ts:34-35` (`isForeignLetter`), "a" + invisible es "una letra que no es exactamente del español", y `src/inputFilter.ts:110` (en el diff) devuelve el borrado con aviso. En `main` (`keepAllowed`) el mismo carácter se descartaba en silencio | **Esperado** (como con U+FE0F, y como pide §4 de VS-004: "los invisibles siguen en silencio"): `applyInput("casa", "casaa"+inv, …)` = `{ text: "casaa", cursor: 5 }`, sin `notice`. **Obtenido:** `{ text: "", cursor: 0, notice: true }` en las 4 variantes | **Baja.** *Impacto:* se pierde todo lo escrito y el niño lee un mensaje que no corresponde: es la letra "a". *Probabilidad:* muy baja. El teclado del iPhone en español no produce estos caracteres; solo llegarían pegando texto copiado de fuentes raras (selectores de variación de ideogramas o texto hebreo con CGJ) y justo detrás de una letra del español | §4 de VS-004 (los invisibles siguen en silencio) · C-015 · riesgo R-8 del plan ("un rechazo silencioso se vuelve aviso por error: un invisible") · C-011 (el aviso es solo para letras de otro idioma) |

**Más grave de lo que suponía la lista:** VS-004 §4 da por hecho que los invisibles siguen en silencio, y TC-085/TC-089 solo prueban U+200B, U+200D, U+2060, U+FEFF, U+00AD y U+FE0F. No es un borde que espera ni deuda registrada (`tech-debt.md` no lo nombra; VS-001 `breaker-user.md:168` solo probó U+180B y U+E0100 **sueltos**, que siguen en silencio).

**Pendiente de decisión del usuario o del Manager:** qué debe pasar exactamente. Mi reproducción exige lo mismo que con U+FE0F: se va el invisible y entra la "a". Si se prefiere el comportamiento de `main` (no entra nada, en silencio), la aserción pasa a `{ text: "casa", cursor: 4 }`. Las dos opciones cumplen lo esencial: **sin aviso y sin borrar**.

## Reproducciones
### BRK-C-1
Archivo autónomo. Corre solo con `npx vitest run tests/unit/BRK-C-vs004.test.ts`, en `tests/unit/` porque `vitest.config.ts` solo incluye `src/**` y `tests/unit/**`.

```ts
import { describe, expect, test } from "vitest";
import { applyInput, hasForeignLetter } from "../../src/inputFilter";

// Characters built from their codes (L-009, L-018).
const VS16 = String.fromCodePoint(0xfe0f); // variation selector 16: INVISIBLE removes it
const CGJ = String.fromCodePoint(0x034f); // combining grapheme joiner (invisible, Mn)
const VS17 = String.fromCodePoint(0xe0100); // variation selector 17 (invisible, Mn)
const VS256 = String.fromCodePoint(0xe01ef); // variation selector 256 (invisible, Mn)
const MONGOLIAN_FVS1 = String.fromCodePoint(0x180b); // free variation selector 1 (invisible, Mn)

describe("BRK-C-1 — an invisible glued to a Spanish letter clears the whole text with the notice", () => {
  // Control: with variation selector 16 the invisible goes away and the "a" gets in, silently.
  test("control: casa + a + VS16 keeps casaa, no notice", () => {
    expect(applyInput("casa", `casaa${VS16}`, 6)).toStrictEqual({ text: "casaa", cursor: 5 });
  });

  test.each([
    { name: "combining grapheme joiner U+034F", invisible: CGJ },
    { name: "variation selector 17 U+E0100", invisible: VS17 },
    { name: "variation selector 256 U+E01EF", invisible: VS256 },
    { name: "Mongolian free variation selector U+180B", invisible: MONGOLIAN_FVS1 },
  ])("BRK-C-1 — casa + a + $name keeps casaa like VS16, no notice", ({ invisible }) => {
    const next = `casaa${invisible}`;
    expect(applyInput("casa", next, next.length)).toStrictEqual({ text: "casaa", cursor: 5 });
    expect(hasForeignLetter(`a${invisible}`)).toBe(false);
  });
});
```

Salida (igual en las 3 corridas, 13:30:08, 13:30:28 y 13:30:31): `4 failed | 12 passed (16)`. Las 4 fallan en la primera aserción, que es la que importa:

```
AssertionError: expected { text: '', cursor: +0, notice: true } to strictly equal { text: 'casaa', cursor: 5 }
-   "cursor": 5,
-   "text": "casaa",
+   "cursor": 0,
+   "notice": true,
+   "text": "",
 ❯ tests/unit/BRK-C-vs004.test.ts:24:51
```
El control (U+FE0F) pasa: entra `casaa`, sin `notice`. Con el orden inverso de las aserciones (primera corrida), la de `hasForeignLetter` falla con `expected true to be false`: la misma causa vista desde la otra función pública.

**Cómo se vería en el celular (lo reproduce el Manager si quiere):** en la preview, escribir `casa` y pegar en el campo el texto `a` + U+034F (o `a` + U+E0100), copiado por ejemplo desde una página con `"a͏"`. Esperado: `casaa` y 3/2/0/0, sin mensaje. Obtenido: campo vacío, 0/0/0/0 y el aviso.

## Sospechas sin confirmar
- **Escribir dentro de una tecla de número deja "a" + signo de tecla en el texto.** Con `1️⃣` aceptado y el cursor **entre** U+FE0F y U+20E3, escribir "a" da `"1a\u{20E3}"` (sonda en verde en mi archivo, "observations"). Por la tabla de §5.2, `a\u{20E3}` es letra de otro idioma, pero entra sin aviso. La causa, previa a esta slice: `src/inputFilter.ts:105` acepta el sufijo `"\u{20E3}"` porque `previousText.endsWith(...)` no exige un borde de carácter. **No confirmado:** no sé si Safari del iPhone puede dejar el cursor dentro de un carácter compuesto (normalmente salta el carácter entero). Solo se demostraría en el navegador, y eso le toca al breaker-user o al Manager.
- **Una letra pegada después de un emoji se descarta en silencio.** La letra tailandesa U+0E33 (es letra, `Lo`, pero se pega al carácter anterior): `"1\u{0E33}"` pide aviso y `"😀\u{0E33}"` entra como `😀` sin aviso (sondas en verde). Cumple el contrato de §5.2: lo que va **después** del emoji no se juzga. Pero contradice C-011 ("letra de otro idioma → aviso"). Es casi imposible en la práctica; si se quiere aviso, es un cambio de la regla y lo decide el usuario.
- **La ligadura "ﬁ" de un PDF borra todo con aviso.** Pegar `"\u{FB01}esta"` (lo que da copiar "fiesta" de muchos PDF) borra todo y dice "letra de otro idioma" (sonda en verde). Cumple la regla, porque "ﬁ" no es exactamente una letra del español, como la "Ａ" de ancho completo de la tabla. Pero el mensaje puede confundir a quien pega un texto en español desde un PDF. **Pregunta de regla para el usuario**, no defecto.

## Lo que revisé y resistió
- `hasForeignLetter` y `keepAllowed` (`src/inputFilter.ts:34-45`, `:71-75`): las dos usan la **misma** `isForeignLetter`, sobre el mismo `removeInvisibles(splitCharacter(...).judged)`. Ninguna letra puede avisar en un lado y entrar en el otro, salvo la diferencia de BRK-C-1, que es de `INVISIBLE` y afecta igual a las dos. ª y º no avisan (`SPANISH_LETTER` las incluye; sonda "1.ª 2.º" en verde).
- **La letra ajena no puede quedar fuera de `added`** (`src/inputFilter.ts:105-110`): `before` coincide carácter por carácter con el texto aceptado (`findNewStart`) y `after` es un sufijo del texto aceptado, que nunca tiene letras ajenas. La sonda de rehacer o soltar lejos del cursor (`"çcasa"` con cursor 5 y `"casça"` con cursor 0) borra con aviso.
- **Invisibles dentro del carácter** (ZWJ): `"e‍̀"` se juzga como "è" (aviso) y `"a‍́"` como "á" (entra), en `hasForeignLetter` y en el filtro por igual.
- **Emoji que es letra:** "ℹ️" (U+2139 es `Ll` y pictograma) entra sin aviso, porque `splitCharacter` lo toma como emoji antes de juzgar la letra.
- **Largo** (`src/inputFilter.ts:109-110`): el aviso va antes del recorte. Un pegado de 200 000 "a" + "ç" borra con aviso en menos de 3 s (sonda en verde). El tester ya cubre 100/101 (TC-097).
- **Borrar no avisa:** `applyInput("casa", "", 0)` = `{ text: "", cursor: 0 }`, sin `notice`.
- `src/main.ts:69-70` (`applyChange`): con `notice` devuelve el resultado tal cual. Sin `notice` mantiene el rechazo silencioso sobre la selección, como en `main`. `selected` se reinicia en `filterChange`.
- `src/main.ts:73-87` (`filterChange`): con aviso, el texto (`""`) siempre difiere del campo, que tiene la letra ajena, así que siempre reescribe y marca `isHistoryStale`. Deshacer y rehacer vuelven a `acceptedText = ""` (`undoStaleHistory`) y no llaman `showNotice`. Después de `compositionend`, el `input` que manda Safari llega con el campo ya vacío: `applyInput("", "", 0)` devuelve `added === ""` y no avisa otra vez.
- `src/main.ts:108-113` (`pageshow`): quita el aviso y cancela el temporizador, también en la carga normal (región vacía, sin efecto).
- `src/notice.ts`: un solo temporizador del módulo. `showNotice` lo cancela antes de crear otro (no se acumulan) y `hideNotice` lo cancela siempre. `clearTimeout(undefined)` no falla. El texto entra con `createTextNode` y `replaceChildren`, sin HTML.
- `src/styles.css` e `index.html`: solo presentación y la región `role="status"`. No hay lógica que romper desde el código (lo visual es del breaker-user y del designer).

## Lecciones propuestas
- **Una lista de "invisibles" escrita a mano debe salir de la propiedad Unicode completa, no de los casos conocidos.** `INVISIBLE` cubre U+FE00–U+FE0F pero no los demás selectores de variación (U+E0100–U+E01EF), ni el CGJ, ni los de mongol, aunque su comentario dice "variation selectors". Cuando un rechazo cambia de consecuencia (de "no entra" a "se borra todo"), los huecos viejos de una lista pesan más. — **Por qué:** en esta slice, un hueco inofensivo de VS-001 pasó a borrar todo el texto.

## Autorrevisión
**Rondas:** 2 · **Ronda 1:** 2 ❌ → (a) el punto 4: la reproducción fallaba primero en la aserción de `hasForeignLetter` y no mostraba el borrado; puse primero la de `applyInput` y la corrí otra vez. (b) El punto 7: el código del reporte debía correr solo; quedó con sus imports y sin depender de las sondas. · **Ronda 2:** 1 ❌, que depende de una decisión (punto 10: el valor exacto esperado)

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | Cada categoría revisada | ✅ | Matriz de abajo |
| 2 | Lo que llama al código nuevo | ✅ | `applyChange`, `filterChange`, `undoStaleHistory`, la doble llamada `compositionend` + `input`, `pageshow`, `findNewStart`, `takeWhileItFits` y `refreshScreen`/`findPending` con texto vacío (`src/main.ts:36-42`). Nada de antes se rompió, salvo la consecuencia más grave de BRK-C-1 |
| 3 | No repetí al tester | ✅ | Su TC-085/TC-089 prueba U+200B, U+200D, U+2060, U+FEFF, U+00AD y U+FE0F, sueltos o con emoji. Ningún caso de letra del español + U+034F, U+E0100 o U+180B |
| 4 | Cada reproducción falla por la razón dicha | ✅ | Aserción exacta: `expected { text: '', cursor: +0, notice: true } to strictly equal { text: 'casaa', cursor: 5 }` en `:24:51` |
| 5 | Cada variante en prosa, corrida | ✅ | U+034F, U+E0100, U+E01EF y U+180B (rojos) y U+FE0F (control, verde). U+180C y U+180D se nombran solo como rango, sin afirmar un resultado. Las variantes de "Sospechas" son sondas en verde del mismo archivo |
| 6 | 3 corridas | ✅ | 3 de 3, `4 failed | 12 passed` (13:30:08, 13:30:28, 13:30:31) |
| 7 | Código completo y autónomo | ✅ | El bloque de BRK-C-1 trae sus imports y constantes y solo usa `applyInput` y `hasForeignLetter` (interfaces de §5.2) |
| 8 | Nada fuera de alcance, borde que espera ni deuda | ✅ | §4 dice que los invisibles **siguen en silencio**: BRK-C-1 es justo que no lo hacen. No está en §6 ni en `tech-debt.md` (búsqueda de `034F`, `E0100`, `180B`). Se dice que es más grave de lo supuesto |
| 9 | Impacto y probabilidad | ✅ | En la fila: pierde todo y lee un mensaje equivocado · muy baja |
| 10 | Prueba del coder | ❌ (decisión) | Sí sirve como su prueba en rojo, **si** el usuario elige "entra la a, como con U+FE0F". Si elige el silencio de `main`, cambia una línea (`{ text: "casa", cursor: 4 }`). Lo dejo dicho en "Pendiente de decisión" |
| 11 | Prueba del usuario | ✅ | "Qué se rompe" lo dice como se ve: el campo se vacía y aparece "Esa letra es de otro idioma" por una "a" |
| 12 | Causa existe y está en el diff | ✅ | `src/inputFilter.ts:34-35` (`isForeignLetter`, nueva) y `:110` (borrado, nuevo) están en el diff. `:12` (`INVISIBLE`) es de antes y lo usan las nuevas `removeInvisibles` y `hasForeignLetter`. Nada de estilo ni de seguridad |

**Matriz categoría × archivo:**

| Categoría | `src/inputFilter.ts` | `src/main.ts` | `src/notice.ts` | `src/styles.css` | `index.html` |
|---|---|---|---|---|---|
| Validación (entradas raras, invisibles, marcas, emojis, ligaduras) | **BRK-C-1**; resto resistió (ZWJ, ℹ️, ª/º, Prepend) | Resistió (`notice` pasa tal cual por `applyChange`) | No aplica: no recibe entrada del usuario | No aplica: sin lógica | No aplica: solo la región |
| Límites (100/101, vacío, cursor 0, selección completa) | Resistió (aviso antes del recorte, vacío sin aviso; 100/101 ya del tester) | Resistió (selección completa con `notice`) | Resistió (un solo temporizador, se reinicia) | No aplica | No aplica |
| Valores exactos (conteos tras borrar) | Resistió (`""` → 0/0/0/0) | Resistió (`refreshScreen` con `acceptedText = ""`) | No aplica | No aplica | No aplica |
| Fechas y tiempo | No aplica (la app no usa fechas) | Resistió (`pageshow` cancela) | Resistió (`clearTimeout` antes y al quitar) | No aplica | No aplica |
| Base de datos / concurrencia | No aplica (C-010). Eventos seguidos: `compositionend` + `input` resistió | Resistió (el segundo `input` no vuelve a avisar) | Resistió (avisos seguidos: uno solo) | No aplica | No aplica |
| Errores (qué ve el usuario, se pierde lo escrito) | BRK-C-1 (pierde todo sin razón); `hasForeignLetter` no lanza con `""` ni con 200 000 caracteres | Resistió (deshacer no trae la letra ni otro aviso) | Resistió (sin `innerHTML`) | No aplica | No aplica |
| Catálogo edge-cases §3/§5 (C-011, C-014, C-015, C-016) | C-015: BRK-C-1; C-011 y C-014: resistió; C-016 reemplazada: lo prueba el tester | — | — | — | — |

STATUS: DONE
