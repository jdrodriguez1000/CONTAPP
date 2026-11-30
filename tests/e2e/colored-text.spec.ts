import { test, expect, type Page } from "@playwright/test";
import {
  compose,
  countsOf,
  expectColoredLetters,
  expectColorsAligned,
  expectedLooks,
  expectFieldTextHidden,
  expectLastLineInSight,
  expectModeLooks,
  expectPainted,
  expectReadOnce,
  expectSameDocument,
  expectSameScroll,
  FIELD_BACKGROUND,
  markDocument,
  readLines,
  recordChanges,
  recordedChanges,
  scrollField,
  spanLooks,
  TEXT_COLOR,
  TRANSPARENT,
  type CompositionStep,
  type Scheme,
} from "./color-helpers";
import {
  changeMode,
  expectNoNotice,
  expectNothingStored,
  expectRejected,
  expectState,
  openApp,
  paste,
  readCounts,
  select,

  selectionOf,
  type,
  type App,
} from "./field-helpers";
import { COLORS, computed } from "./group-helpers";

// F-004: each character of the field in the color of its group (plan VS-003 P-3 and
// §5.1). Counts are written as "vowel/consonant/digit/other"; painted text, as in
// color-helpers.ts.

const SCHEMES = [
  { scheme: "light", mode: "modo claro" },
  { scheme: "dark", mode: "modo oscuro" },
] as const;
const SIZES = [
  { width: 390, height: 844 },
  { width: 320, height: 568 },
];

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

async function openIn(page: Page, scheme: Scheme, size?: { width: number; height: number }) {
  if (size) await page.setViewportSize(size);
  await page.emulateMedia({ colorScheme: scheme });
  return openApp(page);
}

// These P-3 checks compare a text of more than 5 lines at the top, where the field and
// the layer are both at 0. The scrolled field is TC-084.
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

  await expectReadOnce(page, text);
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

// ---------------------------------------------------------------------------
// P-4: the colors follow the edits (TC-072, TC-075, TC-076, TC-083)
// ---------------------------------------------------------------------------

const C_CEDILLA = String.fromCharCode(0x00e7);
const DIAERESIS_ALONE = String.fromCharCode(0x00a8);

// L-045: expectRejected must also see the colors. If these pass with a color or a group
// changed, the rejections prove nothing about the painted letters.
for (const { what, damage } of [
  { what: "el color de una letra", damage: "color" },
  { what: "el grupo de una letra", damage: "class" },
]) {
  test(`TC-072 — control de la herramienta: si en un intento cambia ${what}, el rechazo falla por los colores`, async ({
    page,
  }) => {
    const app = await openApp(page);
    await paste(app, "casa");
    await expectColoredLetters(page, "CVCV", "light");

    const attempt = () =>
      page.evaluate((kind) => {
        const span = document.querySelector<HTMLElement>('[data-testid="colored-text"] span')!;
        if (kind === "color") span.style.color = "rgb(1, 2, 3)";
        else span.className = "char--vowel";
      }, damage);

    await expect(expectRejected(app, attempt, "the damage")).rejects.toThrow(
      /colors of the letters after the damage/,
    );
  });
}

for (const { where, cursor } of [
  { where: "al final", cursor: 4 },
  { where: "en medio", cursor: 2 },
  { where: "al principio", cursor: 0 },
]) {
  test(`TC-072 — con "casa" pintada, escribir o pegar "ç" ${where} no cambia texto, cursor, conteos ni colores, sin aviso (C-011, D-005)`, async ({
    page,
  }) => {
    const app = await openApp(page);
    await type(app, "casa");
    await select(app, cursor);
    await expectColoredLetters(page, "CVCV", "light");

    await expectRejected(app, () => type(app, C_CEDILLA), `typing ç ${where}`);
    await expectRejected(app, () => paste(app, C_CEDILLA), `pasting ç ${where}`);

    await expectState(app, "casa", "2/2/0/0", cursor);
    await expectColoredLetters(page, "CVCV", "light");
  });
}

for (const { scheme, mode } of SCHEMES) {
  test(`TC-072 — ${mode}: pegar "façade" en el campo vacío deja "faade" pintado CVVCV, 3/2/0/0 (C-016)`, async ({
    page,
  }) => {
    const app = await openIn(page, scheme);

    await paste(app, `fa${C_CEDILLA}ade`);

    await expectState(app, "faade", "3/2/0/0", 5);
    await expectColoredLetters(page, "CVVCV", scheme);
  });
}

test('TC-072 — borde: pegar "aç1" sobre "as" seleccionada en "casa" deja "ca1a" pintado CVNV (C-016)', async ({
  page,
}) => {
  const app = await openApp(page);
  await paste(app, "casa");
  await select(app, 1, 3);

  await paste(app, `a${C_CEDILLA}1`);

  await expectState(app, "ca1a", "2/1/1/0", 3);
  await expectColoredLetters(page, "CVNV", "light");
});

test('TC-075 — con "la casa", borrar la "s" del medio: "la caa", cada color con su letra y el cursor en 5 (C-001)', async ({
  page,
}) => {
  const app = await openApp(page);
  await type(app, "la casa");
  await expectColoredLetters(page, "CV_CVCV", "light");
  await select(app, 6);
  await recordChanges(page);

  await app.field.press("Backspace");

  expect(await recordedChanges(page), "colors and counts at the end of the change").toEqual([
    { value: "la caa", text: "la caa", painted: "CV_CVV", counts: "3/2/0/0" },
  ]);
  await expectState(app, "la caa", "3/2/0/0", 5);
  await expectColoredLetters(page, "CV_CVV", "light");
});

test('TC-075 — con "la casa", reemplazar "casa" seleccionada escribiendo "mesa": cada tecla ya en su color y el cursor en 7 (C-001)', async ({
  page,
}) => {
  const app = await openApp(page);
  await type(app, "la casa");
  await select(app, 3, 7);
  await recordChanges(page);

  await type(app, "mesa");

  expect(await recordedChanges(page), "colors and counts at the end of each change").toEqual(
    [
      { value: "la m", painted: "CV_C", counts: "1/2/0/0" },
      { value: "la me", painted: "CV_CV", counts: "2/2/0/0" },
      { value: "la mes", painted: "CV_CVC", counts: "2/3/0/0" },
      { value: "la mesa", painted: "CV_CVCV", counts: "3/3/0/0" },
    ].map((change) => ({ ...change, text: change.value })),
  );
  await expectState(app, "la mesa", "3/3/0/0", 7);
  await expectColoredLetters(page, "CV_CVCV", "light");
});

