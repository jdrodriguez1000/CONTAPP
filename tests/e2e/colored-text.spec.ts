import { test, expect, type Page } from "@playwright/test";
import {
  countsOf,
  expectColorsAligned,
  expectFieldTextHidden,
  expectPainted,
  recordChanges,
  recordedChanges,
} from "./color-helpers";
import {
  expectNoNotice,
  expectNothingStored,
  expectRejected,
  openApp,
  paste,
  readCounts,
  type,
  type App,
} from "./field-helpers";
import { COLORS, computed } from "./group-helpers";

// F-004: each character of the field in the color of its group (plan VS-003 P-3 and
// §5.1). Counts are written as "vowel/consonant/digit/other"; painted text, as in
// color-helpers.ts.

type Scheme = "light" | "dark";

const SCHEMES = [
  { scheme: "light", mode: "modo claro" },
  { scheme: "dark", mode: "modo oscuro" },
] as const;
const SIZES = [
  { width: 390, height: 844 },
  { width: 320, height: 568 },
];

const TEXT_COLOR: Record<Scheme, string> = {
  light: "rgb(17, 34, 17)",
  dark: "rgb(245, 245, 238)",
};
const FIELD_BACKGROUND: Record<Scheme, string> = {
  light: "rgb(255, 255, 255)",
  dark: "rgb(28, 46, 32)",
};
const TRANSPARENT = "rgba(0, 0, 0, 0)";

const GRINNING_FACE = "\u{1F600}";
// TC-065: ¡ H o l a , space 2 0 2 6 ! space emoji.
const MIXED_PHRASE = `¡Hola, 2026! ${GRINNING_FACE}`;
const MIXED_PAINTED = "OCVCVO_NNNNO_E";
const FIFTY_PHRASE = "el sol sale y la luna se va a dormir en su camita.";

// Combining marks by their code (L-009).
const ACUTE = String.fromCharCode(0x0301);
const TILDE = String.fromCharCode(0x0303);
const KEYCAP_ONE = `1${String.fromCharCode(0xfe0f, 0x20e3)}`;
const SELECTOR = String.fromCharCode(0xfe0f);
const FAMILY = [0x1f468, 0x1f469, 0x1f467]
  .map((code) => String.fromCodePoint(code))
  .join(String.fromCharCode(0x200d));
const FLAG = String.fromCodePoint(0x1f1e8, 0x1f1f4);
const ARABIC_THREE = String.fromCharCode(0x0663);

// What each letter of the notation must look like (plan §5.1, table of colors). An emoji
// takes the color of the text, never the one of Others: it keeps its own colors.
function expectedLooks(painted: string, scheme: Scheme) {
  const looks: Record<string, { paint: string; color: string }> = {
    V: { paint: "char--vowel", color: COLORS[scheme].vowel },
    C: { paint: "char--consonant", color: COLORS[scheme].consonant },
    N: { paint: "char--digit", color: COLORS[scheme].digit },
    O: { paint: "char--other", color: COLORS[scheme].other },
    E: { paint: "char--emoji", color: TEXT_COLOR[scheme] },
  };
  return [...painted]
    .filter((letter) => letter !== "_")
    .map((letter) => ({ ...looks[letter], fill: looks[letter].color }));
}

// `fill` is the color the letter is really drawn with.
async function spanLooks(page: Page) {
  return page.getByTestId("colored-text").evaluateAll((layers) =>
    layers.flatMap((layer) =>
      [...layer.querySelectorAll("span")].map((span) => {
        const style = getComputedStyle(span);
        return {
          paint: span.className,
          color: style.color,
          fill: style.getPropertyValue("-webkit-text-fill-color"),
        };
      }),
    ),
  );
}

async function expectColoredLetters(page: Page, painted: string, scheme: Scheme) {
  await expectPainted(page, painted);
  expect(await spanLooks(page), "class and color of each painted letter").toEqual(
    expectedLooks(painted, scheme),
  );
}

async function openIn(page: Page, scheme: Scheme, size?: { width: number; height: number }) {
  if (size) await page.setViewportSize(size);
  await page.emulateMedia({ colorScheme: scheme });
  return openApp(page);
}

