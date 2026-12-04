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
import {
  expectCleared,
  expectNoNotice,
  expectNoticeShown,
  KEYBOARD_LIMIT,
  openAppPaused,
  readCounts,
  select,
  selectionOf,
  tapClearButton,
  type,
  waitForOfflineCopy,
  withPausedClock,
  type App,
} from "./field-helpers";
import { startAppServer, type AppServer } from "./app-server";
import { COLORS, imageStyle, KEYS } from "./group-helpers";
import { CARD_MIN_HEIGHTS, readMinHeights } from "./notice-helpers";

// Screenshots for the designer's visual review: the states of F-004
// (_project/design/F-004/mockup.html, plan VS-003 §4): 1 to 6 and 8. State 7 (the silent
// rejection of a foreign letter) no longer exists since VS-004.
// And the states 1 to 6 of F-006 (_project/design/F-006/mockup-a.html, plan VS-004 §4),
// whose files start with "f006-": they are taken with the clock paused.
// And the states of F-007 (_project/design/F-007/mockup-a.html, plan VS-005 §4): batch 1 has
// 1, 2, 3, 4 (before touching), 5, 7 and 8; batch 2 adds 4b (after touching with the notice
// on screen) and 6 (after touching). Their files start with "f007-".
// And the states of F-008 (F-008 §5.6, plan VS-006 §4, batch 1): 4, 5, 6, 7 and 9, in the
// size of the full screen. Their files start with "f008-".
// And the states 1 and 5 of F-009 without internet (plan VS-006 §4, batch 2), "f009-".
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

// F-006. "casa" and then a letter of another language: everything cleared, with the notice.
const C_CEDILLA = "\u{00E7}";

async function clearCasa(app: App) {
  await type(app, "casa");
  await type(app, C_CEDILLA);
  await expectCleared(app, "typing c with cedilla");
}

// A screenshot with the notice proves it is the one with its minimum height (P-6, L-020).
async function expectNoticeWithItsHeight(page: Page) {
  expect(await readMinHeights(page), "calculated min-height").toEqual(CARD_MIN_HEIGHTS);
}

// States 1 and 3 to 6 of F-006 §5.7 (state 2, with the keyboard open, goes apart). Each one
// proves what is on screen before the screenshot.
const NOTICE_STATES: Array<{ slug: string; reach: (app: App) => Promise<void> }> = [
  {
    slug: "1-sin-aviso",
    reach: async (app) => {
      await type(app, "casa");
      await expectScreen(app.page, "casa", "2/2/0/0");
      await expect(app.field).toBeFocused();
      await expectNoNotice(app);
    },
  },
  {
    // Keyboard closed: the field without focus.
    slug: "3-aviso-teclado-cerrado",
    reach: async (app) => {
      await clearCasa(app);
      await app.field.blur();
      await expect(app.field).not.toBeFocused();
      await expectScreen(app.page, "", "0/0/0/0");
      await expectNoticeShown(app);
      await expectNoticeWithItsHeight(app.page);
    },
  },
  {
    slug: "4-aviso-y-sol",
    reach: async (app) => {
      await clearCasa(app);
      await type(app, "sol");
      await expectScreen(app.page, "sol", "1/2/0/0");
      await expect(app.field).toBeFocused();
      await expectNoticeShown(app);
      await expectNoticeWithItsHeight(app.page);
    },
  },
  {
    slug: "5-otra-letra-con-el-aviso",
    reach: async (app) => {
      await clearCasa(app);
      await app.page.clock.runFor(3000);
      await type(app, "sol");
      await expectScreen(app.page, "sol", "1/2/0/0");
      await type(app, C_CEDILLA);
      await expectCleared(app, "the second letter");
      await expectNoticeWithItsHeight(app.page);
    },
  },
  {
    slug: "6-despues-de-que-se-va",
    reach: async (app) => {
      await clearCasa(app);
      await app.page.clock.runFor(5500);
      await expectScreen(app.page, "", "0/0/0/0");
      await expect(app.field).toBeFocused();
      await expectNoNotice(app);
    },
  },
];