test('TC-075 — con "la casa", pegar "1" con el cursor en 2: "la1 casa", el color de cada letra se corre con ella y el cursor queda en 3 (C-006)', async ({
  page,
}) => {
  const app = await openApp(page);
  await type(app, "la casa");
  await select(app, 2);
  await recordChanges(page);

  await paste(app, "1");

  expect(await recordedChanges(page), "colors and counts at the end of the change").toEqual([
    { value: "la1 casa", text: "la1 casa", painted: "CVN_CVCV", counts: "3/3/1/0" },
  ]);
  await expectState(app, "la1 casa", "3/3/1/0", 3);
  await expectColoredLetters(page, "CVN_CVCV", "light");
});

// A selection that changes of group and of length, with the same cursor rule.
test('TC-075 — borde: reemplazar una vocal por un emoji y luego una consonante por "¡9" deja cada color en su letra', async ({
  page,
}) => {
  const app = await openApp(page);
  await paste(app, "la casa");

  await select(app, 1, 2);
  await paste(app, GRINNING_FACE);
  await expectState(app, `l${GRINNING_FACE} casa`, "2/3/0/1", 1 + GRINNING_FACE.length);
  await expectColoredLetters(page, "CE_CVCV", "light");

  await select(app, 0, 1);
  await paste(app, "¡9");
  await expectState(app, `¡9${GRINNING_FACE} casa`, "2/2/1/2", 2);
  await expectColoredLetters(page, "ONE_CVCV", "light");
});

// TC-076: the four cases of TC-044 (round1.spec.ts) again, looking at the colors.
type History = "undo" | "redo";

const HISTORY_WAYS = [
  {
    way: "con el teclado",
    run: async (app: App, action: History) => {
      await app.page.keyboard.press(action === "undo" ? "ControlOrMeta+z" : "ControlOrMeta+Shift+z");
    },
  },
  {
    way: "con la orden de edición",
    run: async (app: App, action: History) => {
      await app.page.evaluate((command) => {
        document.execCommand(command);
      }, action);
    },
  },
];

// Every text that undo or redo may leave, with its colors and counts.
type Written = { value: string; painted: string; counts: string };
const written = (value: string, painted: string): Written => ({
  value,
  painted,
  counts: countsOf(painted),
});
const CASA_WRITTEN = [
  written("", ""),
  written("c", "C"),
  written("ca", "CV"),
  written("cas", "CVC"),
  written("casa", "CVCV"),
];
const FAADE_WRITTEN = [written("", ""), written("faade", "CVVCV")];

// After one step of undo or redo: what is on screen now, and what was on screen at the end
// of each change, is a text somebody wrote with its own colors, and the layer repeats the
// text of the field exactly once.
async function expectColorsOfTheText(app: App, allowed: Written[], what: string) {
  const value = await app.field.inputValue();
  const expected = allowed.find((state) => state.value === value);
  expect(expected, `"${value}" is a text somebody wrote, after ${what}`).toBeDefined();
  await expectPainted(app.page, expected!.painted, `colors of the field after ${what}`);
  expect(await readCounts(app.page), `counts after ${what}`).toBe(expected!.counts);

  const valid = allowed.map((state) => JSON.stringify({ ...state, text: state.value }));
  const stale = (await recordedChanges(app.page)).filter(
    ({ value: text, painted, counts, text: layer }) =>
      !valid.includes(JSON.stringify({ value: text, painted, counts, text: layer })),
  );
  expect(stale, `changes with other text or colors, up to ${what}`).toEqual([]);
}

for (const { way, run } of HISTORY_WAYS) {
  test(`TC-076 — "casa", escribir "ç", deshacer y rehacer ${way}: los colores son siempre los del texto del campo (C-011)`, async ({
    page,
  }) => {
    const app = await openApp(page);
    await type(app, "casa");
    await expectRejected(app, () => type(app, C_CEDILLA), "typing c with cedilla");
    await recordChanges(page);

    for (const action of ["undo", "redo"] as const) {
      await run(app, action);
      await expectColorsOfTheText(app, CASA_WRITTEN, action);
    }

    await expectState(app, "casa", "2/2/0/0");
    await expectColoredLetters(page, "CVCV", "light");
  });

  test(`TC-076 — borde: deshacer y rehacer varias veces seguidas ${way}: tras cada paso, los colores son los del texto (C-011)`, async ({
    page,
  }) => {
    const app = await openApp(page);
    await type(app, "casa");
    await type(app, C_CEDILLA);
    await recordChanges(page);

    for (const action of ["undo", "undo", "undo", "redo", "redo", "redo", "redo", "redo"] as const) {
      await run(app, action);
      await expectColorsOfTheText(app, CASA_WRITTEN, action);
    }
    await expectNoNotice(app);
  });

  test(`TC-076 — pegar "façade" y rehacer sin haber deshecho ${way}: queda "faade" pintado igual (C-016)`, async ({
    page,
  }) => {
    const app = await openApp(page);
    await paste(app, `fa${C_CEDILLA}ade`);
    await recordChanges(page);

    await run(app, "redo");
    await expectColorsOfTheText(app, [written("faade", "CVVCV")], "redo");

    await expectState(app, "faade", "3/2/0/0");
    await expectColoredLetters(page, "CVVCV", "light");
  });

  test(`TC-076 — pegar "façade", deshacer y rehacer ${way}: tras cada paso, los colores son los del texto (C-011, C-016)`, async ({
    page,
  }) => {
    const app = await openApp(page);
    await paste(app, `fa${C_CEDILLA}ade`);
    await recordChanges(page);

    for (const action of ["undo", "redo"] as const) {
      await run(app, action);
      await expectColorsOfTheText(app, FAADE_WRITTEN, action);
    }

    await expectState(app, "faade", "3/2/0/0");
    await expectColoredLetters(page, "CVVCV", "light");
  });

  // With nothing rejected, undo really changes the text: here the colors have to move.
  test(`TC-076 — sin ningún rechazo, deshacer y rehacer "casa" ${way} cambia el texto y los colores lo siguen`, async ({
    page,
  }) => {
    const app = await openApp(page);
    await type(app, "casa");
    await recordChanges(page);

    await run(app, "undo");
    expect(await app.field.inputValue(), "undo changed the text").not.toBe("casa");
    await expectColorsOfTheText(app, CASA_WRITTEN, "undo");
    await run(app, "redo");
    await expectColorsOfTheText(app, CASA_WRITTEN, "redo");

    await expectState(app, "casa", "2/2/0/0");
    await expectColoredLetters(page, "CVCV", "light");
  });

  // L-045: a layer that is not painted again after an undo must be caught.
  test(`TC-076 — control de la herramienta: si la capa no se vuelve a pintar tras deshacer ${way}, la prueba falla`, async ({
    page,
  }) => {
    const app = await openApp(page);
    await type(app, "casa");
    // Keeps the letters of before the undo: the first listener sees the layer before the
    // app paints (capture), the last one puts that back (bubble).
    await page.evaluate(() => {
      const layer = () => document.querySelector('[data-testid="colored-text"]')!;
      let before: Node[] = [];
      window.addEventListener(
        "input",
        () => (before = [...layer().childNodes].map((node) => node.cloneNode(true))),
        true,
      );
      window.addEventListener("input", () => layer().replaceChildren(...before));
    });
    await recordChanges(page);

    await run(app, "undo");

    expect(await app.field.inputValue(), "undo changed the text").not.toBe("casa");
    await expect(expectColorsOfTheText(app, CASA_WRITTEN, "undo")).rejects.toThrow(
      /colors of the field after undo/,
    );
  });
}

