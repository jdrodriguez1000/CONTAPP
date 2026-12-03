import { test, expect, type Page } from "@playwright/test";
import {
  compose,
  expectPainted,
  expectSameScroll,
  recordChanges,
  scrollField,
} from "./color-helpers";
import {
  CLEAR_BUTTON_TEXT,
  expectCleared,
  expectColorsOfTheText,
  expectEmptied,
  expectEntered,
  expectNoNotice,
  expectNothingStored,
  expectOnlyTheApp,
  expectRejected,
  expectState,
  HISTORY_WAYS,
  openApp,
  openAppPaused,
  paste,
  readCounts,
  readVisibleText,
  tapClearButton,
  type,
  watchRequests,
  written,
  type App,
  type History,
} from "./field-helpers";

// F-007 (plan VS-005 §3, §5.1 and §5.3): the button Borrar, in the row of the title.
// Batch 1 (P-1) is how it looks; batch 2 (P-2, P-3, P-4) is what it does when touched;
// batch 3 is the letter half composed (P-5), undo, reload and back (P-6), and the narrow
// screens (P-7; the approximation of the keyboard is in didactic-screen.spec.ts).
// The measures that depend on the font (the width of the button) are NOT fixed here: they
// are checked as "at least 56" (L-010, L-044, L-071).
// After touching the button, "writing without touching the field" is page.keyboard: the
// helpers `type` and pressSequentially focus the field by themselves and would hide a lost
// focus (plan §3).

const MODES = [
  {
    scheme: "light",
    mode: "modo claro",
    rest: { backgroundColor: "rgb(31, 107, 51)", color: "rgb(255, 255, 255)" },
    pressed: { backgroundColor: "rgb(17, 34, 17)", color: "rgb(255, 255, 255)" },
    focus: "rgb(31, 107, 51)",
  },
  {
    scheme: "dark",
    mode: "modo oscuro",
    rest: { backgroundColor: "rgb(255, 221, 85)", color: "rgb(20, 32, 23)" },
    pressed: { backgroundColor: "rgb(245, 245, 238)", color: "rgb(20, 32, 23)" },
    focus: "rgb(255, 221, 85)",
  },
] as const;

const BUTTON = "clear-button";

// Everything that is fixed about the button, read together in one single evaluation (L-051).
async function readButton(page: Page) {
  // Fails fast and clearly when the button is not there (instead of waiting for the test).
  await expect(page.getByTestId(BUTTON), "the button of the page").toHaveCount(1);
  return page.getByTestId(BUTTON).evaluate((button) => {
    // Small helpers inside, so each one stays simple; they run in the page.
    const find = (selector: string) => document.querySelector(selector);
    const rect = (el: Element | null) => {
      if (!el) return null;
      const box = el.getBoundingClientRect();
      return {
        x: box.x,
        y: box.y,
        width: box.width,
        height: box.height,
        right: box.right,
        bottom: box.bottom,
      };
    };
    const kids = (tag: string) =>
      [...button.children].filter((child) => child.tagName.toLowerCase() === tag);
    const readStyle = () => {
      const style = getComputedStyle(button);
      return {
        backgroundColor: style.backgroundColor,
        color: style.color,
        fontSize: style.fontSize,
        fontWeight: style.fontWeight,
        lineHeight: style.lineHeight,
        radius: [
          style.borderTopLeftRadius,
          style.borderTopRightRadius,
          style.borderBottomRightRadius,
          style.borderBottomLeftRadius,
        ],
        padding: [style.paddingTop, style.paddingRight, style.paddingBottom, style.paddingLeft],
        borderTopWidth: style.borderTopWidth,
        boxShadow: style.boxShadow,
      };
    };
    const readIcon = () => {
      const icon = kids("svg")[0];
      if (!icon) return null;
      const style = getComputedStyle(icon);
      return {
        count: kids("svg").length,
        ariaHidden: icon.getAttribute("aria-hidden"),
        viewBox: icon.getAttribute("viewBox"),
        titles: icon.querySelectorAll("title").length,
        paths: icon.querySelectorAll("path").length,
        rect: rect(icon)!,
        stroke: style.stroke,
        fill: style.fill,
        // Positive when the span comes after the svg in the document.
        beforeText: icon.compareDocumentPosition(kids("span")[0] ?? icon),
      };
    };
    const readRow = () => {
      const row = find('[data-testid="title-row"]');
      if (!row) return null;
      const style = getComputedStyle(row);
      return {
        children: [...row.children].map((child) => child.getAttribute("data-testid")),
        display: style.display,
        alignItems: style.alignItems,
        columnGap: style.columnGap,
        minHeight: style.minHeight,
      };
    };
    const title = find('[data-testid="app-title"]');
    const titleStyle = title ? getComputedStyle(title) : null;
    return {
      tag: button.tagName.toLowerCase(),
      type: button.getAttribute("type"),
      text: (button.textContent ?? "").trim(),
      spanText: kids("span")[0]?.textContent ?? null,
      attributes: button.getAttributeNames().sort(),
      onlyButton: document.querySelectorAll("button, [role='button']").length,
      parentTestId: button.parentElement?.getAttribute("data-testid") ?? null,
      row: readRow(),
      rowRect: rect(find('[data-testid="title-row"]')),
      titleRect: rect(title),
      labelRect: rect(find('label[for="text-field"]')),
      box: rect(button)!,
      style: readStyle(),
      icon: readIcon(),
      textRect: rect(kids("span")[0] ?? null),
      titleMargin: titleStyle
        ? [titleStyle.marginTop, titleStyle.marginRight, titleStyle.marginBottom, titleStyle.marginLeft]
        : null,
    };
  });
}

