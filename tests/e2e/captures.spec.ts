import { test, expect, type Page, type TestInfo } from "@playwright/test";
import { countsOf, expectPainted, readPainted } from "./color-helpers";
import { readCounts } from "./field-helpers";

// Screenshots for the designer's visual review: the states of F-004 that exist in batch 2
// of VS-003 (_project/design/F-004/mockup.html, plan VS-003 §4): 1, 2, 3, 6 and 7.
// States 4, 5 and 8 come with later batches.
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

    // Where it passes 5 lines it is shown from the top: the layer follows the scroll of
    // the field from P-5 on, and state 5 (batch 3) shows it scrolled.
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