// TC-083: a simulated composition (color-helpers.ts). Each reading is taken at the end of
// the event, inside the same dispatch: "at the same time", with no waits.
type Seen = { value: string; painted: string; counts: string };

async function composeAndRead(app: App, step: CompositionStep) {
  const before = (await recordedChanges(app.page)).length;
  await compose(app, step);
  const changes = await recordedChanges(app.page);
  expect(changes.length, `readings of the step ${JSON.stringify(step)}`).toBe(before + 1);
  return changes[changes.length - 1];
}

async function expectStep(app: App, step: CompositionStep, seen: Seen, what: string) {
  expect(await composeAndRead(app, step), what).toEqual({ ...seen, text: seen.value });
  // The app does not rewrite the field nor move the cursor while a letter is composed.
  if (step.kind === "composing") {
    expect(await app.field.inputValue(), `field text: ${what}`).toBe(seen.value);
    const cursor = step.cursor ?? seen.value.length;
    expect(await selectionOf(app.field), `cursor: ${what}`).toEqual([cursor, cursor]);
  }
}

async function startComposing(page: Page, typed: string) {
  const app = await openApp(page);
  if (typed) await type(app, typed);
  await recordChanges(page, ["input", "compositionend"]);
  await compose(app, { kind: "start" });
  return app;
}

for (const { scheme, mode } of SCHEMES) {
  test(`TC-083 — ${mode}: la "ü" en composición no lleva color de grupo ni cuenta; al entrar se pinta de vocal y Vocales sube a la vez (C-001)`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: scheme });
    const app = await startComposing(page, "ping");
    await expectColoredLetters(page, "CVCC", scheme);

    await expectStep(
      app,
      { kind: "composing", value: "pingu", data: "u" },
      { value: "pingu", painted: "CVCC_", counts: "1/3/0/0" },
      "composing the u",
    );
    await expectStep(
      app,
      { kind: "composing", value: "pingü", data: "ü" },
      { value: "pingü", painted: "CVCC_", counts: "1/3/0/0" },
      "composing the ü",
    );
    // The pending letter has no span: it takes the color of the text. The others keep theirs.
    expect(await spanLooks(page), "painted letters while composing").toEqual(
      expectedLooks("CVCC", scheme),
    );
    await expect(page.getByTestId("colored-text")).toHaveCSS("color", TEXT_COLOR[scheme]);

    await expectStep(
      app,
      { kind: "end", data: "ü" },
      { value: "pingü", painted: "CVCCV", counts: "2/3/0/0" },
      "when the ü enters",
    );
    await expectColoredLetters(page, "CVCCV", scheme);
    await expectNoNotice(app);
  });
}

test('TC-083 — una tilde que espera su letra ("¨") no lleva color ni cuenta; al entrar "ü", color y ficha cambian a la vez (C-001)', async ({
  page,
}) => {
  const app = await startComposing(page, "ping");

  await expectStep(
    app,
    { kind: "composing", value: `ping${DIAERESIS_ALONE}`, data: DIAERESIS_ALONE },
    { value: `ping${DIAERESIS_ALONE}`, painted: "CVCC_", counts: "1/3/0/0" },
    "the accent waits",
  );
  await expectStep(
    app,
    { kind: "composing", value: "pingü", data: "ü" },
    { value: "pingü", painted: "CVCC_", counts: "1/3/0/0" },
    "the ü, still composing",
  );
  await expectStep(
    app,
    { kind: "end", data: "ü" },
    { value: "pingü", painted: "CVCCV", counts: "2/3/0/0" },
    "when the ü enters",
  );
  await expectNoNotice(app);
});

test("TC-083 — borde: componer en medio de la palabra deja sin color solo esa letra; las de antes y después conservan el suyo (C-001)", async ({
  page,
}) => {
  const app = await startComposing(page, "pingino");

  await expectStep(
    app,
    { kind: "composing", value: "pinguino", cursor: 5, data: "u" },
    { value: "pinguino", painted: "CVCC_VCV", counts: "3/4/0/0" },
    "composing in the middle",
  );
  await expectStep(
    app,
    { kind: "end", data: "u" },
    { value: "pinguino", painted: "CVCCVVCV", counts: "4/4/0/0" },
    "when it enters",
  );
});

// Comportamiento vigente; BRK-C-1 quedó como deuda técnica (clasificación 9c, ronda 1).
test('TC-083 — borde: componer sobre una letra seleccionada ("s" de "casa") deja los conteos de antes de componer (C-001)', async ({
  page,
}) => {
  const app = await startComposing(page, "casa");

  await expectStep(
    app,
    { kind: "composing", value: `ca${DIAERESIS_ALONE}a`, cursor: 3, data: DIAERESIS_ALONE },
    { value: `ca${DIAERESIS_ALONE}a`, painted: "CV_V", counts: "2/2/0/0" },
    "composing over the s",
  );
  await expectStep(
    app,
    { kind: "composing", value: "cada", cursor: 3, data: "d" },
    { value: "cada", painted: "CV_V", counts: "2/2/0/0" },
    "the d, still composing",
  );
  await expectStep(
    app,
    { kind: "end", data: "d" },
    { value: "cada", painted: "CVCV", counts: "2/2/0/0" },
    "when it enters",
  );
});