// True when a rule of `.clear-button` sets `-webkit-tap-highlight-color` to transparent, as
// the page serves it (the minifier may write `transparent` as `#0000`).
async function tapHighlightIsOff(page: Page) {
  const sheets = await page.evaluate(async () => {
    const texts: string[] = [];
    for (const sheet of document.styleSheets) {
      texts.push(sheet.href ? await (await fetch(sheet.href)).text() : (sheet.ownerNode?.textContent ?? ""));
    }
    return texts;
  });
  const transparent = "(?:transparent|rgba\\(\\s*0\\s*,\\s*0\\s*,\\s*0\\s*,\\s*0\\s*\\)|#0000|#00000000)";
  const rule = new RegExp(
    `(?:^|[^\\w-])\\.clear-button\\s*\\{[^}]*-webkit-tap-highlight-color\\s*:\\s*${transparent}\\s*(?:[;}!]|$)`,
  );
  return sheets.some((text) => rule.test(text));
}

function near(got: number, expected: number, tolerance = 0.5) {
  return Math.abs(got - expected) <= tolerance;
}

for (const { scheme, mode, rest } of MODES) {
  test(`TC-100 — con "casa", en ${mode}: un solo botón Borrar de al menos 56 × 56 px, con su ícono, en la fila del título y con los colores de la regla de botones (CA-49, CA-61, C-013)`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: scheme });
    const app = await openApp(page);
    await type(app, "casa");

    // The button exists once, it is a button and it is named by its visible text.
    const named = page.getByRole("button", { name: CLEAR_BUTTON_TEXT, exact: true });
    await expect(named).toHaveCount(1);
    await expect(named).toHaveAttribute("data-testid", BUTTON);

    const read = await readButton(page);

    expect.soft(read.tag, "tag of the button").toBe("button");
    expect.soft(read.type, "type of the button").toBe("button");
    expect.soft(read.text, "text of the button").toBe(CLEAR_BUTTON_TEXT);
    expect.soft(read.spanText, "the text goes in a span").toBe(CLEAR_BUTTON_TEXT);
    // The name comes from the visible text: no aria-label and no title (plan §5.1).
    expect
      .soft(
        read.attributes.filter((name) => ["aria-label", "aria-labelledby", "title"].includes(name)),
        "attributes that would rename the button",
      )
      .toEqual([]);
    expect.soft(read.onlyButton, "buttons of the page").toBe(1);

    // Size: at least 56 x 56 and 56 tall; the width depends on the font and is not fixed.
    expect.soft(read.box.width, "width of the button").toBeGreaterThanOrEqual(56);
    expect.soft(read.box.height, "height of the button").toBeGreaterThanOrEqual(56);
    expect.soft(near(read.box.height, 56), `height of the button: ${read.box.height}px`).toBe(true);

    // Fixed style, together (plan §5.1, "Estilo fijo" and "Colores en reposo").
    expect(read.style, "style of the button").toEqual({
      ...rest,
      fontSize: "20px",
      fontWeight: "700",
      lineHeight: "26px",
      radius: ["14px", "14px", "14px", "14px"],
      padding: ["0px", "12px", "0px", "12px"],
      borderTopWidth: "0px",
      boxShadow: "none",
    });
    // The iPhone's own gray is off (plan §5.1). WebKit of Playwright gives no calculated value
    // for this property (empty even when set), so the written rule of the button is read.
    expect(await tapHighlightIsOff(page), "-webkit-tap-highlight-color: transparent").toBe(true);

    // The drawing: one svg, hidden from the reader, with no title, before the text, 24 x 24
    // px, in the color of the text, 8 px from it.
    expect(read.icon, "the button has an icon").not.toBeNull();
    const icon = read.icon!;
    expect.soft(icon.count, "svg children of the button").toBe(1);
    expect.soft(icon.ariaHidden, "aria-hidden of the icon").toBe("true");
    expect.soft(icon.viewBox, "viewBox of the icon").toBe("0 0 24 24");
    expect.soft(icon.titles, "titles inside the icon").toBe(0);
    expect.soft(icon.paths, "paths of the eraser").toBe(3);
    expect.soft(near(icon.rect.width, 24), `width of the icon: ${icon.rect.width}px`).toBe(true);
    expect.soft(near(icon.rect.height, 24), `height of the icon: ${icon.rect.height}px`).toBe(true);
    expect.soft(icon.stroke, "stroke of the icon is the color of the text").toBe(rest.color);
    expect.soft(icon.fill, "fill of the icon").toBe("none");
    expect.soft(icon.beforeText, "the icon goes before the text").toBeGreaterThan(0);
    const gap = read.textRect ? read.textRect.x - icon.rect.right : Number.NaN;
    expect.soft(near(gap, 8), `space between icon and text: ${gap}px`).toBe(true);

    // Place: inside the row of the title, on its right edge, centered with the title.
    expect.soft(read.parentTestId, "the parent of the button").toBe("title-row");
    expect(read.rowRect, "the title row exists").not.toBeNull();
    expect(read.titleRect, "the title exists").not.toBeNull();
    const row = read.rowRect!;
    const title = read.titleRect!;
    expect
      .soft(near(read.box.right, row.right), `right edge of the button ${read.box.right}, of the row ${row.right}`)
      .toBe(true);
    expect
      .soft(
        near(read.box.y + read.box.height / 2, title.y + title.height / 2),
        `centers: button ${read.box.y + read.box.height / 2}, title ${title.y + title.height / 2}`,
      )
      .toBe(true);
    expect.soft(near(row.y, 8), `top of the row: ${row.y}px`).toBe(true);
    expect.soft(near(row.height, 56), `height of the row: ${row.height}px`).toBe(true);
    expect.soft(near(read.box.bottom, 64), `bottom of the button: ${read.box.bottom}px`).toBe(true);
    expect.soft(read.row, "children and style of the row").toEqual({
      children: ["app-title", BUTTON],
      display: "flex",
      alignItems: "center",
      columnGap: "12px",
      minHeight: "56px",
    });
    expect.soft(read.titleMargin, "margins of the title").toEqual(["0px", "0px", "0px", "0px"]);
    expect.soft(read.labelRect && near(read.labelRect.y, row.y + row.height), "label glued to the row").toBe(true);

    // Controls, regions and visible text of the whole screen, with the button in them.
    await expectState(app, "casa", "2/2/0/0");
  });

  test(`TC-100 — en ${mode}: el árbol accesible de la fila del título es el título y el botón Borrar, y nada más (CA-61)`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: scheme });
    await openApp(page);

    await expect(page.getByTestId("title-row")).toMatchAriaSnapshot(`
      - heading "Contapp" [level=1]
      - button "Borrar"
    `);
    // Nothing else: the icon is not read apart, and the row has only these two children.
    const accessible = await page.getByTestId("title-row").evaluate((row) => ({
      children: [...row.children].map((child) => child.getAttribute("data-testid")),
      buttonName: row.querySelector("button")?.textContent?.trim() ?? null,
      hidden: row.querySelector("button svg")?.getAttribute("aria-hidden") ?? null,
    }));
    expect(accessible).toEqual({
      children: ["app-title", BUTTON],
      buttonName: CLEAR_BUTTON_TEXT,
      hidden: "true",
    });
  });
}