// Until P-5 the layer does not follow the scroll of the field, so a text of more than 5
// lines is compared at the top, where both are at 0.
async function scrollToTop(app: App) {
  await app.field.evaluate(async (el) => {
    el.scrollTop = 0;
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
  });
}

test('TC-074 — escribir "casa" letra por letra: cada letra entra ya en su color y su ficha cambia en el mismo cambio (C-001)', async ({
  page,
}) => {
  const app = await openApp(page);
  await recordChanges(page);

  await type(app, "casa");

  expect(await recordedChanges(page), "colors and counts at the end of each change").toEqual(
    [
      { value: "c", painted: "C", counts: "0/1/0/0" },
      { value: "ca", painted: "CV", counts: "1/1/0/0" },
      { value: "cas", painted: "CVC", counts: "1/2/0/0" },
      { value: "casa", painted: "CVCV", counts: "2/2/0/0" },
    ].map((change) => ({ ...change, text: change.value })),
  );
  await expectColoredLetters(page, "CVCV", "light");
  await expectNoNotice(app);
});

test('TC-074 — pegar "¡Hola, 2026! 😀" lo pinta entero en el mismo cambio, con 2/2/4/4 (C-001, C-006, C-007, C-008)', async ({
  page,
}) => {
  const app = await openApp(page);
  await recordChanges(page);

  await paste(app, MIXED_PHRASE);

  expect(await recordedChanges(page), "colors and counts at the end of the change").toEqual([
    { value: MIXED_PHRASE, text: MIXED_PHRASE, painted: MIXED_PAINTED, counts: "2/2/4/4" },
  ]);
  await expectNoNotice(app);
});

for (const { scheme, mode } of SCHEMES) {
  test(`TC-074 — ${mode}: cada letra tiene el color de su ficha y el emoji no recibe el morado (C-007)`, async ({
    page,
  }) => {
    const app = await openIn(page, scheme);

    await paste(app, MIXED_PHRASE);

    await expectColoredLetters(page, MIXED_PAINTED, scheme);
    expect(await readCounts(page)).toBe("2/2/4/4");
    // The same color as the number of its card, as the browser gives it.
    for (const [paint, key] of [
      ["char--vowel", "vowel"],
      ["char--consonant", "consonant"],
      ["char--digit", "digit"],
      ["char--other", "other"],
    ]) {
      await expect(page.getByTestId("colored-text").locator(`.${paint}`).first()).toHaveCSS(
        "color",
        await computed(page, `count-${key}`, "color"),
      );
    }
  });

  test(`TC-074 — ${mode}: el cursor va en el color del texto, el texto del campo es transparente y el campo conserva color y fondo`, async ({
    page,
  }) => {
    const app = await openIn(page, scheme);
    await paste(app, "casa");

    const style = await app.field.evaluate((el) => {
      const computedStyle = getComputedStyle(el);
      return {
        caret: computedStyle.caretColor,
        fill: computedStyle.getPropertyValue("-webkit-text-fill-color"),
        color: computedStyle.color,
        background: computedStyle.backgroundColor,
      };
    });

    expect(style).toEqual({
      caret: TEXT_COLOR[scheme],
      fill: TRANSPARENT,
      color: TEXT_COLOR[scheme],
      background: FIELD_BACKGROUND[scheme],
    });
  });
}

// Plan §5.1, "Caja del campo", "Capa de colores" and "Geometría compartida".
const SHARED_STYLES = [
  "font-family",
  "font-size",
  "font-weight",
  "line-height",
  "letter-spacing",
  "word-spacing",
  "tab-size",
  "white-space",
  "overflow-wrap",
  "box-sizing",
  "overflow-y",
  ...["top", "right", "bottom", "left"].flatMap((side) => [
    `border-${side}-width`,
    `padding-${side}`,
  ]),
];