test("TC-083 — borde: en el campo vacío, la letra en composición se ve sin color y los 4 siguen en 0 (C-012)", async ({
  page,
}) => {
  const app = await startComposing(page, "");

  await expectStep(
    app,
    { kind: "composing", value: "u", data: "u" },
    { value: "u", painted: "_", counts: "0/0/0/0" },
    "composing the first letter",
  );
  await expectStep(
    app,
    { kind: "end", data: "u" },
    { value: "u", painted: "V", counts: "1/0/0/0" },
    "when it enters",
  );
});

test('TC-083 — borde: "á" en dos piezas en composición es una sola letra sin color; al entrar es una vocal (C-014)', async ({
  page,
}) => {
  const app = await startComposing(page, "p");
  const twoPieces = `pa${ACUTE}`;

  await expectStep(
    app,
    { kind: "composing", value: twoPieces, data: `a${ACUTE}` },
    { value: twoPieces, painted: "C_", counts: "0/1/0/0" },
    "composing the á",
  );
  const ended = await composeAndRead(app, { kind: "end", data: "á" });

  // Whether the app leaves it in one piece or two is not fixed here.
  expect(ended.value.normalize("NFC")).toBe("pá");
  expect(ended).toEqual({ value: ended.value, text: ended.value, painted: "CV", counts: "1/1/0/0" });
});

test('TC-083 — borde: si la composición termina con un "input" que ya no compone, la letra se pinta y su ficha sube a la vez (C-001)', async ({
  page,
}) => {
  const app = await startComposing(page, "ping");
  await expectStep(
    app,
    { kind: "composing", value: "pingu", data: "u" },
    { value: "pingu", painted: "CVCC_", counts: "1/3/0/0" },
    "composing",
  );

  await expectStep(
    app,
    { kind: "plain input", value: "pingü", data: "ü" },
    { value: "pingü", painted: "CVCCV", counts: "2/3/0/0" },
    "the plain input",
  );
});

test("TC-083 — borde: cancelar la composición deja el texto, los colores y los conteos de antes, sin letras sin color", async ({
  page,
}) => {
  const app = await startComposing(page, "ping");
  await expectStep(
    app,
    { kind: "composing", value: "pingu", data: "u" },
    { value: "pingu", painted: "CVCC_", counts: "1/3/0/0" },
    "composing",
  );

  await compose(app, { kind: "composing", value: "ping", data: "" });
  await compose(app, { kind: "end", data: "" });

  await expectState(app, "ping", "1/3/0/0", 4);
  await expectColoredLetters(page, "CVCC", "light");
});

test("TC-083 — borde: dos letras compuestas seguidas: la segunda no le quita el color ni la cuenta a la primera (C-001)", async ({
  page,
}) => {
  const app = await startComposing(page, "ping");
  await compose(app, { kind: "composing", value: "pingü", data: "ü" });
  await expectStep(
    app,
    { kind: "end", data: "ü" },
    { value: "pingü", painted: "CVCCV", counts: "2/3/0/0" },
    "the first one enters",
  );
  await compose(app, { kind: "start" });

  await expectStep(
    app,
    { kind: "composing", value: "pingüi", data: "i" },
    { value: "pingüi", painted: "CVCCV_", counts: "2/3/0/0" },
    "composing the second one",
  );
  await expectStep(
    app,
    { kind: "end", data: "i" },
    { value: "pingüi", painted: "CVCCVV", counts: "3/3/0/0" },
    "the second one enters",
  );
});

test('TC-083 — borde: una "ç" en composición no cuenta y, al terminar, no entra: queda "casa" con sus colores, sin aviso (C-011, D-005)', async ({
  page,
}) => {
  const app = await startComposing(page, "casa");

  await expectStep(
    app,
    { kind: "composing", value: `casa${C_CEDILLA}`, data: C_CEDILLA },
    { value: `casa${C_CEDILLA}`, painted: "CVCV_", counts: "2/2/0/0" },
    "composing the ç",
  );
  await expectStep(
    app,
    { kind: "end", data: C_CEDILLA },
    { value: "casa", painted: "CVCV", counts: "2/2/0/0" },
    "when it ends",
  );
  await expectState(app, "casa", "2/2/0/0");
  await expectColoredLetters(page, "CVCV", "light");
});

test("TC-083 — borde: componer el carácter 101 no cambia los conteos y al terminar no entra (A-001, D-007)", async ({
  page,
}) => {
  const app = await openApp(page);
  const full = "a".repeat(100);
  await paste(app, full);
  await recordChanges(page, ["input", "compositionend"]);
  await compose(app, { kind: "start" });

  await expectStep(
    app,
    { kind: "composing", value: `${full}u`, data: "u" },
    { value: `${full}u`, painted: `${"V".repeat(100)}_`, counts: "100/0/0/0" },
    "composing the 101st",
  );
  await expectStep(
    app,
    { kind: "end", data: "u" },
    { value: full, painted: "V".repeat(100), counts: "100/0/0/0" },
    "when it ends",
  );
  await expectNoNotice(app);
});

// ---------------------------------------------------------------------------
// P-5: empty text, long text, scroll and going back (TC-070, TC-073, TC-077, TC-084)
// ---------------------------------------------------------------------------

async function layerShape(page: Page) {
  return page.getByTestId("colored-text").evaluate((el) => ({
    text: el.textContent,
    spans: [...el.querySelectorAll("span")].map((span) => span.textContent),
    lastBreaks: el.lastChild?.nodeName === "BR",
    breaks: el.querySelectorAll("br").length,
  }));
}

test('TC-070 — pegar "  la  casa  ": los espacios van sin color ni marca (sin span) y cuenta 3/3/0/0 (C-008)', async ({
  page,
}) => {
  const app = await openApp(page);

  await paste(app, "  la  casa  ");

  await expectState(app, "  la  casa  ", "3/3/0/0");
  await expectColoredLetters(page, "__CV__CVCV__", "light");
  expect((await layerShape(page)).spans).toEqual(["l", "a", "c", "a", "s", "a"]);
});

test('TC-070 — tabulación y salto de línea, "a\\tb\\nc": sin color ni marca, 1/2/0/0 (C-008)', async ({
  page,
}) => {
  const app = await openApp(page);

  await paste(app, "a\tb\nc");

  await expectState(app, "a\tb\nc", "1/2/0/0");
  await expectColoredLetters(page, "V_C_C", "light");
  expect(await layerShape(page)).toMatchObject({ spans: ["a", "b", "c"], breaks: 0 });
});