// L-047: 360 is the narrowest width with the 20 px letter; below it the letter is 18 px.
for (const { width, height, size, line } of [
  { width: 390, height: 844, size: "20px", line: "26px" },
  { width: 360, height: 780, size: "20px", line: "26px" },
  { width: 359, height: 700, size: "18px", line: "23.4px" },
  { width: 320, height: 568, size: "18px", line: "23.4px" },
]) {
  test(`TC-100 — a ${width} px la letra del botón es de ${size} y el botón sigue midiendo 56 de alto, completo dentro de la pantalla (CA-49, CA-60)`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    const app = await openApp(page);
    await type(app, "casa");

    const read = await readButton(page);

    expect.soft(read.style.fontSize, "font size of the button").toBe(size);
    expect.soft(read.style.lineHeight, "line height of the button").toBe(line);
    expect.soft(read.box.width, "width of the button").toBeGreaterThanOrEqual(56);
    expect.soft(near(read.box.height, 56), `height of the button: ${read.box.height}px`).toBe(true);
    expect.soft(read.box.x, "left side of the button").toBeGreaterThanOrEqual(0);
    expect.soft(read.box.right, "right side of the button").toBeLessThanOrEqual(width);
    expect(read.rowRect, "the title row exists").not.toBeNull();
    expect.soft(near(read.box.right, read.rowRect!.right), "right edge of the row").toBe(true);
    // The page is still 16 px from each side: right edge of the button at width - 16.
    expect.soft(near(read.box.right, width - 16), `right edge: ${read.box.right}px`).toBe(true);
    await expectState(app, "casa", "2/2/0/0");
  });
}

// State 5 of F-007 §5.8 (plan P-1): the finger is on the button and has not lifted yet.
for (const { scheme, mode, rest, pressed } of MODES) {
  test(`TC-100 — presionado, en ${mode}: con el dedo encima el fondo es --color-text y la letra --color-bg, sin animación; al soltar vuelve a su color (estado 5)`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: scheme });
    const app = await openApp(page);
    await type(app, "casa");

    const button = page.getByTestId(BUTTON);
    const read = () =>
      button.evaluate((el) => {
        const style = getComputedStyle(el);
        return {
          backgroundColor: style.backgroundColor,
          color: style.color,
          transitionDuration: style.transitionDuration,
        };
      });
    await expect(button).toBeVisible();
    const box = (await button.boundingBox())!;
    const center = { x: box.x + box.width / 2, y: box.y + box.height / 2 };

    expect(await read(), "at rest").toEqual({ ...rest, transitionDuration: "0s" });

    await page.mouse.move(center.x, center.y);
    await page.mouse.down();
    await expect.poll(read, { message: "while the finger is on it" }).toEqual({
      ...pressed,
      transitionDuration: "0s",
    });

    // Nothing is cleared while the finger has not lifted (F-007 §5.7: it happens on letting go).
    await expectState(app, "casa", "2/2/0/0");

    // Since P-2 letting go on the button is a touch and empties the field (TC-101), so only
    // the look and the rest of the screen are checked after it.
    await page.mouse.up();
    await expect.poll(read, { message: "after letting go" }).toEqual({
      ...rest,
      transitionDuration: "0s",
    });
    await expectNoNotice(app);
  });
}

// State 7 of F-007 §5.8 (plan P-1): reaching the button with Tab from a physical keyboard.
// A page just opened with page.goto: openApp would focus the field.
for (const { scheme, mode, focus } of MODES) {
  test(`TC-100 — con foco, en ${mode}: con Tab desde la página recién abierta el foco llega al botón con un anillo de 3 px, separado 2 px, en --color-focus; con otro Tab pasa al campo (estado 7)`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: scheme });
    await page.goto("/");
    await expect(page.getByTestId("text-field")).toBeVisible();
    const active = () =>
      page.evaluate(() => {
        const el = document.activeElement as HTMLElement;
        const style = getComputedStyle(el);
        return {
          testId: el.getAttribute("data-testid"),
          outlineWidth: style.outlineWidth,
          outlineStyle: style.outlineStyle,
          outlineColor: style.outlineColor,
          outlineOffset: style.outlineOffset,
        };
      });

    await page.keyboard.press("Tab");
    expect(await active(), "after the first Tab").toEqual({
      testId: BUTTON,
      outlineWidth: "3px",
      outlineStyle: "solid",
      outlineColor: focus,
      outlineOffset: "2px",
    });

    // The reading order is the focus order: title, button, label, field (F-007 §5.2).
    await page.keyboard.press("Tab");
    expect((await active()).testId, "after the second Tab").toBe("text-field");
  });
}

// ---------------------------------------------------------------------------
// P-2: touching the button empties everything (TC-101, TC-102, TC-103, TC-106,
// TC-107, TC-113)
// ---------------------------------------------------------------------------

const C_CEDILLA = "\u{00E7}";