for (const { scheme, name } of SCHEMES) {
  for (const size of [IPHONE, NARROW]) {
    for (const { slug, reach } of NOTICE_STATES) {
      const fileName = `f006-estado-${slug}-${size.width}x${size.height}-${name}.png`;

      test(`TC-086 — captura ${fileName}`, async ({ page }, testInfo) => {
        await page.setViewportSize(size);
        await page.emulateMedia({ colorScheme: scheme });
        const app = await openAppPaused(page);
        await reach(app);
        await capture(page, testInfo, fileName);
      });
    }
  }

  const { width, height } = ABOVE_KEYBOARD;
  const fileName = `f006-estado-2-aviso-teclado-abierto-${width}x${height}-${name}.png`;

  test(`TC-086 — captura ${fileName}`, async ({ page }, testInfo) => {
    await page.setViewportSize(ABOVE_KEYBOARD);
    await page.emulateMedia({ colorScheme: scheme });
    const app = await openAppPaused(page);
    await clearCasa(app);
    await expect(app.field).toBeFocused();
    await expectNoticeWithItsHeight(page);
    expect(await page.evaluate(() => window.scrollY), "scroll").toBe(0);
    await capture(page, testInfo, fileName);
  });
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

// What is written in the screenshots with the keyboard open (F-007 and F-008). For F-007 the
// page keeps in sight there the 4 groups, which end above the limit.
const F007_KEYBOARD = [
  { slug: "vacio", text: "", counts: "0/0/0/0" },
  { slug: "casa", text: "casa", counts: "2/2/0/0" },
  { slug: "frase-50", text: FIFTY_PHRASE, counts: "17/20/0/1" },
];

// F-008, batch 1 of VS-006: the app at full screen (simulated), that is, the screen less
// the zone of the hour, which the page does not draw (plan VS-006 §5.1). With the keyboard
// open, also less the keyboard and its bar. Whether things fit is TC-117 in
// home-screen.spec.ts: each screenshot only proves what is written and that Borrar is whole.
const FULL_SCREENS = [
  { width: 390, height: 797 },
  { width: 320, height: 548 },
];
const FULL_SCREENS_WITH_KEYBOARD = [
  { width: 390, height: 449 },
  { width: 320, height: 288 },
];
// State 9: the narrow screens, with "casa", as in the mockup (section 6).
const NARROW_FULL_SCREENS = [
  { width: 320, height: 548 },
  { width: 360, height: 733 },
];

async function expectNoSidewaysScroll(page: Page) {
  const sizes = await page.evaluate(() => ({
    scroll: document.documentElement.scrollWidth,
    client: document.documentElement.clientWidth,
  }));
  expect(sizes.scroll, "horizontal scroll of the page").toBeLessThanOrEqual(sizes.client);
}

for (const { scheme, name } of SCHEMES) {
  for (const size of FULL_SCREENS) {
    const suffix = `${size.width}x${size.height}-${name}.png`;

    // State 4: just opened from the icon.
    test(`TC-117 — captura f008-estado-4-recien-abierta-${suffix}`, async ({ page }, testInfo) => {
      await open(page, size, scheme);
      await expectScreen(page, "", "0/0/0/0");
      await expectButtonInSight(page);
      await expectNoNotice({ page, field: page.getByTestId("text-field"), dialogs: [] });
      await capture(page, testInfo, `f008-estado-4-recien-abierta-${suffix}`);
    });

    // State 5: with text, keyboard closed.
    test(`TC-117 — captura f008-estado-5-con-texto-${suffix}`, async ({ page }, testInfo) => {
      await open(page, size, scheme);
      const field = page.getByTestId("text-field");
      await field.pressSequentially("casa");
      await field.blur();
      await expect(field).not.toBeFocused();
      await expectScreen(page, "casa", "2/2/0/0");
      await expectButtonInSight(page);
      await expectNoNotice({ page, field, dialogs: [] });
      await capture(page, testInfo, `f008-estado-5-con-texto-${suffix}`);
    });
  }

  // State 6: keyboard open, the field active: empty, "casa" and the phrase of 50.
  for (const size of FULL_SCREENS_WITH_KEYBOARD) {
    for (const { slug, text, counts } of F007_KEYBOARD) {
      const fileName = `f008-estado-6-teclado-${slug}-${size.width}x${size.height}-${name}.png`;

      test(`TC-117 — captura ${fileName}`, async ({ page }, testInfo) => {
        await open(page, size, scheme);
        const field = page.getByTestId("text-field");
        await field.focus();
        if (text) await field.pressSequentially(text);
        await expect(field).toBeFocused();
        await expectScreen(page, text, counts);
        expect(await page.evaluate(() => window.scrollY), "scroll").toBe(0);
        await expectButtonInSight(page);
        await expectNoNotice({ page, field, dialogs: [] });
        await capture(page, testInfo, fileName);
      });
    }
  }

  // State 7: the notice on screen ("casa", "ç", then "sol"), with the keyboard closed and
  // open. The clock is paused, so the notice is there in the screenshot.
  for (const [size, keyboard] of [
    ...FULL_SCREENS.map((size) => [size, false] as const),
    ...FULL_SCREENS_WITH_KEYBOARD.map((size) => [size, true] as const),
  ]) {
    const slug = keyboard ? "aviso-teclado" : "aviso";
    const fileName = `f008-estado-7-${slug}-${size.width}x${size.height}-${name}.png`;

    test(`TC-118 — captura ${fileName}`, async ({ page }, testInfo) => {
      await page.setViewportSize(size);
      await page.emulateMedia({ colorScheme: scheme });
      const app = await openAppPaused(page);
      await clearCasa(app);
      await type(app, "sol");
      if (!keyboard) await app.field.blur();
      await expectScreen(page, "sol", "1/2/0/0");
      await expectNoticeShown(app);
      await expectNoticeWithItsHeight(page);
      await expectButtonInSight(page);
      await capture(page, testInfo, fileName);
    });
  }

  for (const size of NARROW_FULL_SCREENS) {
    const fileName = `f008-estado-9-angosto-${size.width}x${size.height}-${name}.png`;

    test(`TC-117 — captura ${fileName}`, async ({ page }, testInfo) => {
      await open(page, size, scheme);
      const field = page.getByTestId("text-field");
      await field.pressSequentially("casa");
      await field.blur();
      await expectScreen(page, "casa", "2/2/0/0");
      await expectButtonInSight(page);
      await expectNoSidewaysScroll(page);
      await capture(page, testInfo, fileName);
    });
  }
}

// F-009, batch 2 of VS-006: the app opened without internet (F-009 §5.1), states 1 (empty)
// and 5 ("pingüino"; the notice, after a "ç"), at full screen, with the keyboard closed. Each
// one has its own server, whose network is cut once the copy of the app is there.
const OFFLINE_STATES: Array<{
  tc: string;
  slug: string;
  reach: (app: App) => Promise<void>;
}> = [
  {
    tc: "TC-122",
    slug: "f009-estado-1-sin-conexion-vacio",
    reach: async (app) => {
      // The loading above leaves the field with focus; state 1 is just opened (D-059).
      await app.field.blur();
      await expect(app.field).not.toBeFocused();
      await expectScreen(app.page, "", "0/0/0/0");
      await expectNoNotice(app);
    },
  },
  {
    tc: "TC-124",
    slug: "f009-estado-5-sin-conexion-pinguino",
    reach: async (app) => {
      await type(app, "ping\u{00FC}ino");
      await app.field.blur();
      await expectScreen(app.page, "ping\u{00FC}ino", "4/4/0/0");
      await expectNoNotice(app);
    },
  },
  {
    tc: "TC-124",
    slug: "f009-estado-5-sin-conexion-aviso",
    reach: async (app) => {
      await type(app, "ping\u{00FC}ino");
      await type(app, C_CEDILLA);
      await expectCleared(app, "typing c with cedilla without internet");
      await app.field.blur();
      await expectNoticeShown(app);
      await expectNoticeWithItsHeight(app.page);
    },
  },
];

// The 4 images are there, each in the color of its group. Their size changes with the width
// of the screen, so it is not asked here.
async function expectImagesOfTheGroups(page: Page, scheme: "light" | "dark") {
  for (const key of KEYS) {
    const image = await imageStyle(page, key);
    expect(image.mask, `image of ${key}`).toContain("data:image/svg+xml");
    expect(image.backgroundColor, `color of the image of ${key}`).toBe(COLORS[scheme][key]);
  }
}

// Opens with internet, waits for the copy, cuts the network and loads again, with the clock
// paused so the notice is still there in the screenshot.
async function openWithoutInternet(page: Page, server: AppServer): Promise<App> {
  const field = page.getByTestId("text-field");
  await page.goto(server.url);
  await expect(field).toBeVisible();
  await waitForOfflineCopy(page);
  server.setNetwork("down");
  return withPausedClock(page, async () => {
    await page.reload();
    await expect(field).toBeVisible();
    await expect.poll(() => readCounts(page)).toBe("0/0/0/0");
    await field.focus();
    return { page, field, dialogs: [] };
  });
}

for (const { scheme, name } of SCHEMES) {
  for (const size of FULL_SCREENS) {
    for (const { tc, slug, reach } of OFFLINE_STATES) {
      const fileName = `${slug}-${size.width}x${size.height}-${name}.png`;

      test(`${tc} — captura ${fileName}`, async ({ page }, testInfo) => {
        await page.setViewportSize(size);
        await page.emulateMedia({ colorScheme: scheme });
        const server = await startAppServer();
        try {
          const app = await openWithoutInternet(page, server);
          await reach(app);
          await expectImagesOfTheGroups(page, scheme);
          await expectButtonInSight(page);
          await capture(page, testInfo, fileName);
        } finally {
          await server.close();
        }
      });
    }
  }
}

// F-007, batch 1: the button Borrar (the states of F-007 §5.8). Each screenshot proves first
// what is on screen: the button is there, with the counts and the notice of its state.
const NARROWEST_WITH_20PX = { width: 360, height: 780 };
const PRESSED_BACKGROUND = { light: "rgb(17, 34, 17)", dark: "rgb(245, 245, 238)" };

async function expectButtonInSight(page: Page) {
  const button = page.getByTestId("clear-button");
  await expect(button).toBeVisible();
  const box = (await button.boundingBox())!;
  const size = page.viewportSize()!;
  expect(box.x, "left side of the button").toBeGreaterThanOrEqual(0);
  expect(box.x + box.width, "right side of the button").toBeLessThanOrEqual(size.width);
  expect(box.y + box.height, "bottom of the button").toBeLessThanOrEqual(size.height);
}

for (const { scheme, name } of SCHEMES) {
  for (const size of [IPHONE, NARROW]) {
    const suffix = `${size.width}x${size.height}-${name}.png`;

    // State 1: with text, keyboard closed (a touch outside the field).
    test(`TC-100 — captura f007-estado-1-con-texto-${suffix}`, async ({ page }, testInfo) => {
      await open(page, size, scheme);
      const field = page.getByTestId("text-field");
      await field.focus();
      await field.pressSequentially("casa");
      await field.blur();
      await expect(field).not.toBeFocused();
      await expectScreen(page, "casa", "2/2/0/0");
      await expectButtonInSight(page);
      await expectNoNotice({ page, field, dialogs: [] });
      await capture(page, testInfo, `f007-estado-1-con-texto-${suffix}`);
    });

    // State 2: empty field, the app just opened. The button looks the same as in state 1.
    test(`TC-100 — captura f007-estado-2-vacio-${suffix}`, async ({ page }, testInfo) => {
      await open(page, size, scheme);
      await expectScreen(page, "", "0/0/0/0");
      await expectButtonInSight(page);
      await expectNoNotice({ page, field: page.getByTestId("text-field"), dialogs: [] });
      await capture(page, testInfo, `f007-estado-2-vacio-${suffix}`);
    });

    // State 4, before touching: the notice is on screen ("casa", "ç", then "sol").
    test(`TC-100 — captura f007-estado-4-aviso-a-la-vista-${suffix}`, async ({ page }, testInfo) => {
      await page.setViewportSize(size);
      await page.emulateMedia({ colorScheme: scheme });
      const app = await openAppPaused(page);
      await clearCasa(app);
      await type(app, "sol");
      await expectScreen(page, "sol", "1/2/0/0");
      await expect(app.field).toBeFocused();
      await expectNoticeShown(app);
      await expectNoticeWithItsHeight(page);
      await expectButtonInSight(page);
      await capture(page, testInfo, `f007-estado-4-aviso-a-la-vista-${suffix}`);
    });

    // State 4, after touching: everything empty and the same notice, with the clock paused.
    test(`TC-109 — captura f007-estado-4b-aviso-despues-de-tocar-${suffix}`, async ({
      page,
    }, testInfo) => {
      await page.setViewportSize(size);
      await page.emulateMedia({ colorScheme: scheme });
      const app = await openAppPaused(page);
      await clearCasa(app);
      await type(app, "sol");
      await expectScreen(page, "sol", "1/2/0/0");
      await tapClearButton(app);
      await expectScreen(page, "", "0/0/0/0");
      await expect(app.field).toBeFocused();
      await expectNoticeShown(app);
      await expectNoticeWithItsHeight(page);
      await expectButtonInSight(page);
      await capture(page, testInfo, `f007-estado-4b-aviso-despues-de-tocar-${suffix}`);
    });

    // State 6: after touching, the field empty and active, the button in its color.
    test(`TC-105 — captura f007-estado-6-despues-de-tocar-${suffix}`, async ({ page }, testInfo) => {
      await open(page, size, scheme);
      const field = page.getByTestId("text-field");
      const app = { page, field, dialogs: [] };
      await field.focus();
      await field.pressSequentially("casa");
      await expectScreen(page, "casa", "2/2/0/0");
      await tapClearButton(app);
      await expectScreen(page, "", "0/0/0/0");
      await expect(field).toBeFocused();
      await expectNoNotice(app);
      await expect(page.getByTestId("clear-button")).not.toBeFocused();
      await expectButtonInSight(page);
      await capture(page, testInfo, `f007-estado-6-despues-de-tocar-${suffix}`);
    });
  }

  // State 3: keyboard open. The page keeps 427 px in sight; the field has focus.
  for (const { slug, text, counts } of F007_KEYBOARD) {
    const { width, height } = ABOVE_KEYBOARD;
    const fileName = `f007-estado-3-teclado-${slug}-${width}x${height}-${name}.png`;

    test(`TC-100 — captura ${fileName}`, async ({ page }, testInfo) => {
      await open(page, ABOVE_KEYBOARD, scheme);
      const field = page.getByTestId("text-field");
      await field.focus();
      if (text) await field.pressSequentially(text);
      await expect(field).toBeFocused();
      await expectScreen(page, text, counts);
      expect(await page.evaluate(() => window.scrollY), "scroll").toBe(0);
      await expectButtonInSight(page);
      const grid = (await page.getByTestId("count-grid").boundingBox())!;
      expect(grid.y + grid.height, "the 4 groups end above the keyboard").toBeLessThanOrEqual(
        KEYBOARD_LIMIT,
      );
      await expectNoNotice({ page, field, dialogs: [] });
      await capture(page, testInfo, fileName);
    });
  }

  // State 5: the finger is on the button and has not lifted yet.
  test(`TC-100 — captura f007-estado-5-presionado-${IPHONE.width}x${IPHONE.height}-${name}.png`, async ({
    page,
  }, testInfo) => {
    await open(page, IPHONE, scheme);
    const field = page.getByTestId("text-field");
    await field.focus();
    await field.pressSequentially("casa");
    await expectScreen(page, "casa", "2/2/0/0");
    const button = page.getByTestId("clear-button");
    await expect(button).toBeVisible();
    const box = (await button.boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down();
    await expect(button).toHaveCSS("background-color", PRESSED_BACKGROUND[scheme]);
    await capture(
      page,
      testInfo,
      `f007-estado-5-presionado-${IPHONE.width}x${IPHONE.height}-${name}.png`,
    );
    await page.mouse.up();
  });

  // State 7: the focus reaches the button with Tab, from a page just opened.
  test(`TC-100 — captura f007-estado-7-foco-${IPHONE.width}x${IPHONE.height}-${name}.png`, async ({
    page,
  }, testInfo) => {
    await open(page, IPHONE, scheme);
    await page.keyboard.press("Tab");
    await expect(page.getByTestId("clear-button")).toBeFocused();
    await expectScreen(page, "", "0/0/0/0");
    await capture(
      page,
      testInfo,
      `f007-estado-7-foco-${IPHONE.width}x${IPHONE.height}-${name}.png`,
    );
  });

  // State 8: the narrow screens, with "casa". The button is whole, with no sideways scroll.
  for (const size of [NARROW, NARROWEST_WITH_20PX]) {
    const fileName = `f007-estado-8-angosto-${size.width}x${size.height}-${name}.png`;

    test(`TC-100 — captura ${fileName}`, async ({ page }, testInfo) => {
      await open(page, size, scheme);
      const field = page.getByTestId("text-field");
      await field.focus();
      await field.pressSequentially("casa");
      await field.blur();
      await expectScreen(page, "casa", "2/2/0/0");
      await expectButtonInSight(page);
      const sizes = await page.evaluate(() => ({
        scroll: document.documentElement.scrollWidth,
        client: document.documentElement.clientWidth,
      }));
      expect(sizes.scroll, "horizontal scroll of the page").toBeLessThanOrEqual(sizes.client);
      await capture(page, testInfo, fileName);
    });
  }
}