test("TC-070 — vaciar con seleccionar todo y Backspace deja la capa sin nada y los 4 en 0 (C-012)", async ({
  page,
}) => {
  const app = await openApp(page);
  await paste(app, "la casa 2\n¡ya!\n");

  await app.field.press("ControlOrMeta+a");
  await app.field.press("Backspace");

  await expectState(app, "", "0/0/0/0", 0);
  await expectPainted(page, "");
  expect(await layerShape(page)).toEqual({ text: "", spans: [], lastBreaks: false, breaks: 0 });
});

for (const { what, text, painted } of [
  { what: "solo espacios", text: "   ", painted: "___" },
  { what: "solo saltos de línea y tabulación", text: "\n\t\n", painted: "___" },
]) {
  test(`TC-070 — ${what}: nada pintado y 0/0/0/0 (C-008, C-012)`, async ({ page }) => {
    const app = await openApp(page);

    await paste(app, text);

    await expectState(app, text, "0/0/0/0");
    await expectPainted(page, painted);
    expect((await layerShape(page)).spans).toEqual([]);
  });
}

// TC-073: 100 characters with 2 emojis, one of them made of parts (20/21/19/21).
const MIXED_100 = `${"casa 12 ¡!".repeat(9)}Nandú ${GRINNING_FACE}${FAMILY}9.`;
const MIXED_100_PAINTED = `${"CVCV_NN_OO".repeat(9)}CVCCV_EENO`;

for (const { scheme, mode } of SCHEMES) {
  test(`TC-073 — ${mode}: 100 caracteres mezclados, los 100 con su color y los conteos de TC-066; el 101 no entra y nada cambia (A-001, D-007)`, async ({
    page,
  }) => {
    const segmenter = new Intl.Segmenter("es-CO", { granularity: "grapheme" });
    expect([...segmenter.segment(MIXED_100)]).toHaveLength(100);
    expect([...MIXED_100_PAINTED]).toHaveLength(100);
    expect(countsOf(MIXED_100_PAINTED)).toBe("20/21/19/21");
    const app = await openIn(page, scheme);

    await paste(app, MIXED_100);

    await expectState(app, MIXED_100, "20/21/19/21", MIXED_100.length);
    await expectColoredLetters(page, MIXED_100_PAINTED, scheme);

    for (const position of [MIXED_100.length, 2, 0]) {
      await select(app, position);
      await expectRejected(app, () => type(app, "b"), `typing b at ${position}`);
      await expectRejected(app, () => paste(app, "b"), `pasting b at ${position}`);
    }
    await expectColoredLetters(page, MIXED_100_PAINTED, scheme);
  });
}

// TC-077
test('TC-077 — escribir "casa" y recargar: campo y capa vacíos, 0/0/0/0 (C-010, C-012)', async ({
  page,
}) => {
  const app = await openApp(page);
  await type(app, "casa");
  await expectColoredLetters(page, "CVCV", "light");

  await page.reload();
  await expect(app.field).toBeVisible();
  await page.waitForLoadState("load");

  await expectState(app, "", "0/0/0/0");
  await expectPainted(page, "");
});

for (const { what, text } of [
  { what: '"casa"', text: "casa" },
  { what: "8 líneas con el campo desplazado", text: "uno\ndos\ntres\n4\ncinco\nseis\n7\nocho\n" },
]) {
  test(`TC-077 — con ${what}, ir a otra página y volver atrás: campo y capa vacíos, 0/0/0/0 (C-010, C-012, D-017)`, async ({
    page,
  }) => {
    const app = await openApp(page);
    await paste(app, text);
    await expect(page.getByTestId("colored-text")).not.toBeEmpty();
    const home = page.url();

    await page.goto("about:blank");
    await page.goBack();
    await expect(page).toHaveURL(home);
    await page.waitForLoadState("load");
    await expect(app.field).toBeVisible();
    // The browser restores form values some time after the page shows up (TC-043).
    await page.waitForTimeout(1000);

    await expectState(app, "", "0/0/0/0");
    await expectPainted(page, "");
    expect(await layerShape(page)).toEqual({ text: "", spans: [], lastBreaks: false, breaks: 0 });
    await expectSameScroll(app, "after going back");
    expect(await app.field.evaluate((el) => el.scrollTop)).toBe(0);

    // The colors still work after coming back, with nothing left from before.
    await app.field.focus();
    await type(app, "sol");
    await expectColoredLetters(page, "CVC", "light");
  });
}

// TC-084. The lines are made with line breaks, so they do not depend on the font (L-052).
const EIGHT_LINES = "la casa\nel sol 2\nmi mamá\n¡hola!\nuno 1\ndos 2\ntres 3\nfin.";
const EIGHT_LINES_PAINTED = [
  "CV_CVCV",
  "VC_CVC_N",
  "CV_CVCV",
  "OCVCVO",
  "VCV_N",
  "CVC_N",
  "CCVC_N",
  "CVCO",
].join("_");
const EIGHT_LINES_COUNTS = "15/19/4/3";

const heightOf = async (app: App) => (await app.field.boundingBox())!.height;

// Pastes the 8 lines and checks that the field stopped at the height of 5 lines, with text
// out of sight (L-020).
async function pasteEightLines(app: App) {
  await paste(app, "1\n2\n3\n4\n5");
  const fiveLines = await heightOf(app);
  await app.field.press("ControlOrMeta+a");

  await paste(app, EIGHT_LINES);

  expect(await app.field.inputValue()).toBe(EIGHT_LINES);
  await expect
    .poll(async () => Math.abs((await heightOf(app)) - fiveLines), {
      message: "height with 8 lines against 5 lines",
    })
    .toBeLessThanOrEqual(1);
  expect(
    await app.field.evaluate((el) => el.scrollHeight - el.clientHeight),
    "pixels hidden inside the field",
  ).toBeGreaterThan(0);
}