// The app just opened, with nobody touching the field: openApp would focus it.
async function openUntouched(page: Page): Promise<App> {
  const dialogs: string[] = [];
  page.on("dialog", (dialog) => {
    dialogs.push(dialog.message());
    void dialog.dismiss();
  });
  await page.goto("/");
  const field = page.getByTestId("text-field");
  await expect(field).toBeVisible();
  await expect.poll(() => readCounts(page)).toBe("0/0/0/0");
  await expect(field, "the field of a page just opened").not.toBeFocused();
  return { page, field, dialogs };
}

test('TC-101 — con "casa" pintada, tocar Borrar deja el campo vacío, nada pintado, 0/0/0/0, sin aviso y sin diálogo (CA-50, C-012, C-017, C-018)', async ({
  page,
}) => {
  const app = await openApp(page);
  await type(app, "casa");
  await expectPainted(page, "CVCV");
  await expectState(app, "casa", "2/2/0/0");

  await tapClearButton(app);

  await expectEmptied(app, "tapping Borrar");
});

// The same text as EIGHT_LINES of captures.spec.ts (one spec cannot import another).
const EIGHT_LINES =
  "mam\u{00E1}\npap\u{00E1}\n1, 2, 3\nsol\nluna\n\u{00A1}hola!\nni\u{00F1}o\n\u{1F600} fin";
const FAMILY = "\u{1F468}\u{200D}\u{1F469}\u{200D}\u{1F467}";

// Height, scroll of the field and width of the empty field (CA-51), in one single read.
async function expectEmptyFieldShape(app: App, what: string) {
  const shape = await app.field.evaluate((el) => ({
    height: el.getBoundingClientRect().height,
    scrollTop: el.scrollTop,
  }));
  expect(shape.height, `height of the field after ${what}`).toBeGreaterThanOrEqual(80);
  expect(shape.height, `height of the field after ${what}`).toBeLessThanOrEqual(85);
  expect(shape.scrollTop, `scroll of the field after ${what}`).toBe(0);
  await expectSameScroll(app, `scroll of the layer after ${what}`);
}

// Each one starts from the app just opened. The counts before touching prove that the text
// really got in (C-001 to C-008).
for (const { name, text, counts } of [
  { name: '"a" (1 carácter)', text: "a", counts: "1/0/0/0" },
  {
    name: "letras, signos, números, emojis de varias partes, tabulación y salto de línea",
    text: `\u{00A1}Hola, 2026! \u{1F600}${FAMILY}\t\nni\u{00F1}o`,
    counts: "4/4/4/5",
  },
  { name: "solo espacios (ya da 0/0/0/0)", text: "   ", counts: "0/0/0/0" },
  { name: '100 "a" (el tope)', text: "a".repeat(100), counts: "100/0/0/0" },
  {
    name: "8 líneas con el campo desplazado hasta el final",
    text: EIGHT_LINES,
    counts: "12/14/3/5",
  },
]) {
  test(`TC-102 — ${name}: tocar Borrar deja el campo vacío, 0/0/0/0, sin pintar, sin aviso, de 2 líneas y arriba (CA-51, C-008, C-012, C-017, A-001)`, async ({
    page,
  }) => {
    const app = await openApp(page);
    await paste(app, text);
    await expectState(app, text, counts);
    if (text === EIGHT_LINES) {
      const { scrollTop, hidden } = await scrollField(app, 1);
      expect(hidden, "pixels hidden inside the field").toBeGreaterThan(0);
      expect(scrollTop, "the field is scrolled before touching").toBeGreaterThan(0);
    }

    await tapClearButton(app);

    await expectEmptied(app, `tapping Borrar with ${name}`);
    await expectEmptyFieldShape(app, name);
  });
}

test('TC-103 — con "a1" y un emoji con tono, "\u{0663}" no entra en silencio; tocar Borrar vacía todo sin aviso (CA-50, CA-51, C-012, C-015, C-018)', async ({
  page,
}) => {
  const text = "a1\u{1F44D}\u{1F3FD}";
  const app = await openApp(page);
  await paste(app, text);
  await expectState(app, text, "1/0/1/1");
  await expectRejected(app, () => paste(app, "\u{0663}"), "pasting an arabic digit");

  await tapClearButton(app);

  await expectEmptied(app, "tapping Borrar after a silent rejection");
});

const pageScroll = (page: Page) => page.evaluate(() => [window.scrollX, window.scrollY]);

test('TC-106 — con "casa", dos toques seguidos en Borrar: campo vacío, 0/0/0/0, sin aviso, sin diálogo y la página no se mueve (CA-54, C-012)', async ({
  page,
}) => {
  const app = await openApp(page);
  await type(app, "casa");
  const scroll = await pageScroll(page);

  await tapClearButton(app);
  await tapClearButton(app);

  await expectEmptied(app, "tapping Borrar twice");
  expect(await pageScroll(page), "scroll of the page").toEqual(scroll);
});

// What must not move or change on screen, read together (L-051).
async function readScreen(page: Page) {
  const boxes = await page.evaluate(() => {
    const button = document.querySelector('[data-testid="clear-button"]')!;
    const style = getComputedStyle(button);
    const ids = [
      "clear-button",
      "text-field",
      "count-grid",
      "count-card-vowel",
      "count-card-consonant",
      "count-card-digit",
      "count-card-other",
    ];
    return {
      button: {
        background: style.backgroundColor,
        color: style.color,
        text: (button.textContent ?? "").trim(),
      },
      boxes: ids.map((id) => {
        const box = document.querySelector(`[data-testid="${id}"]`)!.getBoundingClientRect();
        return { id, sides: [box.x, box.y, box.width, box.height] };
      }),
    };
  });
  return { ...boxes, text: await readVisibleText(page) };
}

type Screen = Awaited<ReturnType<typeof readScreen>>;

// Same boxes (±0.5 px) of the first `count` elements.
function expectSameBoxes(got: Screen, expected: Screen, what: string, count = expected.boxes.length) {
  for (const [index, { id, sides }] of expected.boxes.slice(0, count).entries()) {
    for (const [side, value] of sides.entries()) {
      expect(
        Math.abs(got.boxes[index].sides[side] - value),
        `${what}: ${["x", "y", "width", "height"][side]} of ${id}: ${got.boxes[index].sides[side]}, expected ${value}`,
      ).toBeLessThanOrEqual(0.5);
    }
  }
}

