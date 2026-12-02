import { test, expect, type Page } from "@playwright/test";
import { CLEAR_BUTTON_TEXT, expectState, openApp, type } from "./field-helpers";

// F-007, batch 1 (plan VS-005 P-1, §5.1 and §5.3): the button Borrar, in the row of the title.
// It does nothing yet when touched: what it does comes in the next batches.
// The measures that depend on the font (the width of the button) are NOT fixed here: they
// are checked as "at least 56" (L-010, L-044, L-071).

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

    await page.mouse.up();
    await expect.poll(read, { message: "after letting go" }).toEqual({
      ...rest,
      transitionDuration: "0s",
    });
    await expectState(app, "casa", "2/2/0/0");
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