for (const size of SIZES) {
  test(`TC-074 — a ${size.width} px, la capa mide lo mismo que el campo y comparte su letra, relleno y forma de partir líneas`, async ({
    page,
  }) => {
    const app = await openIn(page, "light", size);
    await paste(app, MIXED_PHRASE);
    const layer = page.getByTestId("colored-text");
    await expect(layer, "the layer of colors").toHaveCount(1, { timeout: 1000 });

    const read = await page.evaluate((properties) => {
      const field = document.querySelector('[data-testid="text-field"]') as HTMLElement;
      const colors = document.querySelector('[data-testid="colored-text"]') as HTMLElement;
      const parent = field.parentElement as HTMLElement;
      const styles = (el: Element) => {
        const style = getComputedStyle(el);
        return Object.fromEntries(properties.map((name) => [name, style.getPropertyValue(name)]));
      };
      const box = (el: Element) => {
        const { x, y, width, height } = el.getBoundingClientRect();
        return [x, y, width, height];
      };
      const own = getComputedStyle(colors);
      const center = colors.getBoundingClientRect();
      return {
        field: styles(field),
        layer: styles(colors),
        boxes: { field: box(field), layer: box(colors), parent: box(parent) },
        contract: {
          isNextSibling: field.nextElementSibling === colors,
          layerClass: colors.classList.contains("colored-text"),
          parentClass: parent.classList.contains("field-box"),
          parentPosition: getComputedStyle(parent).position,
          position: own.position,
          pointerEvents: own.pointerEvents,
          background: own.backgroundColor,
          color: own.color,
          borderColor: own.borderTopColor,
        },
        // A touch in the middle of the colors reaches the real field.
        touched: document
          .elementFromPoint(center.x + center.width / 2, center.y + center.height / 2)
          ?.getAttribute("data-testid"),
        moving: [...colors.querySelectorAll("span")].filter((span) => {
          const style = getComputedStyle(span);
          return style.animationName !== "none" || parseFloat(style.transitionDuration) > 0;
        }).length,
        selectionRules: [...document.styleSheets]
          .flatMap((sheet) => [...sheet.cssRules].map((rule) => rule.cssText))
          .filter((css) => css.includes("::selection")),
      };
    }, SHARED_STYLES);

    expect(read.contract).toEqual({
      isNextSibling: true,
      layerClass: true,
      parentClass: true,
      parentPosition: "relative",
      position: "absolute",
      pointerEvents: "none",
      background: TRANSPARENT,
      color: TEXT_COLOR.light,
      borderColor: TRANSPARENT,
    });
    expect(read.layer, "styles of the layer, equal to the ones of the field").toEqual(read.field);
    expect(read.layer).toMatchObject({
      "font-size": "24px",
      "font-weight": "600",
      "white-space": "pre-wrap",
      "overflow-wrap": "break-word",
      "overflow-y": "auto",
      "border-top-width": "2px",
      "border-right-width": "2px",
      "border-bottom-width": "2px",
      "border-left-width": "2px",
    });
    for (const other of ["layer", "parent"] as const) {
      read.boxes[other].forEach((value, index) => {
        expect(
          Math.abs(value - read.boxes.field[index]),
          `${["x", "y", "width", "height"][index]} of the ${other} against the field`,
        ).toBeLessThanOrEqual(0.5);
      });
    }
    expect(read.touched, "element under a touch on the colors").toBe("text-field");
    expect(read.moving, "painted letters with animation or transition").toBe(0);
    expect(read.selectionRules, "own ::selection rules").toEqual([]);
  });

  for (const { what, text, painted } of [
    { what: '"¡Hola, 2026! 😀"', text: MIXED_PHRASE, painted: MIXED_PAINTED },
    {
      what: "la frase de 50, que pasa de línea entre palabras",
      text: FIFTY_PHRASE,
      painted: "VC_CVC_CVCV_C_CV_CVCV_CV_CV_V_CVCCVC_VC_CV_CVCVCVO",
    },
    {
      what: '100 "m", una palabra que se parte dentro del ancho (arriba del todo)',
      text: "m".repeat(100),
      painted: "C".repeat(100),
    },
  ]) {
    test(`TC-074 — a ${size.width} px, cada color cae sobre su letra: ${what}`, async ({
      page,
    }) => {
      const app = await openIn(page, "light", size);
      await paste(app, text);
      await expectPainted(page, painted);
      await scrollToTop(app);

      await expectColorsAligned(app);
    });
  }
}