function expectSameScreen(got: Screen, expected: Screen, what: string) {
  expect(got.button, `${what}: the button`).toEqual(expected.button);
  expect(got.text, `${what}: visible text`).toBe(expected.text);
  expectSameBoxes(got, expected, what);
}

// A control: it is also true while the button does nothing.
test('TC-107 — control: con la app recién abierta, tocar Borrar no cambia nada de la pantalla, y el botón se ve igual vacío y con "casa" (CA-55, C-012)', async ({
  page,
}) => {
  const app = await openUntouched(page);
  const empty = await readScreen(page);

  await tapClearButton(app);

  await expectEmptied(app, "tapping Borrar with the field empty");
  expectSameScreen(await readScreen(page), empty, "after touching with the field empty");

  await type(app, "casa");
  await expectState(app, "casa", "2/2/0/0");
  const written = await readScreen(page);
  expect(written.button, 'the button with "casa"').toEqual(empty.button);
  // Only the button: it is the first box of the list.
  expectSameBoxes(written, empty, 'the button with "casa"', 1);
});

test('TC-107 — con "casa", tocar Borrar deja la pantalla igual que la de la app recién abierta: mismo texto visible y las mismas cajas del botón, el campo y las fichas (CA-50, CA-55, C-012)', async ({
  page,
}) => {
  const app = await openUntouched(page);
  const empty = await readScreen(page);
  await type(app, "casa");
  await expectState(app, "casa", "2/2/0/0");

  await tapClearButton(app);

  await expectEmptied(app, 'tapping Borrar with "casa"');
  expectSameScreen(await readScreen(page), empty, 'after clearing "casa"');
});

test('TC-113 — "casa", Borrar y "sol": solo se pide la app, ninguna petición lleva el texto, nada queda guardado y no se propone ninguna palabra (CA-50, C-009, C-010)', async ({
  page,
  context,
  baseURL,
}) => {
  const requests = watchRequests(page, context);
  const app = await openApp(page);
  await type(app, "casa");

  await tapClearButton(app);

  expect(await app.field.inputValue(), "no word is proposed after touching Borrar").toBe("");
  await type(app, "sol");
  await expectState(app, "sol", "1/2/0/0");
  expectOnlyTheApp(requests, baseURL!, ["casa", "sol"]);
  await expectNothingStored(page, context);
});

// ---------------------------------------------------------------------------
// P-3: ready for the next word (TC-104, TC-105, TC-107 the focus, state 6)
// ---------------------------------------------------------------------------

// Where the focus and the cursor are, in one single read with no retries: the plan (§5.1)
// puts the focus back in the same click, and the iPhone only opens the keyboard that way.
async function expectReadyToWrite(app: App, what: string) {
  const ready = await app.field.evaluate((el) => {
    const area = el as HTMLTextAreaElement;
    return {
      focused: document.activeElement === area,
      selection: [area.selectionStart, area.selectionEnd],
    };
  });
  expect(ready, `the field after ${what}`).toEqual({ focused: true, selection: [0, 0] });
}

// The next word goes in with the keyboard alone, without touching the field.
async function expectSolGoesIn(app: App) {
  await app.page.keyboard.type("sol");
  await expectState(app, "sol", "1/2/0/0", 3);
  await expectPainted(app.page, "CVC");
}

type CountingWindow = Window & { fieldBlurs?: number };

test('TC-105 — (a) con el campo activo y "casa", tocar Borrar no le quita el foco al campo: cursor en 0 y "sol" entra sin tocar nada más (CA-53, C-012)', async ({
  page,
}) => {
  const app = await openApp(page);
  await type(app, "casa");
  await expect(app.field).toBeFocused();
  // Counts the times the field loses the focus: with it, the keyboard of the iPhone closes
  // and opens again (plan §5.1: mousedown on the button does not take the focus away).
  await app.field.evaluate((el) => {
    const log = window as CountingWindow;
    log.fieldBlurs = 0;
    el.addEventListener("blur", () => log.fieldBlurs!++);
  });

  await tapClearButton(app);

  await expectReadyToWrite(app, "touching Borrar with the field active");
  expect(
    await page.evaluate(() => (window as CountingWindow).fieldBlurs),
    "times the field lost the focus",
  ).toBe(0);
  await expectSolGoesIn(app);
});

test('TC-105 — (b) con "casa" y el campo sin foco, tocar Borrar deja el campo activo con el cursor en 0 y "sol" entra sin tocarlo (CA-53, P-5, C-012)', async ({
  page,
}) => {
  const app = await openApp(page);
  await type(app, "casa");
  await app.field.blur();
  await expect(app.field).not.toBeFocused();

  await tapClearButton(app);

  await expectReadyToWrite(app, "touching Borrar with the field not active");
  await expectSolGoesIn(app);
});

test('TC-104 — escribir después de borrar: "casa", Borrar y "sol" sin tocar el campo, pintado, 1/2/0/0, cursor en 3 y sin aviso (CA-52, C-017)', async ({
  page,
}) => {
  const app = await openApp(page);
  await type(app, "casa");

  await tapClearButton(app);

  await expectSolGoesIn(app);
});

test('TC-104 — pegar después de borrar 100 "a": vuelven a caber 100; al pegar 101 "b" sin tocar el campo entran 100, sin aviso (CA-52, A-001, D-007)', async ({
  page,
}) => {
  const app = await openApp(page);
  await paste(app, "a".repeat(100));
  await expectState(app, "a".repeat(100), "100/0/0/0");

  await tapClearButton(app);
  await page.keyboard.insertText("b".repeat(101));

  await expectState(app, "b".repeat(100), "0/100/0/0");
});