for (const size of SIZES) {
  test(`TC-084 — a ${size.width} px, 8 líneas: el campo se queda en 5 y los 55 caracteres siguen con su color (A-001, C-008)`, async ({
    page,
  }) => {
    expect(countsOf(EIGHT_LINES_PAINTED)).toBe(EIGHT_LINES_COUNTS);
    const app = await openIn(page, "light", size);

    await pasteEightLines(app);

    expect(await readCounts(page)).toBe(EIGHT_LINES_COUNTS);
    await expectColoredLetters(page, EIGHT_LINES_PAINTED, "light");
  });

  for (const { where, part } of [
    { where: "arriba del todo", part: 0 },
    { where: "en el medio", part: 0.5 },
    { where: "abajo del todo", part: 1 },
  ]) {
    test(`TC-084 — a ${size.width} px, 8 líneas desplazadas ${where}: la capa se desplaza igual y cada color cae sobre su letra (A-001)`, async ({
      page,
    }) => {
      const app = await openIn(page, "light", size);
      await pasteEightLines(app);
      // From the other end, so the field really moves.
      await scrollField(app, part === 0 ? 1 : 0);

      const { scrollTop, hidden } = await scrollField(app, part);

      expect(scrollTop, "scroll of the field").toBe(Math.round(hidden * part));
      await expectSameScroll(app, where);
      await expectColorsAligned(app, `colors, ${where}`);
      await expectPainted(page, EIGHT_LINES_PAINTED);
    });
  }

  test(`TC-084 — a ${size.width} px, escribir al final "intro" y luego "a": campo y capa quedan abajo del todo, con la última línea vacía y luego pintada (C-008)`, async ({
    page,
  }) => {
    const app = await openIn(page, "light", size);
    await pasteEightLines(app);
    await select(app, EIGHT_LINES.length);

    for (const { key, value, painted, counts, ends } of [
      {
        key: "Enter",
        value: `${EIGHT_LINES}\n`,
        painted: `${EIGHT_LINES_PAINTED}_`,
        counts: EIGHT_LINES_COUNTS,
        ends: true,
      },
      {
        key: "a",
        value: `${EIGHT_LINES}\na`,
        painted: `${EIGHT_LINES_PAINTED}_V`,
        counts: "16/19/4/3",
        ends: false,
      },
    ]) {
      await app.field.press(key);

      expect(await app.field.inputValue(), `text after ${key}`).toBe(value);
      expect(await readCounts(page), `counts after ${key}`).toBe(counts);
      await expectPainted(page, painted, `colors after ${key}`);
      await expectLastLineInSight(app, `after ${key}`);
      await expectSameScroll(app, `after ${key}`);
      // The empty last line of the layer (plan §2.3): one <br> at the end, and only then.
      expect(await layerShape(page), `<br> after ${key}`).toMatchObject({
        lastBreaks: ends,
        breaks: ends ? 1 : 0,
      });
      await expectColorsAligned(app, `colors after ${key}`);
    }
  });

  // The browser moves the field by itself to keep the cursor in sight: no script involved.
  test(`TC-084 — a ${size.width} px, subir con el cursor hasta la primera línea: la capa sigue al campo`, async ({
    page,
  }) => {
    const app = await openIn(page, "light", size);
    await pasteEightLines(app);
    await select(app, EIGHT_LINES.length);
    const { scrollTop: bottom } = await scrollField(app, 1);

    for (let key = 0; key < 14; key++) await app.field.press("ArrowUp");

    await expect
      .poll(() => app.field.evaluate((el) => el.scrollTop), { message: "the field moved up" })
      .toBeLessThan(bottom);
    await expectSameScroll(app, "after moving up with the cursor");
    await expectColorsAligned(app);
  });

  test(`TC-084 — a ${size.width} px, borde: 100 "m" seguidas, abajo del todo, cada color cae sobre su letra (A-001)`, async ({
    page,
  }) => {
    const app = await openIn(page, "light", size);
    await paste(app, "m".repeat(100));

    const { hidden } = await scrollField(app, 1);

    expect(hidden, "pixels hidden inside the field").toBeGreaterThan(0);
    await expectSameScroll(app, "100 m at the bottom");
    await expectColorsAligned(app);
  });
}

test('TC-084 — borde: un texto corto que termina en "intro" deja la última línea vacía también en la capa', async ({
  page,
}) => {
  const app = await openApp(page);

  await type(app, "casa\n");

  await expectPainted(page, "CVCV_");
  expect(await layerShape(page)).toMatchObject({ lastBreaks: true, breaks: 1 });
  const heights = await page.evaluate(() =>
    ['[data-testid="text-field"]', '[data-testid="colored-text"]'].map(
      (selector) => document.querySelector(selector)!.scrollHeight,
    ),
  );
  expect(heights[1], "height of what the layer holds, against the field").toBe(heights[0]);
});

test("TC-084 — borde: borrar el final de 8 líneas con el campo desplazado: la capa lo sigue, y al vaciar todo vuelve al alto vacío y arriba (C-012)", async ({
  page,
}) => {
  const app = await openApp(page);
  const emptyHeight = await heightOf(app);
  await pasteEightLines(app);
  await select(app, EIGHT_LINES.length);
  await scrollField(app, 1);

  // "tres 3\nfin." goes away, key by key: the text still passes 5 lines.
  for (let key = 0; key < "\ntres 3\nfin.".length; key++) await app.field.press("Backspace");

  await expect(app.field).toHaveValue(EIGHT_LINES.replace("\ntres 3\nfin.", ""));
  await expectSameScroll(app, "after deleting the end");
  await expectColorsAligned(app, "colors after deleting the end");

  await app.field.press("ControlOrMeta+a");
  await app.field.press("Backspace");

  await expect.poll(async () => Math.abs((await heightOf(app)) - emptyHeight)).toBeLessThanOrEqual(1);
  expect(await app.field.evaluate((el) => el.scrollTop)).toBe(0);
  await expectSameScroll(app, "after emptying");
  await expectPainted(page, "");
  await expectState(app, "", "0/0/0/0", 0);
});

// ---------------------------------------------------------------------------
// P-6: the mode of the phone changes with the app open (TC-078, CA-28)
// ---------------------------------------------------------------------------

for (const { from, to, how, start, end } of [
  // The cursor in the middle of "Hola": at the end, a lost cursor would not show.
  { from: "light", to: "dark", how: "de claro a oscuro y volver", start: 3, end: 3 },
  { from: "dark", to: "light", how: "de oscuro a claro y volver, con texto seleccionado", start: 1, end: 5 },
] as const) {
  test(`TC-078 — con "¡Hola, 2026! 😀", cambiar ${how} sin recargar: letras, números, bordes, imágenes y cursor toman los colores del modo; texto, cursor y conteos iguales (CA-28)`, async ({
    page,
  }) => {
    const app = await openIn(page, from);
    await paste(app, MIXED_PHRASE);
    await select(app, start, end);
    await markDocument(page);
    await expectState(app, MIXED_PHRASE, "2/2/4/4");
    expect(await selectionOf(app.field), "cursor before").toEqual([start, end]);
    await expectPainted(page, MIXED_PAINTED);
    await expectModeLooks(page, MIXED_PAINTED, from);

    await changeMode(app, to, `from ${from} to ${to}`);
    await changeMode(app, from, `back to ${from}`);
  });
}