// L-045: the measuring tool must bite. If this passes with the colors moved, the three
// tests above prove nothing.
for (const { axis, shift } of [
  { axis: "a un lado", shift: "2px 0px" },
  { axis: "hacia abajo", shift: "0px 2px" },
]) {
  test(`TC-074 — control de la herramienta: con la capa corrida 2 px ${axis}, la medida de alineación falla`, async ({
    page,
  }) => {
    const app = await openApp(page);
    await paste(app, MIXED_PHRASE);
    const layer = page.getByTestId("colored-text");
    await expect(layer, "the layer of colors").toHaveCount(1, { timeout: 1000 });

    await layer.evaluate((el, value) => (el as HTMLElement).style.setProperty("translate", value), shift);

    await expect(expectColorsAligned(app)).rejects.toThrow(/the colors are off their letters/);
  });
}

// P-3: the E2E part of TC-067, TC-068, TC-069 and TC-071. Each text is pasted in the
// empty field. `value` is what stays in the field when it is not the pasted text.
const PASTED: {
  tc: string;
  what: string;
  text: string;
  value?: string;
  painted: string;
  counts: string;
}[] = [
  ...[
    { what: '"pingüino"', text: "pingüino", painted: "CVCCVVCV", counts: "4/4/0/0" },
    { what: '"canción"', text: "canción", painted: "CVCCVVC", counts: "3/4/0/0" },
    { what: '"ÁRBOL"', text: "ÁRBOL", painted: "VCCVC", counts: "2/3/0/0" },
    { what: '"árbol"', text: "árbol", painted: "VCCVC", counts: "2/3/0/0" },
    { what: '"ANA"', text: "ANA", painted: "VCV", counts: "2/1/0/0" },
    { what: '"ana"', text: "ana", painted: "VCV", counts: "2/1/0/0" },
  ].map((row) => ({ tc: "TC-067", ...row })),
  ...[
    { what: '"Ñandú"', text: "Ñandú", painted: "CVCCV", counts: "2/3/0/0" },
    { what: '"niño"', text: "niño", painted: "CVCV", counts: "2/2/0/0" },
    { what: '"y"', text: "y", painted: "C", counts: "0/1/0/0" },
    { what: '"rey"', text: "rey", painted: "CVC", counts: "1/2/0/0" },
    { what: '"Yo"', text: "Yo", painted: "CV", counts: "1/1/0/0" },
    { what: '"chorro"', text: "chorro", painted: "CCVCCV", counts: "2/4/0/0" },
    { what: '"llave"', text: "llave", painted: "CCVCV", counts: "2/3/0/0" },
  ].map((row) => ({ tc: "TC-068", ...row })),
  ...[
    { what: '"2026"', text: "2026", painted: "NNNN", counts: "0/0/4/0" },
    { what: '"a1b2"', text: "a1b2", painted: "VNCN", counts: "1/1/2/0" },
    { what: '"¿?¡!,.@#"', text: "¿?¡!,.@#", painted: "OOOOOOOO", counts: "0/0/0/8" },
    { what: '"©®™" sin selector de emoji', text: "©®™", painted: "OOO", counts: "0/0/0/3" },
    { what: "la familia (varias piezas)", text: FAMILY, painted: "E", counts: "0/0/0/1" },
    { what: "la bandera de Colombia", text: FLAG, painted: "E", counts: "0/0/0/1" },
    {
      what: '"©®™" con selector de emoji',
      text: ["©", "®", "™"].map((sign) => sign + SELECTOR).join(""),
      painted: "EEE",
      counts: "0/0/0/3",
    },
  ].map((row) => ({ tc: "TC-069", ...row })),
  ...[
    {
      what: '"á" en dos piezas',
      text: `a${ACUTE}`,
      value: "á",
      painted: "V",
      counts: "1/0/0/0",
    },
    {
      what: '"ñ" en dos piezas',
      text: `n${TILDE}`,
      value: "ñ",
      painted: "C",
      counts: "0/1/0/0",
    },
    {
      what: '"MAÑÁ" con la Ñ y la Á en dos piezas',
      text: `MAN${TILDE}A${ACUTE}`,
      value: "MAÑÁ",
      painted: "CVCV",
      counts: "2/2/0/0",
    },
    { what: '"²½ªº´"', text: "²½ªº´", painted: "OOOOO", counts: "0/0/0/5" },
    { what: "la tecla 1️⃣", text: KEYCAP_ONE, painted: "E", counts: "0/0/0/1" },
  ].map((row) => ({ tc: "TC-071", ...row })),
];