test('TC-104 — una letra de otro idioma después de borrar: "\u{00E7}" borra todo y muestra el aviso con su texto exacto (CA-52, C-011, C-018)', async ({
  page,
}) => {
  const app = await openApp(page);
  await type(app, "casa");

  await tapClearButton(app);
  await expectEmptied(app, "tapping Borrar");
  await page.keyboard.type(C_CEDILLA);

  await expectCleared(app, "typing c with cedilla after Borrar");
});

// The edge of "as just opened" (plan §5.1, "Después"): what does not get in after a clearing
// is rejected against the empty field, so nothing of before comes back.
test('TC-104 — borde: después de borrar "casa", pegar "\u{0663}" no entra, en silencio, y lo borrado no vuelve (CA-52, C-015)', async ({
  page,
}) => {
  const app = await openApp(page);
  await type(app, "casa");

  await tapClearButton(app);
  await expectEmptied(app, "tapping Borrar");
  await expectReadyToWrite(app, "tapping Borrar");
  await expectRejected(app, () => page.keyboard.insertText("\u{0663}"), "pasting an arabic digit");

  await expectEmptied(app, "pasting an arabic digit after Borrar");
  await expectSolGoesIn(app);
});

test("TC-107 — foco: con la app recién abierta y el campo sin foco, tocar Borrar deja el campo activo con el cursor en 0 (CA-55, CA-53)", async ({
  page,
}) => {
  const app = await openUntouched(page);

  await tapClearButton(app);

  await expectReadyToWrite(app, "touching Borrar in a page just opened");
  await expectNoNotice(app);
});

// State 6 of F-007 §5.8: after touching, the button keeps neither the focus nor the look of
// pressed (F-007 §5.7).
for (const { scheme, mode, rest } of MODES) {
  test(`TC-105 — estado 6, en ${mode}: después de tocar Borrar con "casa", el botón no se queda con el foco ni con el color de presionado (CA-53)`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: scheme });
    const app = await openApp(page);
    await type(app, "casa");

    await tapClearButton(app);

    await expectEmptied(app, "tapping Borrar");
    const after = await page.getByTestId(BUTTON).evaluate((button) => {
      const style = getComputedStyle(button);
      return {
        hasFocus: document.activeElement === button,
        backgroundColor: style.backgroundColor,
        color: style.color,
      };
    });
    expect(after, "the button after touching it").toEqual({ hasFocus: false, ...rest });
  });
}

// ---------------------------------------------------------------------------
// P-4: with the notice on screen (TC-109), with the clock paused
// ---------------------------------------------------------------------------

type NoticeCounter = Window & { noticeRecords?: number };

// Counts what changes inside the notice region from now on (plan §5.3).
async function countNoticeChanges(page: Page) {
  await page.getByTestId("notice").evaluate((region) => {
    const log = window as NoticeCounter;
    log.noticeRecords = 0;
    new MutationObserver((records) => {
      log.noticeRecords! += records.length;
    }).observe(region, { childList: true, characterData: true, subtree: true });
  });
}

const noticeRecords = (page: Page) =>
  page.evaluate(() => (window as NoticeCounter).noticeRecords!);

test('TC-109 — con el aviso a la vista, tocar Borrar a los 2 s vacía todo; el mismo aviso sigue, sin cambios, a los 4999 ms desde que apareció y se va a los 5000 ms (CA-57, C-018, A-002)', async ({
  page,
}) => {
  const app = await openAppPaused(page);
  await type(app, "casa");
  await type(app, C_CEDILLA);
  await expectCleared(app, "typing c with cedilla"); // The notice appears: time T.
  await type(app, "sol");
  await page.clock.runFor(2000);
  await countNoticeChanges(page);

  await tapClearButton(app);

  await expectEmptied(app, "tapping Borrar with the notice on screen", "shown");
  expect(await noticeRecords(page), "changes of the notice by the touch").toBe(0);
  await page.clock.runFor(2999); // T + 4999 ms
  await expectEmptied(app, "4999 ms after the notice appeared", "shown");
  expect(await noticeRecords(page), "changes of the notice up to T + 4999 ms").toBe(0);
  await page.clock.runFor(1); // T + 5000 ms
  await expectEmptied(app, "5000 ms after the notice appeared");
  // Proves the counter counts: the notice leaving is a change.
  expect(await noticeRecords(page), "changes of the notice when it leaves").toBeGreaterThan(0);
});

test('TC-109 — control: sin aviso a la vista, con "casa", tocar Borrar nunca lo hace aparecer, ni 6 s después (CA-57, C-018)', async ({
  page,
}) => {
  const app = await openAppPaused(page);
  await type(app, "casa");
  await countNoticeChanges(page);

  await tapClearButton(app);

  await expectEmptied(app, "tapping Borrar without a notice");
  await page.clock.runFor(6000);
  await expectEmptied(app, "6 s after tapping Borrar");
  expect(await noticeRecords(page), "changes of the notice region").toBe(0);
});

// ---------------------------------------------------------------------------
// P-5: touching Borrar while the keyboard composes a letter (TC-108), with the
// composition simulated as in TC-083
// ---------------------------------------------------------------------------

// `word` written, and `letter` half composed behind it: it is in the field, with no color,
// and the counts are the ones of the word, all in the same read (L-075).
async function composeBehind(app: App, word: string, painted: string, letter: string) {
  await type(app, word);
  await expectEntered(app, word, painted);
  await compose(app, { kind: "start" });
  await compose(app, { kind: "composing", value: `${word}${letter}`, data: letter });
  await expectEntered(app, `${word}${letter}`, `${painted}_`);
  await expectNoNotice(app);
}

// The keyboard finishes the composition after the clearing, without touching the value of
// the field: it sends `compositionend` and then the `input` that no longer says composing.
async function finishComposing(app: App, letter: string) {
  await compose(app, { kind: "end", data: letter });
  await expectEmptied(app, `compositionend with "${letter}" after Borrar`);
  await compose(app, { kind: "plain input", data: letter });
  await expectEmptied(app, `the input after compositionend with "${letter}"`);
}

