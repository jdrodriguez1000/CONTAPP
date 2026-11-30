import { test, expect, type Page, type TestInfo } from "@playwright/test";
import {
  compose,
  countsOf,
  expectLastLineInSight,
  expectModeLooks,
  expectPainted,
  expectSameDocument,
  expectSameScroll,
  markDocument,
  readPainted,
  scrollField,
} from "./color-helpers";
import { readCounts, select, selectionOf } from "./field-helpers";

// Screenshots for the designer's visual review: the states of F-004
// (_project/design/F-004/mockup.html, plan VS-003 §4): 1 to 8.
// Run only with the `captures` project. Files go to the test output folder, so the
// command's --output decides where they end up.

const IPHONE = { width: 390, height: 844 };
const NARROW = { width: 320, height: 568 };
// What the page keeps in sight with the keyboard open on that iPhone (F-003 §5.2). The
// keyboard and the bars of Safari are not drawn: it is an approximation.
const ABOVE_KEYBOARD = { width: 390, height: 427 };
const SCHEMES = [
  { scheme: "light", name: "claro" },
  { scheme: "dark", name: "oscuro" },
] as const;

// The texts of the mockup.
const MIXED_PHRASE = "¡Hola, 2026! \u{1F600}";
const FIFTY_PHRASE = "el sol sale y la luna se va a dormir en su camita.";
const HUNDRED =
  "El niño Mateo tiene 7 años y lee cuentos largos con su abuela. ¡Hoy contó 25 ovejas antes de dormir!";
const EIGHT_LINES = "mamá\npapá\n1, 2, 3\nsol\nluna\n¡hola!\nniño\n\u{1F600} fin";
const EIGHT_LINES_COUNTS = "12/14/3/5";

// State 4: what is on screen while the letter is chosen, and when it enters. The keyboard
// bubble and the mark under a waiting letter belong to the iPhone: a simulated
// composition does not draw them.
const COMPOSITION = [
  // Holding the "u": nothing new in the field yet.
  { state: "4a", slug: "manteniendo-la-u", value: "ping", counts: "1/3/0/0" },
  { state: "4b", slug: "letra-en-espera", value: "ping\u{00A8}", counts: "1/3/0/0" },
  { state: "4c", slug: "entra-la-u", value: "pingü", counts: "2/3/0/0" },
];

// State 5: where the field is scrolled, as a part of what it can scroll.
const SCROLLED = [
  { slug: "arriba", part: 0 },
  { slug: "medio", part: 0.5 },
];

async function open(page: Page, size: typeof IPHONE, scheme: "light" | "dark") {
  await page.setViewportSize(size);
  await page.emulateMedia({ colorScheme: scheme });
  await page.goto("/");
  await expect(page.getByTestId("text-field")).toBeVisible();
  await expect(page.getByTestId("count-grid")).toBeVisible();
}

async function capture(page: Page, testInfo: TestInfo, fileName: string) {
  await page.screenshot({ path: testInfo.outputPath(fileName), scale: "css" });
}

// So a screenshot is never taken of a screen with other numbers or without its colors.
async function expectScreen(page: Page, text: string, counts: string) {
  await expect(page.getByTestId("text-field")).toHaveValue(text);
  expect(await readCounts(page), "counts").toBe(counts);
  const painted = await readPainted(page);
  await expectPainted(page, painted, "the layer has the text of the field");
  expect(countsOf(painted), `painted letters (${painted}) against the counts`).toBe(counts);
  expect(painted, "children that the contract does not allow").not.toContain("?");
}

// A screenshot of a limit proves it: the field stopped growing and hides text (L-020),
// and the layer is where the field is.
async function expectEightLines(page: Page) {
  await expectScreen(page, EIGHT_LINES, EIGHT_LINES_COUNTS);
  const field = page.getByTestId("text-field");
  const { height, hidden } = await field.evaluate((el) => ({
    height: el.getBoundingClientRect().height,
    hidden: el.scrollHeight - el.clientHeight,
  }));
  // 5 lines of 24px x 1.3, plus padding and border (about 176px).
  expect(height, "height of the field at its limit").toBeGreaterThanOrEqual(173);
  expect(height, "height of the field at its limit").toBeLessThanOrEqual(179);
  expect(hidden, "pixels hidden inside the field").toBeGreaterThan(0);
  await expectSameScroll({ page, field, dialogs: [] }, "scroll of the layer in the screenshot");
}