test("TC-078 — borde: lo que se escribe después del cambio de modo, y lo que ya estaba, tienen los colores del modo nuevo", async ({
  page,
}) => {
  const app = await openIn(page, "light");
  await type(app, "ca 1");
  await markDocument(page);
  await changeMode(app, "dark", "from light to dark");

  await type(app, "a!");

  await expectState(app, "ca 1a!", "2/1/1/1", 6);
  await expectPainted(page, "CV_NVO");
  await expectModeLooks(page, "CV_NVO", "dark");

  // And a letter deleted in the other mode leaves the rest as they must be.
  await changeMode(app, "light", "back to light");
  await app.field.press("Backspace");

  await expectState(app, "ca 1a", "2/1/1/0", 5);
  await expectPainted(page, "CV_NV");
  await expectModeLooks(page, "CV_NV", "light");
});

test("TC-078 — borde: con el campo vacío, cambiar de modo cambia números, bordes, imágenes y cursor, y los 4 siguen en 0 (C-012)", async ({
  page,
}) => {
  const app = await openIn(page, "light");
  await markDocument(page);
  await expectModeLooks(page, "", "light");

  await changeMode(app, "dark", "from light to dark");
  await changeMode(app, "light", "back to light");

  await expectState(app, "", "0/0/0/0", 0);
});

// L-045: each thing that must change with the mode is left with its light color. In light
// mode the check passes; in dark mode it has to fail.
for (const { what, css } of [
  {
    what: "una vocal pintada",
    css: `.char--vowel { color: ${COLORS.light.vowel} !important; }`,
  },
  {
    what: "un número",
    css: `[data-testid="count-consonant"] { color: ${COLORS.light.consonant} !important; }`,
  },
  {
    what: "un borde",
    css: `[data-testid="count-card-digit"] { border-bottom-color: ${COLORS.light.digit} !important; }`,
  },
  {
    what: "una imagen",
    css: `[data-testid="count-other"]::before { background-color: ${COLORS.light.other} !important; }`,
  },
  {
    what: "el cursor",
    css: `[data-testid="text-field"] { caret-color: ${TEXT_COLOR.light} !important; }`,
  },
]) {
  test(`TC-078 — control de la herramienta: si ${what} se queda con el color claro, la prueba falla al pasar a oscuro`, async ({
    page,
  }) => {
    const app = await openIn(page, "light");
    await page.addStyleTag({ content: css });
    await paste(app, MIXED_PHRASE);
    await markDocument(page);
    await expectModeLooks(page, MIXED_PAINTED, "light");

    await expect(changeMode(app, "dark", "from light to dark")).rejects.toThrow(
      /the colors of the screen are the ones of dark mode/,
    );
  });
}

// L-045: the mark must be lost with a reload, or "without reloading" proves nothing.
test("TC-078 — control de la herramienta: si la página se recarga, la marca se pierde y la prueba falla", async ({
  page,
}) => {
  const app = await openApp(page);
  await markDocument(page);
  await expectSameDocument(page, "before the reload");

  await page.reload();
  await expect(app.field).toBeVisible();

  await expect(expectSameDocument(page, "after the reload")).rejects.toThrow(
    /the page was not loaded again/,
  );
});

// L-045: if the measure passes with the layer a little behind the scroll, the tests of
// the scrolled field prove nothing.
test("TC-084 — control de la herramienta: con la capa atrasada 2 px en el desplazamiento, la medida de alineación falla", async ({
  page,
}) => {
  const app = await openApp(page);
  await pasteEightLines(app);
  const { scrollTop } = await scrollField(app, 0.5);

  const ofLayer = await page.getByTestId("colored-text").evaluate((el, top) => {
    el.scrollTop = top - 2;
    return el.scrollTop;
  }, scrollTop);

  expect(ofLayer, "the layer was left 2 px behind").toBe(scrollTop - 2);
  await expect(expectColorsAligned(app)).rejects.toThrow(/the colors are off their letters/);
});

// ---------------------------------------------------------------------------
// Round 1: findings of the breakers (F-004 §5.6, CA-22, CA-25, CA-34)
// ---------------------------------------------------------------------------

const LINES_MESSAGE = "visual lines: the layer breaks them where the field does";

// F-004 §5.6: the same text, letter by letter and line by line. The line check is soft so
// that a failure also says what the pixels show. Heights are not enough: both can have the
// same number of lines cut in different places.
async function expectSameAsField(app: App) {
  const lines = await readLines(app);
  expect(lines.field.length, "lines read from the field").toBeGreaterThan(0);
  expect.soft(lines.layer, LINES_MESSAGE).toEqual(lines.field);
  const [field, layer] = await app.page.evaluate(() =>
    ['[data-testid="text-field"]', '[data-testid="colored-text"]'].map(
      (selector) => document.querySelector(selector)!.scrollHeight,
    ),
  );
  expect.soft(layer, "height of the text: layer vs field, in px").toBe(field);
  await expectColorsAligned(app);
}

const PHONE_PHRASE = "El teléfono de mamá es 300-555-1234.";
// Long enough to wrap with any font (L-044): the CI and the iPhone use other ones.
const LONG_CHAIN = "mi numero 1-2-3-4-5-6-7-8-9-1-2-3-4-5-6-7-8-9";

// Deuda técnica: BRK-U-1/BRK-U-2 no se corrigen en VS-003 (decisión del usuario 2026-11-30, clasificación 9c ronda 1).
// Only the cases that were red are fixme, one by one and by width: the green ones stay on
// and protect the line breaks that already work.
const DEBT = "Deuda técnica: BRK-U-1/BRK-U-2 (clasificación 9c, ronda 1)";
const DEBT_PHRASES: Record<number, string[]> = {
  390: [
    PHONE_PHRASE,
    "Llama a mi papá al 311-222-3344",
    "El celular de mi abuela es 310-456-7890",
    "La resta: 100-25-30=45 y 9-3=6",
    "Vamos a restar: 10-2=8 y 15-5=10",
    "Cuenta hacia atrás: 5-4-3-2-1-0",
    LONG_CHAIN,
  ],
  320: [
    "Llama a mi papá al 311-222-3344",
    "Cuenta hacia atrás: 5-4-3-2-1-0",
    LONG_CHAIN,
    "Mi número es 300-555-1234",
  ],
};
const DEBT_SWEEP_PAIRS = ["-5", "-0"];