for (const { name, word, painted, letter } of [
  { name: 'con "casa" y una "\u{00E7}"', word: "casa", painted: "CVCV", letter: C_CEDILLA },
  { name: 'con "ping" y una "\u{00FC}"', word: "ping", painted: "CVCC", letter: "\u{00FC}" },
]) {
  test(`TC-108 — control: ${name} a medio componer, tocar Borrar vacía todo sin aviso, y al terminar la composición la letra no vuelve (CA-56, C-012, C-017, C-018)`, async ({
    page,
  }) => {
    const app = await openApp(page);
    await composeBehind(app, word, painted, letter);

    await tapClearButton(app);
    await expectEmptied(app, "tapping Borrar while composing");

    await finishComposing(app, letter);
    // The next word is compared with nothing of before.
    await expectSolGoesIn(app);
  });
}

test('TC-108 — control: con "casa" y una "\u{00E7}" a medio componer, tocar Borrar y cancelar después la composición no la vuelve a meter ni muestra el aviso (CA-56, C-012, C-017, C-018)', async ({
  page,
}) => {
  const app = await openApp(page);
  await composeBehind(app, "casa", "CVCV", C_CEDILLA);

  await tapClearButton(app);
  await expectEmptied(app, "tapping Borrar while composing");

  await compose(app, { kind: "end", data: "" });

  await expectEmptied(app, "cancelling the composition after Borrar");
  await expectSolGoesIn(app);
});

// ---------------------------------------------------------------------------
// P-6: undo, redo, reload and back after clearing (TC-110, TC-111)
// ---------------------------------------------------------------------------

// Once each, and then three times each (CA-58).
const STEPS: History[] = ["undo", "redo", "undo", "undo", "undo", "redo", "redo", "redo"];
// The only thing that may be on screen after clearing: the empty field.
const NOTHING = [written("", "")];

for (const { way, run } of HISTORY_WAYS) {
  // A page just opened, so the history of the browser is alive (L-072): without the care of
  // the app, redo writes "casacasa".
  test(`TC-110 — (a) "casa" y Borrar; deshacer y rehacer ${way}, una y varias veces: el campo sigue vacío, sin pintar, 0/0/0/0 y sin aviso (CA-58, C-017)`, async ({
    page,
  }) => {
    const app = await openApp(page);
    await type(app, "casa");
    await tapClearButton(app);
    await expectEmptied(app, "tapping Borrar");
    await recordChanges(page);

    for (const [step, action] of STEPS.entries()) {
      await run(app, action);
      const what = `${action} (step ${step + 1})`;
      await expectEmptied(app, what);
      await expectColorsOfTheText(app, NOTHING, what);
    }

    await expectSolGoesIn(app);
  });

  // With the clock paused no time passes from T, the moment the notice appears: undo and
  // redo change nothing, so the same notice stays, once, until T + 5000 ms. A control: the
  // clearing by the "ç" already made the history stale (VS-004) before touching Borrar.
  test(`TC-110 — control: (b) "casa" y "\u{00E7}" (aviso), "sol" y Borrar; deshacer y rehacer ${way}: no vuelve nada, nunca entra la "\u{00E7}" y el aviso sigue una sola vez, sin cambios, hasta sus 5 s (CA-57, CA-58, C-011, C-017, A-002)`, async ({
    page,
  }) => {
    const app = await openAppPaused(page);
    await type(app, "casa");
    await type(app, C_CEDILLA);
    await expectCleared(app, "typing c with cedilla");
    await type(app, "sol");
    await tapClearButton(app);
    await expectEmptied(app, "tapping Borrar", "shown");
    await recordChanges(page);
    await countNoticeChanges(page);

    for (const [step, action] of STEPS.entries()) {
      await run(app, action);
      const what = `${action} (step ${step + 1})`;
      await expectEmptied(app, what, "shown");
      await expectColorsOfTheText(app, NOTHING, what);
    }
    expect(await noticeRecords(page), "changes of the notice by undo or redo").toBe(0);

    await page.clock.runFor(4999); // T + 4999 ms
    await expectEmptied(app, "4999 ms after the notice appeared", "shown");
    await page.clock.runFor(1); // T + 5000 ms
    await expectEmptied(app, "5000 ms after the notice appeared");
  });
}

// The app as just opened, with the button in sight (CA-59).
async function expectAsOpenedWithButton(app: App, what: string) {
  await app.page.waitForLoadState("load");
  await expect(app.field).toBeVisible();
  // The browser restores form values some time after the page shows up (TC-043). Without
  // this fixed wait, an early read would see the empty field and pass by mistake.
  await app.page.waitForTimeout(1000);
  await expectEmptied(app, what);
  const button = app.page.getByTestId(BUTTON);
  await expect(button, `the button after ${what}`).toBeVisible();
  await expect(button, `the text of the button after ${what}`).toHaveText(CLEAR_BUTTON_TEXT);
}

for (const { name, leaveAndReturn } of [
  {
    name: "recargar",
    leaveAndReturn: async (page: Page) => {
      await page.reload();
    },
  },
  {
    name: "ir a otra página y volver atrás",
    leaveAndReturn: async (page: Page) => {
      const home = page.url();
      await page.goto("about:blank");
      await page.goBack();
      await expect(page).toHaveURL(home);
    },
  },
]) {
  // A control: the app already comes back empty since VS-001.
  test(`TC-111 — control: "casa", Borrar, "sol" y ${name}: la app queda como al abrir, con el botón a la vista y sin nada guardado (CA-59, C-010, C-012, D-017)`, async ({
    page,
    context,
  }) => {
    const app = await openApp(page);
    await type(app, "casa");
    await tapClearButton(app);
    await expectSolGoesIn(app);

    await leaveAndReturn(page);

    await expectAsOpenedWithButton(app, name);
    await expectNothingStored(page, context);
  });
}

// ---------------------------------------------------------------------------
// P-7: the button with the keyboard open and on narrow screens (TC-112). The
// approximation of the keyboard (390 x 427, KEYBOARD_LIMIT) is in
// didactic-screen.spec.ts, "TC-061 / TC-112 (aproximación)".
// ---------------------------------------------------------------------------