for (const { tc, what, text, value, painted, counts } of PASTED) {
  test(`${tc} — pegar ${what} pinta ${painted} y cuenta ${counts}`, async ({ page }) => {
    // The table agrees with itself: the painted letters add up to the counts (CA-23).
    expect(countsOf(painted)).toBe(counts);
    const app = await openApp(page);

    await paste(app, text);

    expect(await app.field.inputValue(), "field text").toBe(value ?? text);
    expect(await readCounts(page)).toBe(counts);
    await expectColoredLetters(page, painted, "light");
    await expectNoNotice(app);
  });
}

test('TC-071 — "٣" no entra, ni en el campo vacío ni con "a1": texto, conteos y colores iguales, sin aviso (C-015)', async ({
  page,
}) => {
  const app = await openApp(page);

  await expectRejected(app, () => paste(app, ARABIC_THREE), "pasting ٣ in the empty field");
  await expectPainted(page, "", "colors of the empty field");

  await paste(app, "a1");
  await expectColoredLetters(page, "VN", "light");

  await expectRejected(app, () => paste(app, ARABIC_THREE), 'pasting ٣ after "a1"');
  await expectColoredLetters(page, "VN", "light");
  expect(await readCounts(page)).toBe("1/0/1/0");
});

// WCAG 2.x contrast of two opaque "rgb(r, g, b)" colors.
function luminance(color: string) {
  const match = /^rgb\((\d+), (\d+), (\d+)\)$/.exec(color);
  if (!match) throw new Error(`not an opaque rgb color: ${color}`);
  const [r, g, b] = match.slice(1).map((channel) => {
    const value = Number(channel) / 255;
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(first: string, second: string) {
  const [light, dark] = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (light + 0.05) / (dark + 0.05);
}

for (const { scheme, mode } of SCHEMES) {
  test(`TC-079 — ${mode}: cada color, medido en las letras pintadas, tiene 4,5:1 o más sobre el fondo del campo`, async ({
    page,
  }) => {
    // The formula itself, with its two known limits.
    expect(contrast("rgb(0, 0, 0)", "rgb(255, 255, 255)")).toBeCloseTo(21, 5);
    expect(contrast("rgb(28, 46, 32)", "rgb(28, 46, 32)")).toBeCloseTo(1, 5);
    const app = await openIn(page, scheme);

    await paste(app, "aeb1¡");

    await expectPainted(page, "VVCNO");
    const background = await computed(page, "text-field", "background-color");
    const letters = await spanLooks(page);
    expect(new Set(letters.map((letter) => letter.paint)).size, "groups measured").toBe(4);
    for (const { paint, fill } of letters) {
      expect(
        contrast(fill, background),
        `${paint}: ${fill} on ${background}`,
      ).toBeGreaterThanOrEqual(4.5);
    }
  });
}

test("TC-080 — control: con letras pintadas, corrector, sugerencias, autocompletar y mayúscula automática siguen apagados (C-009, D-009)", async ({
  page,
}) => {
  const app = await openApp(page);
  await type(app, "casa 7 ¡!");

  for (const [attribute, expected] of [
    ["autocomplete", "off"],
    ["autocorrect", "off"],
    ["autocapitalize", "off"],
    ["spellcheck", "false"],
    ["id", "text-field"],
    ["rows", "2"],
  ]) {
    await expect(app.field).toHaveAttribute(attribute, expected);
  }
  expect(await app.field.evaluate((el) => el.tagName)).toBe("TEXTAREA");
  for (const attribute of ["placeholder", "maxlength", "readonly", "disabled"]) {
    expect(await app.field.getAttribute(attribute), `attribute ${attribute}`).toBeNull();
  }
  await expect(app.field).toHaveValue("casa 7 ¡!");
});

test("TC-080 — la capa está oculta al lector de pantalla y tiene el texto del campo una sola vez (C-013)", async ({
  page,
}) => {
  const app = await openApp(page);

  await type(app, "casa 7 ¡!");

  const layer = page.getByTestId("colored-text");
  await expect(layer, "the layer of colors").toHaveCount(1, { timeout: 1000 });
  await expect(layer).toHaveAttribute("aria-hidden", "true");
  expect(await layer.evaluate((el) => el.textContent)).toBe(await app.field.inputValue());
  await expectPainted(page, "CVCV_N_OO");
});

// Plan §8 R-11: what is typed is text, never markup.
test('TC-080 — borde: pegar "<b>a</b> &" se pinta como texto y no crea elementos en la capa', async ({
  page,
}) => {
  const app = await openApp(page);
  const markup = "<b>a</b> &";

  await paste(app, markup);

  await expect(app.field).toHaveValue(markup);
  await expectColoredLetters(page, "OCOVOOCO_O", "light");
  await expect(page.getByTestId("colored-text").locator(":not(span)")).toHaveCount(0);
  await expect(page.locator("b")).toHaveCount(0);
});

test("TC-080 — en el árbol accesible, el texto escrito está una sola vez, en el campo, sin nombres de colores (C-013)", async ({
  page,
}) => {
  const app = await openApp(page);
  const text = "mi casa 7";
  await type(app, text);
  // Without the letters painted this would say nothing about the layer.
  await expectPainted(page, "CV_CVCV_N");

  await expect(page.locator("body")).toMatchAriaSnapshot(`
    - textbox "Escribe una palabra o frase": ${text}
  `);
  const snapshot = await page.locator("body").ariaSnapshot();
  expect(snapshot.split(text).length - 1, `times the text is read:\n${snapshot}`).toBe(1);
  expect(snapshot).not.toMatch(/rojo|azul|naranja|morado|color|red|blue|orange|purple/i);
});

for (const { scheme, mode } of SCHEMES) {
  test(`TC-080 — ${mode}: el campo no dibuja letras propias, así que el texto se ve una sola vez`, async ({
    page,
  }) => {
    const app = await openIn(page, scheme);
    await paste(app, "casa 2026 ¡!");

    await expectFieldTextHidden(app);
  });
}

test("TC-080 — control: con letras pintadas, los únicos textos visibles son los aprobados y no hay avisos ni propuestas (C-009, C-013)", async ({
  page,
}) => {
  const app = await openApp(page);

  await type(app, "cas");

  await expect(app.field).toHaveValue("cas");
  await expectNoNotice(app);
  await expect(page.locator('[role="listbox"], datalist')).toHaveCount(0);
});

test("TC-080 — control: todo se pide a la dirección de la app, nada lleva el texto y nada queda guardado (C-010)", async ({
  page,
  context,
}) => {
  const requests: { url: string; sent: string }[] = [];
  const sockets: string[] = [];
  context.on("request", (request) => {
    requests.push({
      url: request.url(),
      sent: `${request.url()} ${request.postData() ?? ""} ${JSON.stringify(request.headers())}`,
    });
  });
  page.on("websocket", (socket) => sockets.push(socket.url()));

  const app = await openApp(page);
  await type(app, "casa 2026 ¡!");
  await app.field.blur();
  await page.waitForLoadState("networkidle");
  await expectNothingStored(page, context);
  await page.reload();
  await page.waitForLoadState("networkidle");

  // Proves the listener works: loading the page itself was seen.
  expect(requests.length).toBeGreaterThan(0);
  const origin = new URL(page.url()).origin;
  expect(
    requests.map(({ url }) => url).filter((url) => !url.startsWith("data:") && new URL(url).origin !== origin),
    "requests to another place",
  ).toEqual([]);
  expect(
    requests.filter(({ sent }) => sent.toLowerCase().includes("casa")),
    "requests that carry the text",
  ).toEqual([]);
  expect(sockets).toEqual([]);
});