// The states where the field is being used: typed key by key, with focus.
const TYPING = [
  { state: "2", slug: "pinguino", tc: "TC-074", text: "pingüino", counts: "4/4/0/0" },
  { state: "2b", slug: "frase-50", tc: "TC-074", text: FIFTY_PHRASE, counts: "17/20/0/1" },
];

for (const { scheme, name } of SCHEMES) {
  for (const size of [IPHONE, NARROW]) {
    const suffix = `${size.width}x${size.height}-${name}.png`;

    test(`TC-001 — captura estado-1-vacio-${suffix}`, async ({ page }, testInfo) => {
      await open(page, size, scheme);
      await expectScreen(page, "", "0/0/0/0");
      await capture(page, testInfo, `estado-1-vacio-${suffix}`);
    });

    for (const { state, slug, tc, text, counts } of TYPING) {
      const fileName = `estado-${state}-${slug}-${suffix}`;

      test(`${tc} — captura ${fileName}`, async ({ page }, testInfo) => {
        await open(page, size, scheme);
        const field = page.getByTestId("text-field");
        await field.pressSequentially(text);
        await expect(field).toBeFocused();
        await expectScreen(page, text, counts);
        await capture(page, testInfo, fileName);
      });
    }

    test(`TC-074 — captura estado-3-con-texto-${suffix}`, async ({ page }, testInfo) => {
      await open(page, size, scheme);
      const field = page.getByTestId("text-field");
      await field.fill(MIXED_PHRASE);
      await field.blur();
      await expect(field).not.toBeFocused();
      await expectScreen(page, MIXED_PHRASE, "2/2/4/4");
      await capture(page, testInfo, `estado-3-con-texto-${suffix}`);
    });

    for (const { state, slug, value, counts } of COMPOSITION) {
      const fileName = `estado-${state}-${slug}-${suffix}`;

      test(`TC-083 — captura ${fileName}`, async ({ page }, testInfo) => {
        await open(page, size, scheme);
        const field = page.getByTestId("text-field");
        await field.pressSequentially("ping");
        const app = { page, field, dialogs: [] };
        await compose(app, { kind: "start" });
        if (value !== "ping") {
          await compose(app, { kind: "composing", value, data: value.slice(4) });
        }
        if (state === "4c") await compose(app, { kind: "end", data: value.slice(4) });
        await expect(field).toBeFocused();
        await expectScreen(page, value, counts);
        await capture(page, testInfo, fileName);
      });
    }

    for (const { slug, part } of SCROLLED) {
      const fileName = `estado-5-ocho-lineas-${slug}-${suffix}`;

      test(`TC-084 — captura ${fileName}`, async ({ page }, testInfo) => {
        await open(page, size, scheme);
        const field = page.getByTestId("text-field");
        await field.fill(EIGHT_LINES);
        await field.blur();
        const app = { page, field, dialogs: [] };
        await scrollField(app, 1 - part);
        const { scrollTop, hidden } = await scrollField(app, part);
        expect(scrollTop, "scroll of the field").toBe(Math.round(hidden * part));
        await expectEightLines(page);
        await capture(page, testInfo, fileName);
      });
    }

    // Writing at the end: the field moves by itself, with focus.
    test(`TC-084 — captura estado-5-ocho-lineas-abajo-${suffix}`, async ({ page }, testInfo) => {
      await open(page, size, scheme);
      const field = page.getByTestId("text-field");
      await field.fill(EIGHT_LINES.slice(0, -3));
      await field.pressSequentially("fin");
      await expect(field).toBeFocused();
      await expectLastLineInSight({ page, field, dialogs: [] }, "writing at the end");
      await expectEightLines(page);
      await capture(page, testInfo, `estado-5-ocho-lineas-abajo-${suffix}`);
    });

    // Pasting a mixed text: only what is allowed enters, with its colors (C-016).
    test(`TC-072 — captura estado-7b-pegar-facade-${suffix}`, async ({ page }, testInfo) => {
      await open(page, size, scheme);
      const field = page.getByTestId("text-field");
      await field.focus();
      await page.keyboard.insertText("fa\u{00E7}ade");
      await expectScreen(page, "faade", "3/2/0/0");
      await capture(page, testInfo, `estado-7b-pegar-facade-${suffix}`);
    });

    // Where it passes 5 lines it is shown from the top. State 5 shows a field scrolled.
    test(`TC-074 — captura estado-6-limite-100-${suffix}`, async ({ page }, testInfo) => {
      expect([...HUNDRED]).toHaveLength(100);
      await open(page, size, scheme);
      const field = page.getByTestId("text-field");
      await field.fill(HUNDRED);
      await field.blur();
      await field.evaluate(async (el) => {
        el.scrollTop = 0;
        await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
      });
      await expectScreen(page, HUNDRED, "35/40/3/3");
      await capture(page, testInfo, `estado-6-limite-100-${suffix}`);
    });

    // After trying "ç" with "casa": the screen is the same as before and has no notice.
    test(`TC-074 — captura estado-7-rechazo-c-cedilla-${suffix}`, async ({ page }, testInfo) => {
      await open(page, size, scheme);
      const field = page.getByTestId("text-field");
      await field.pressSequentially("casa");
      await field.pressSequentially("ç");
      await expect(field).toBeFocused();
      await expectScreen(page, "casa", "2/2/0/0");
      await capture(page, testInfo, `estado-7-rechazo-c-cedilla-${suffix}`);
    });

    // State 8: the mode changes with the app open, from the mode of this loop to the
    // other one, without reloading. Two screenshots of the same page: before and after.
    // The file names say both modes, in that order.
    const other = SCHEMES.find((mode) => mode.scheme !== scheme)!;
    const change = `${size.width}x${size.height}-${name}-a-${other.name}.png`;

    test(`TC-078 — captura estado-8-cambio-de-modo-${change}`, async ({ page }, testInfo) => {
      await open(page, size, scheme);
      const field = page.getByTestId("text-field");
      await field.focus();
      await page.keyboard.insertText(MIXED_PHRASE);
      // The cursor in the middle of "Hola", as it must stay.
      await select({ page, field, dialogs: [] }, 3);
      await markDocument(page);
      await expectScreen(page, MIXED_PHRASE, "2/2/4/4");
      const painted = await readPainted(page);
      await expectModeLooks(page, painted, scheme);
      await capture(page, testInfo, `estado-8a-antes-del-cambio-${change}`);

      await page.emulateMedia({ colorScheme: other.scheme });

      await expectModeLooks(page, painted, other.scheme);
      await expectScreen(page, MIXED_PHRASE, "2/2/4/4");
      expect(await readPainted(page), "painted letters after the change").toBe(painted);
      await expect(field).toBeFocused();
      expect(await selectionOf(field), "cursor after the change").toEqual([3, 3]);
      await expectSameDocument(page, "the screenshot after the change");
      await capture(page, testInfo, `estado-8b-despues-del-cambio-${change}`);
    });
  }

  // States 2 and 2b again, cut at what the keyboard leaves in sight, with the screen not
  // moved. Whether the cards fit is TC-061 in didactic-screen.spec.ts.
  for (const { state, slug, text, counts } of TYPING) {
    const { width, height } = ABOVE_KEYBOARD;
    const fileName = `estado-${state}-teclado-${slug}-${width}x${height}-${name}.png`;

    test(`TC-061 — captura ${fileName}`, async ({ page }, testInfo) => {
      await open(page, ABOVE_KEYBOARD, scheme);
      const field = page.getByTestId("text-field");
      await field.pressSequentially(text);
      await expect(field).toBeFocused();
      await expectScreen(page, text, counts);
      expect(await page.evaluate(() => window.scrollY), "scroll").toBe(0);
      await capture(page, testInfo, fileName);
    });
  }
}