// Where the button, its text, the title and the row are, read together (L-051).
async function readLayout(page: Page) {
  await expect(page.getByTestId(BUTTON), "the button of the page").toHaveCount(1);
  return page.evaluate(() => {
    const find = (testId: string) =>
      document.querySelector<HTMLElement>(`[data-testid="${testId}"]`)!;
    const rect = (el: Element) => {
      const box = el.getBoundingClientRect();
      return {
        left: box.left,
        top: box.top,
        right: box.right,
        bottom: box.bottom,
        width: box.width,
        height: box.height,
      };
    };
    const button = find("clear-button");
    const text = button.querySelector("span")!;
    const title = find("app-title");
    const root = document.documentElement;
    return {
      button: rect(button),
      text: rect(text),
      textLineHeight: parseFloat(getComputedStyle(text).lineHeight),
      title: rect(title),
      titleLetterSpacing: getComputedStyle(title).letterSpacing,
      row: rect(find("title-row")),
      field: rect(find("text-field")),
      window: { width: window.innerWidth, height: window.innerHeight },
      // Positive when the page can be moved to the side.
      sideScroll: root.scrollWidth - root.clientWidth,
    };
  });
}

type Layout = Awaited<ReturnType<typeof readLayout>>;

// The whole button on screen, at least 56 x 56, with its text inside it in one single line,
// and no side scroll (CA-60, F-007 §5.9).
function expectWholeButton({ button, text, textLineHeight, window, sideScroll }: Layout) {
  expect.soft(button.left, "left side of the button").toBeGreaterThanOrEqual(0);
  expect.soft(button.right, "right side of the button").toBeLessThanOrEqual(window.width + 0.5);
  expect.soft(button.top, "top of the button").toBeGreaterThanOrEqual(0);
  expect.soft(button.bottom, "bottom of the button").toBeLessThanOrEqual(window.height);
  expect.soft(button.width, "width of the button").toBeGreaterThanOrEqual(56);
  expect.soft(button.height, "height of the button").toBeGreaterThanOrEqual(55.5);
  expect.soft(text.height, "height of the text: one line").toBeLessThanOrEqual(textLineHeight + 1);
  expect.soft(text.left, "the text starts inside the button").toBeGreaterThanOrEqual(button.left);
  expect.soft(text.right, "the text ends inside the button").toBeLessThanOrEqual(button.right);
  expect.soft(sideScroll, "pixels the page can be moved to the side").toBeLessThanOrEqual(0);
}

test("TC-112 — separación: a 390 × 427 con el campo activo, el botón está a 12 px o más del campo (CA-60)", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 427 });
  const app = await openApp(page);
  await expect(app.field).toBeFocused();

  const { button, field } = await readLayout(page);

  expect(field.top - button.bottom, "from the button to the field, in px").toBeGreaterThanOrEqual(12);
});

for (const { width, height } of [
  { width: 320, height: 568 },
  { width: 360, height: 780 },
  { width: 390, height: 844 },
]) {
  for (const { scheme, mode } of MODES) {
    test(`TC-112 — a ${width} × ${height}, en ${mode}: el botón completo, de 56 × 56 o más, con su texto en una línea y sin desplazamiento horizontal (CA-60)`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await page.emulateMedia({ colorScheme: scheme });
      await openApp(page);

      expectWholeButton(await readLayout(page));
    });
  }
}

test("TC-112 — letra más ancha: a 320 × 568, si el título y el botón no caben en una fila, el botón baja debajo del título, a la derecha, completo y sin desplazamiento horizontal (CA-60)", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await openApp(page);
  await page.addStyleTag({ content: ".app-title { letter-spacing: 20px; }" });

  const layout = await readLayout(page);
  const { button, title, row } = layout;

  // The premise of the test, measured here: they really do not fit side by side (L-071).
  expect(layout.titleLetterSpacing, "the wider letter is on").toBe("20px");
  expect(title.width + 12 + button.width, "title, space and button").toBeGreaterThan(row.width);
  expectWholeButton(layout);
  expect.soft(button.top, "the button goes below the title").toBeGreaterThanOrEqual(title.bottom);
  expect
    .soft(Math.abs(button.right - row.right), `right edge: button ${button.right}, row ${row.right}`)
    .toBeLessThanOrEqual(0.5);
});

// Plan §5.1, "desde P-7": what keeps the button whole with any letter.
test("TC-112 — estilos fijos: la fila del título puede pasar a dos líneas y el botón ni se encoge ni parte su texto (CA-60)", async ({
  page,
}) => {
  await openApp(page);
  await expect(page.getByTestId(BUTTON)).toHaveCount(1);

  const styles = await page.evaluate(() => {
    const of = (testId: string) =>
      getComputedStyle(document.querySelector(`[data-testid="${testId}"]`)!);
    return {
      rowWrap: of("title-row").flexWrap,
      whiteSpace: of("clear-button").whiteSpace,
      shrink: of("clear-button").flexShrink,
    };
  });

  expect(styles).toEqual({ rowWrap: "wrap", whiteSpace: "nowrap", shrink: "0" });
});

for (const { width, height } of [
  { width: 320, height: 568 },
  { width: 390, height: 844 },
]) {
  test(`TC-112 — con el aviso a la vista, a ${width} × ${height}: el botón se ve completo, nada lo tapa y al tocarlo borra y el aviso sigue (CA-57, CA-60)`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    const app = await openAppPaused(page);
    await type(app, "casa");
    await type(app, C_CEDILLA);
    await expectCleared(app, "typing c with cedilla");
    await type(app, "sol");

    expectWholeButton(await readLayout(page));
    const onTop = await page.getByTestId(BUTTON).evaluate((button) => {
      const box = button.getBoundingClientRect();
      const found = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2);
      return button.contains(found) ? "the button" : (found?.outerHTML ?? "nothing");
    });
    expect(onTop, "what is at the center of the button").toBe("the button");

    await tapClearButton(app);

    await expectEmptied(app, "tapping Borrar with the notice on screen", "shown");
  });
}