for (const size of SIZES) {
  for (const phrase of [
    PHONE_PHRASE,
    "Llama a mi papá al 311-222-3344",
    "El celular de mi abuela es 310-456-7890",
    "La resta: 100-25-30=45 y 9-3=6",
    "Vamos a restar: 10-2=8 y 15-5=10",
    "Cuenta hacia atrás: 5-4-3-2-1-0",
    LONG_CHAIN,
    // The report says these two look right at 390.
    "300-555-1234",
    "Mi número es 300-555-1234",
  ]) {
    test(`BRK-U-1 — a ${size.width} px, escrito letra por letra, la capa parte las líneas donde el campo: "${phrase}" (CA-22, CA-25)`, async ({
      page,
    }) => {
      // Deuda técnica: BRK-U-1/BRK-U-2 no se corrigen en VS-003 (decisión del usuario 2026-11-30, clasificación 9c ronda 1).
      test.fixme(DEBT_PHRASES[size.width].includes(phrase), DEBT);
      const app = await openIn(page, "light", size);

      await type(app, phrase);

      await expect(app.field).toHaveValue(phrase);
      await expectSameAsField(app);
    });
  }

  test(`BRK-U-1 — a ${size.width} px, dos líneas del teléfono y 3 más, con el campo desplazado arriba y abajo: cada color en su letra (CA-22, CA-34)`, async ({
    page,
  }) => {
    // Deuda técnica: BRK-U-1/BRK-U-2 no se corrigen en VS-003 (decisión del usuario 2026-11-30, clasificación 9c ronda 1).
    test.fixme(size.width === 390, DEBT);
    const app = await openIn(page, "light", size);
    const text = `${PHONE_PHRASE}\n${PHONE_PHRASE}\nuno\ndos\ntres`;

    await type(app, text);

    await expect(app.field).toHaveValue(text);
    const lines = await readLines(app);
    expect.soft(lines.layer, LINES_MESSAGE).toEqual(lines.field);
    for (const part of [0, 1]) {
      const { hidden } = await scrollField(app, part);
      expect(hidden, "pixels hidden inside the field").toBeGreaterThan(0);
      await expectSameScroll(app, `scrolled to ${part}`);
      await expectColorsAligned(app, `colors, scrolled to ${part}`);
    }
  });

  // `debtAt`: the widths where each text was red.
  for (const { what, text, debtAt } of [
    {
      what: "el texto completo del reporte",
      text: `%\t("!ñ%a©m)© )ñ(${GRINNING_FACE}l  W-T%ñ l${GRINNING_FACE} …/…$"${GRINNING_FACE}s©—/lTm$m%l T?${GRINNING_FACE}   $ñWÁ$ / m\n W `,
      debtAt: [390, 320],
    },
    {
      what: "el texto reducido",
      text: `\t!ñ%a©m)©ñ(${GRINNING_FACE}l  W-T%ñ${GRINNING_FACE}…/…$"${GRINNING_FACE}s©—/Tm$/W`,
      debtAt: [390],
    },
    {
      what: "el otro texto al azar, con teclas 1️⃣ y «7-1️⃣»",
      text: `Á+${GRINNING_FACE} ${KEYCAP_ONE}  ${KEYCAP_ONE}-%)e$7-${KEYCAP_ONE}n-©)e`,
      debtAt: [390, 320],
    },
  ]) {
    test(`BRK-U-2 — a ${size.width} px, pegar signos y emojis mezclados (${what}): las mismas líneas y cada color en su letra (CA-22)`, async ({
      page,
    }) => {
      // Deuda técnica: BRK-U-1/BRK-U-2 no se corrigen en VS-003 (decisión del usuario 2026-11-30, clasificación 9c ronda 1).
      test.fixme(debtAt.includes(size.width), DEBT);
      const app = await openIn(page, "light", size);

      await paste(app, text);

      await expect(app.field).toHaveValue(text);
      await expectSameAsField(app);
    });
  }
}

// The sweep the breaker only describes (L-034): pairs of characters stuck between two runs
// of letters, moving the place of the cut with 15 lengths. With "-5" it failed; the others
// protect the rules of line breaking that already work. Lines only, no pixels.
for (const pair of ["-5", "-0", "-m", "-$", "-(", "-¿", "/5", "$5", "+5", "=5", "?m", ")m", "…m", "—m"]) {
  test(`BRK-U-1 — barrido a 390 px: con «${pair}» cerca del corte de línea, en 15 largos, la capa parte donde el campo (CA-22)`, async ({
    page,
  }) => {
    // Deuda técnica: BRK-U-1/BRK-U-2 no se corrigen en VS-003 (decisión del usuario 2026-11-30, clasificación 9c ronda 1).
    test.fixme(DEBT_SWEEP_PAIRS.includes(pair), DEBT);
    const app = await openApp(page);
    const different: { text: string; field: string[]; layer: string[] }[] = [];
    let wrapped = 0;

    for (let length = 3; length < 18; length++) {
      const text = `la ${"o".repeat(length)}${pair[0]}${pair.slice(1).repeat(12)}`;
      await app.field.fill(text);
      const lines = await readLines(app);
      if (lines.field.length > 1) wrapped++;
      if (JSON.stringify(lines.field) !== JSON.stringify(lines.layer)) {
        different.push({ text, ...lines });
      }
    }

    expect(wrapped, "lengths that wrap").toBeGreaterThan(0);
    expect(different, LINES_MESSAGE).toEqual([]);
  });
}

// L-045: the measure of lines must agree where the app is right and bite where it is not.
for (const { what, text } of [
  { what: "la frase de 50", text: FIFTY_PHRASE },
  { what: '100 "m"', text: "m".repeat(100) },
  { what: "8 líneas con «intro» al final", text: `${EIGHT_LINES}\n` },
]) {
  for (const size of SIZES) {
    test(`BRK-U-1 — control de la herramienta: a ${size.width} px, con ${what}, campo y capa dan las mismas líneas`, async ({
      page,
    }) => {
      const app = await openIn(page, "light", size);
      await paste(app, text);

      const lines = await readLines(app);

      expect(lines.field.length).toBeGreaterThan(1);
      expect(lines.layer, LINES_MESSAGE).toEqual(lines.field);
    });
  }
}

test("BRK-U-1 — control de la herramienta: con la capa más angosta, la medida de líneas ve la diferencia", async ({
  page,
}) => {
  const app = await openApp(page);
  await paste(app, FIFTY_PHRASE);
  const before = await readLines(app);
  expect(before.layer).toEqual(before.field);

  await page.getByTestId("colored-text").evaluate((el) => {
    (el as HTMLElement).style.paddingRight = "120px";
  });
  const damaged = await readLines(app);

  expect(damaged.field, "the field did not change").toEqual(before.field);
  expect(damaged.layer).not.toEqual(damaged.field);
});
