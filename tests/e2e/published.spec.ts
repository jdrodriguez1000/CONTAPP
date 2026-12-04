import { test, expect, type BrowserContext, type Page, type TestInfo } from "@playwright/test";
import { startAppServer } from "./app-server";
import {
  expectColoredLetters,
  expectColorsAligned,
  expectFieldTextHidden,
  expectModeLooks,
  expectPainted,
  expectReadOnce,
  markDocument,
  recordChanges,
  recordedChanges,
  TEXT_COLOR,
  TRANSPARENT,
} from "./color-helpers";
import {
  APP_NAME,
  changeMode,
  CLEAR_BUTTON_TEXT,
  expectCleared,
  expectEmptied,
  expectEntered,
  expectImageBesideNumber,
  expectNoNotice,
  expectNothingStored,
  expectNoticeShown,
  expectOnlyTheApp,
  expectState,
  paste,
  readCounts,
  readNotice,
  screenText,
  select,
  selectionOf,
  tapClearButton,
  type,
  waitForOfflineCopy,
  watchRequests,
  withPausedClock,
  type App,
} from "./field-helpers";
import {
  CARD_MIN_HEIGHTS,
  expectAnnouncedOnce,
  expectedNoticeLooks,
  readMinHeights,
  readNoticeLooks,
} from "./notice-helpers";
import {
  card,
  cardLooks,
  COLORS,
  expectGroupImages,
  IMAGE_GAP,
  IMAGE_SIZE,
  KEYS,
  number,
  type Colors,
} from "./group-helpers";

// Runs only in the "published" project, whose baseURL is E2E_BASE_URL (plan VS-001 §5.3).
test("P-2: la dirección publicada abre con el título Contapp", async ({ page }) => {
  // Without this guard, a missing variable would fail with an unclear navigation error.
  expect(
    process.env.E2E_BASE_URL,
    "E2E_BASE_URL must hold the published address",
  ).toBeTruthy();

  await page.goto("/");

  await expect(page).toHaveTitle("Contapp");
  await expect(page.getByTestId("app-title")).toHaveText("Contapp");
  await expect(page.locator("html")).toHaveAttribute("lang", "es-CO");
});

// P-10 (plan VS-001 §3 and §5.1): the whole journey on the published version.
// Counts are written as "vowel/consonant/digit/other".

const ZERO = "0/0/0/0";
const EVIDENCE = "_project/slices/VS-006/evidence/published";
const CARDS = [
  { key: "vowel", name: "Vocales" },
  { key: "consonant", name: "Consonantes" },
  { key: "digit", name: "Números" },
  { key: "other", name: "Otros" },
];

async function openPublished(page: Page): Promise<App> {
  const publishedUrl = process.env.E2E_BASE_URL;
  expect(publishedUrl, "E2E_BASE_URL must hold the published address").toBeTruthy();

  const dialogs: string[] = [];
  page.on("dialog", (dialog) => {
    dialogs.push(dialog.message());
    void dialog.dismiss();
  });

  const response = await page.goto("/");

  // The address itself serves the app: no error page and no platform login.
  expect(response?.status(), "HTTP status of the published address").toBe(200);
  expect(new URL(page.url()).origin, "no redirect to another site").toBe(
    new URL(publishedUrl ?? "").origin,
  );
  await expect(page).toHaveTitle("Contapp");
  return { page, field: page.getByTestId("text-field"), dialogs };
}

// Empty field, the four names in order, each one with its "0".
async function expectEmptyScreen({ page, field }: App) {
  await expect(field).toBeVisible();
  await expect(field).toHaveValue("");
  await expect(page.getByTestId("count-grid").locator("dt")).toHaveText(
    CARDS.map((card) => card.name),
  );
  for (const card of CARDS) {
    const locator = page.getByTestId(`count-card-${card.key}`);
    await expect(locator).toBeVisible();
    await expect(locator.locator("dt")).toHaveText(card.name);
    await expect(page.getByTestId(`count-${card.key}`)).toHaveText(/^0$/);
  }
}

// A fixed folder: `npm run test:published` runs without --output.
async function saveEvidence(page: Page, testInfo: TestInfo, fileName: string) {
  const path = `${EVIDENCE}/${fileName}`;
  await page.screenshot({ path, scale: "css" });
  await testInfo.attach(fileName, { path, contentType: "image/png" });
}

test("TC-001 — publicada: campo vacío, los 4 grupos en 0 y sin pantalla de cuenta (C-010, C-012)", async ({
  page,
}, testInfo) => {
  const app = await openPublished(page);

  await expectEmptyScreen(app);
  await expect(app.field).not.toBeFocused();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Contapp");
  await expect(page.getByLabel("Escribe una palabra o frase")).toHaveAttribute(
    "data-testid",
    "text-field",
  );
  await expect(page.locator("html")).toHaveAttribute("lang", "es-CO");

  // No account screen: same path, no password, and the field and the button are the only
  // controls (expectNoNotice checks them).
  expect(new URL(page.url()).pathname).toBe("/");
  await expect(page.locator('input[type="password"]')).toHaveCount(0);
  expect((await page.locator("body").innerText()).replace(/\s+/g, " ").trim()).toBe(
    screenText("0/0/0/0"),
  );
  await expectNoNotice(app);

  await saveEvidence(page, testInfo, "tc-001-al-abrir.png");
});

test('TC-002 — publicada: escribir "casa" letra por letra cambia los conteos con cada letra (C-001)', async ({
  page,
}, testInfo) => {
  const app = await openPublished(page);
  await expectEmptyScreen(app);

  // readCounts reads once, with no retries: §5.1 says the counts are already up to date.
  await app.field.pressSequentially("c");
  await expect(app.field).toHaveValue("c");
  expect(await readCounts(page), 'counts after "c"').toBe("0/1/0/0");

  await app.field.pressSequentially("a");
  await expect(app.field).toHaveValue("ca");
  expect(await readCounts(page), 'counts after "ca"').toBe("1/1/0/0");

  await app.field.pressSequentially("s");
  await expect(app.field).toHaveValue("cas");
  expect(await readCounts(page), 'counts after "cas"').toBe("1/2/0/0");

  await app.field.pressSequentially("a");
  await expect(app.field).toHaveValue("casa");
  expect(await readCounts(page), 'counts after "casa"').toBe("2/2/0/0");
  await expectNoNotice(app);

  await saveEvidence(page, testInfo, "tc-002-casa.png");
});

// CA-7 only. That the counts change while typing is proved by TC-002.
test('TC-024 — publicada: escribir "casa" y recargar deja el campo vacío y los 4 en 0, sin guardar nada (C-010)', async ({
  page,
  context,
}, testInfo) => {
  const app = await openPublished(page);
  await expectEmptyScreen(app);
  await app.field.pressSequentially("casa");
  await expect(app.field).toHaveValue("casa");

  await expectNothingStored(page, context);

  await page.reload();
  await expectEmptyScreen(app);
  expect(await readCounts(page), "counts after reload").toBe(ZERO);
  await expectNoNotice(app);

  await saveEvidence(page, testInfo, "tc-024-despues-de-recargar.png");

  // Opening the address again, in a new tab of the same browser.
  await expectEmptyScreen(await openPublished(await context.newPage()));
});

// ---------------------------------------------------------------------------
// P-6 (plan VS-002 §3 and §5.1): the images and colors on the published version.
// In every test the colors are checked before the images, so that against a version
// with colors and no images the failure is the missing image (L-021).

const MIXED_PHRASE = "¡Hola, 2026! \u{1F600}";

// Number and the 4 sides of the border of each card, in the color of its group.
async function expectGroupColors(page: Page, colors: Colors) {
  for (const key of KEYS) {
    await expect(number(page, key), `number of ${key}`).toHaveCSS("color", colors[key]);
    for (const side of ["top", "right", "bottom", "left"]) {
      await expect(card(page, key), `${side} border of ${key}`).toHaveCSS(
        `border-${side}-color`,
        colors[key],
      );
    }
  }
}

// The computed style says which mask was asked for, not that it was painted: only the
// published address sends the headers of the platform, which could block the drawing.
// So the pixels of each image on screen are read: part of the 44 x 44 square is drawn
// and part is not. Returns one 0/1 per pixel (is it different from the card?).
async function paintedImage(page: Page, key: string) {
  const clip = await number(page, key).evaluate((el, size) => {
    const box = el.getBoundingClientRect();
    return {
      x: box.left + parseFloat(getComputedStyle(el).paddingLeft),
      y: box.top + (box.height - size) / 2,
      width: size,
      height: size,
    };
  }, IMAGE_SIZE);
  const shot = await page.screenshot({ clip, scale: "css" });
  const background = await card(page, key).evaluate((el) => getComputedStyle(el).backgroundColor);

  // Decoded in an empty page, which has no restrictions of the app address.
  const decoder = await page.context().newPage();
  const pixels = await decoder.evaluate(
    async ([source, color]) => {
      const image = new Image();
      image.src = source;
      await image.decode();
      const canvas = document.createElement("canvas");
      canvas.width = image.width;
      canvas.height = image.height;
      const context = canvas.getContext("2d") as CanvasRenderingContext2D;
      context.drawImage(image, 0, 0);
      const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
      const card = (color.match(/\d+/g) ?? []).map(Number);
      return Array.from({ length: data.length / 4 }, (_, i) =>
        card.some((channel, c) => Math.abs(data[i * 4 + c] - channel) > 40) ? 1 : 0,
      );
    },
    [`data:image/png;base64,${shot.toString("base64")}`, background] as const,
  );
  await decoder.close();
  return pixels;
}

async function expectImagesPainted(page: Page) {
  const shapes: number[][] = [];
  for (const key of KEYS) {
    const shape = await paintedImage(page, key);
    const painted = shape.filter(Boolean).length;
    expect(painted, `painted pixels of the image of ${key}`).toBeGreaterThan(100);
    expect(painted, `empty pixels left in the image of ${key}`).toBeLessThan(shape.length - 100);
    for (const [index, other] of shapes.entries()) {
      expect(
        shape.filter((pixel, i) => pixel !== other[i]).length,
        `pixels that differ between the images of ${KEYS[index]} and ${key}`,
      ).toBeGreaterThan(100);
    }
    shapes.push(shape);
  }
}

const IMAGE_MODES = [
  { id: "TC-050", scheme: "light", mode: "modo claro", file: "tc-050-imagenes-claro.png" },
  { id: "TC-051", scheme: "dark", mode: "modo oscuro", file: "tc-051-imagenes-oscuro.png" },
] as const;

for (const { id, scheme, mode, file } of IMAGE_MODES) {
  test(`${id} — publicada, ${mode}: las 4 fichas en 0 con su color y su imagen de 44 px pintada junto al número; las 4 imágenes son distintas`, async ({
    page,
  }, testInfo) => {
    await page.emulateMedia({ colorScheme: scheme });
    const app = await openPublished(page);
    await expectEmptyScreen(app);
    await expectGroupColors(page, COLORS[scheme]);

    await expectGroupImages(page, COLORS[scheme]);
    for (const key of KEYS) {
      await expectImageBesideNumber(page, key, IMAGE_SIZE, IMAGE_GAP);
    }
    await expectImagesPainted(page);
    await expectNoNotice(app);

    await saveEvidence(page, testInfo, file);
  });
}

test('TC-053 — publicada: pegar "¡Hola, 2026! 😀" da 2/2/4/4 con la imagen y el color iguales que vacía, y al borrar todo siguen iguales con los 4 en 0 (C-001, C-006, C-007, C-008, C-012)', async ({
  page,
}, testInfo) => {
  await page.emulateMedia({ colorScheme: "light" });
  const app = await openPublished(page);
  await expectEmptyScreen(app);
  await expectGroupColors(page, COLORS.light);
  // First the image must be there: "the same as before" proves nothing without it.
  await expectGroupImages(page, COLORS.light);
  const empty = await cardLooks(page);

  await app.field.focus();
  await paste(app, MIXED_PHRASE);
  await expectState(app, MIXED_PHRASE, "2/2/4/4");
  expect(await cardLooks(page), "looks with text").toEqual(empty);
  await expectImagesPainted(page);

  // The picture shows the text with the keyboard closed.
  await app.field.blur();
  await saveEvidence(page, testInfo, "tc-053-con-texto.png");

  await app.field.selectText();
  await app.field.press("Backspace");
  await expectState(app, "", "0/0/0/0");
  expect(await cardLooks(page), "looks after deleting everything").toEqual(empty);
});

// Control: it also passes on a version without images. It watches what the platform
// may add to a published page (plan §7 R-4): it is not weakened if it shows up.
test('TC-055 — publicada: al abrir, escribir "casa" y recargar, todo se pide a la dirección publicada, nada lleva el texto y nada queda guardado (C-010)', async ({
  page,
  context,
}) => {
  const requests = watchRequests(page, context);

  const app = await openPublished(page);
  await page.waitForLoadState("networkidle");
  await expectEmptyScreen(app);
  await app.field.pressSequentially("casa");
  await expectState(app, "casa", "2/2/0/0");
  await app.field.blur();
  await page.waitForLoadState("networkidle");
  await expectNothingStored(page, context);

  // Leaving and loading again must not send the text or ask another site either.
  await page.reload();
  await page.waitForLoadState("networkidle");
  await expectEmptyScreen(app);
  await expectNothingStored(page, context);

  expectOnlyTheApp(requests, process.env.E2E_BASE_URL!, ["casa"]);
});

// ---------------------------------------------------------------------------
// P-7 (plan VS-003 §3 and §5.1): the painted letters on the published version. Each test
// asks first for the layer of colors, so that against a version without it (the preview
// of batch 1) the failure is that the layer is not there (L-021).

// ¡ H o l a , space 2 0 2 6 ! space emoji (TC-065).
const MIXED_PAINTED = "OCVCVO_NNNNO_E";

async function expectLayer(page: Page) {
  await expect(page.getByTestId("colored-text"), "the layer of colors").toHaveCount(1);
}

test('TC-074 — publicada: pegar "¡Hola, 2026! 😀" pinta cada letra en su color sobre ella, con 2/2/4/4, el cursor en el color del texto y el texto del campo transparente (C-001, C-006, C-007, C-008)', async ({
  page,
}, testInfo) => {
  await page.emulateMedia({ colorScheme: "light" });
  const app = await openPublished(page);
  await expectEmptyScreen(app);
  await app.field.focus();

  await paste(app, MIXED_PHRASE);

  await expectState(app, MIXED_PHRASE, "2/2/4/4");
  await expectLayer(page);
  await expectColoredLetters(page, MIXED_PAINTED, "light");
  // The published CSS is rewritten by the build (L-055).
  await expect(app.field).toHaveCSS("caret-color", TEXT_COLOR.light);
  await expect(app.field).toHaveCSS("-webkit-text-fill-color", TRANSPARENT);
  await expectColorsAligned(app);

  // The picture shows the text with the keyboard closed.
  await app.field.blur();
  await saveEvidence(page, testInfo, "tc-074-letras-claro.png");
});

test('TC-078 — publicada: con "¡Hola, 2026! 😀", cambiar a oscuro y volver a claro sin recargar cambia letras, números, bordes, imágenes y cursor; texto, cursor y conteos iguales', async ({
  page,
}, testInfo) => {
  await page.emulateMedia({ colorScheme: "light" });
  const app = await openPublished(page);
  await expectEmptyScreen(app);
  await app.field.focus();
  await paste(app, MIXED_PHRASE);
  await expectLayer(page);
  await select(app, 3);
  await markDocument(page);
  await expectState(app, MIXED_PHRASE, "2/2/4/4");
  expect(await selectionOf(app.field), "cursor before").toEqual([3, 3]);
  await expectPainted(page, MIXED_PAINTED);
  await expectModeLooks(page, MIXED_PAINTED, "light");

  await changeMode(app, "dark", "from light to dark");
  await saveEvidence(page, testInfo, "tc-078-letras-oscuro.png");

  await changeMode(app, "light", "back to light");
});

test('TC-077 — publicada: "casa" entra ya pintada letra por letra, y al recargar quedan vacíos el campo y la capa, con 0/0/0/0 (C-010, C-012)', async ({
  page,
}) => {
  const app = await openPublished(page);
  await expectEmptyScreen(app);
  await expectLayer(page);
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

  await page.reload();

  await expectEmptyScreen(app);
  await page.waitForLoadState("load");
  expect(await readCounts(page), "counts after reload").toBe(ZERO);
  await expectLayer(page);
  // No painted letter and no text left in the layer.
  await expectPainted(page, "");
});

test("TC-080 — publicada: con letras pintadas, el texto está una sola vez (la capa oculta al lector), el corrector sigue apagado, todo se pide a la dirección publicada y nada queda guardado (C-009, C-010, C-013)", async ({
  page,
  context,
}) => {
  const requests = watchRequests(page, context);
  // The same text as the local TC-080, which reads it from the accessible tree.
  const text = "mi casa 7";

  const app = await openPublished(page);
  await page.waitForLoadState("networkidle");
  await expectEmptyScreen(app);
  await expectLayer(page);
  await app.field.focus();
  await type(app, text);

  await expectColoredLetters(page, "CV_CVCV_N", "light");
  const layer = page.getByTestId("colored-text");
  await expect(layer).toHaveAttribute("aria-hidden", "true");
  expect(await layer.evaluate((el) => el.textContent), "text of the layer").toBe(text);
  await expectReadOnce(page, text);
  // Seen once: the field draws no letters of its own.
  await expectFieldTextHidden(app);
  for (const attribute of ["autocomplete", "autocorrect", "autocapitalize"]) {
    await expect(app.field).toHaveAttribute(attribute, "off");
  }
  await expect(app.field).toHaveAttribute("spellcheck", "false");
  await expectState(app, text, "3/3/1/0");

  await app.field.blur();
  await page.waitForLoadState("networkidle");
  await expectNothingStored(page, context);

  // Leaving and loading again must not send the text or ask another site either.
  await page.reload();
  await page.waitForLoadState("networkidle");
  await expectEmptyScreen(app);
  await expectNothingStored(page, context);

  expectOnlyTheApp(requests, process.env.E2E_BASE_URL!, ["casa"]);
});

// ---------------------------------------------------------------------------
// P-8 (plan VS-004 §3 and §5.1): the notice for the child on the published version. The
// clock is the one of Playwright: nothing waits 5 real seconds (L-076). Against a version
// that clears but has no notice (the preview of batch 1), the failure is the missing
// notice (L-021).

const C_CEDILLA = "\u{00E7}";

// The published app with its clock paused, "casa" written and cleared by a "ç".
async function openPublishedWithNotice(page: Page) {
  const app = await withPausedClock(page, async () => {
    const published = await openPublished(page);
    await expectEmptyScreen(published);
    return published;
  });
  await app.field.focus();
  await type(app, "casa");
  await expectEntered(app, "casa", "CVCV");
  await type(app, C_CEDILLA);
  await expectCleared(app, "typing c with cedilla");
  return app;
}

const NOTICE_MODES = [
  { scheme: "light", mode: "modo claro", file: "tc-086-aviso-claro.png" },
  { scheme: "dark", mode: "modo oscuro", file: "tc-086-aviso-oscuro.png" },
] as const;

for (const { scheme, mode, file } of NOTICE_MODES) {
  test(`TC-086 — publicada, ${mode}: "casa" + "ç" borra todo, con 0/0/0/0, y muestra el mensaje exacto con los estilos del diseño (C-011, C-012, C-013, C-017)`, async ({
    page,
  }, testInfo) => {
    await page.emulateMedia({ colorScheme: scheme });
    await openPublishedWithNotice(page);

    // The published CSS is rewritten by the build (L-055).
    expect(await readNoticeLooks(page), "styles of the notice").toEqual(
      expectedNoticeLooks(scheme, false),
    );
    expect(await readMinHeights(page), "calculated min-height").toEqual(CARD_MIN_HEIGHTS);

    await saveEvidence(page, testInfo, file);
  });
}

test('TC-091 — publicada: el aviso sigue a los 4,5 s, a los 5,5 s ya no está, y después "sol" entra con 1/2/0/0 (C-012, C-017, A-002)', async ({
  page,
}) => {
  const app = await openPublishedWithNotice(page);

  await page.clock.runFor(4500);
  await expectNoticeShown(app, "after 4.5 s");

  await page.clock.runFor(1000);
  await expectNoNotice(app);
  expect(await readNotice(page), "text of the region").toBe("");

  await type(app, "sol");
  await expectEntered(app, "sol", "CVC");
  expect(await readCounts(page), "counts of sol").toBe("1/2/0/0");
  await expectNoNotice(app);
});

test("TC-093 — publicada: con el aviso, una sola región status con el texto una vez, y el campo sigue activo (CA-41, CA-42)", async ({
  page,
}) => {
  const app = await openPublishedWithNotice(page);

  await expectAnnouncedOnce(page);
  await expect(app.field).toBeFocused();
  expect(await selectionOf(app.field), "cursor").toEqual([0, 0]);
});

// Control against the preview of batch 1 only up to the notice. It watches what the
// platform may add to a published page: it is not weakened if something shows up (L-048).
test('TC-098 — publicada: al escribir "casa" y "ç", con el aviso, al irse y al recargar, todo se pide a la dirección publicada, nada lleva el texto y nada queda guardado (C-009, C-010)', async ({
  page,
  context,
}) => {
  const requests = watchRequests(page, context);

  const app = await openPublishedWithNotice(page);
  await page.waitForLoadState("networkidle");
  await expectNothingStored(page, context);

  await page.clock.runFor(5500);
  await expectNoNotice(app);
  await app.field.blur();
  await page.waitForLoadState("networkidle");
  await expectNothingStored(page, context);

  // Leaving and loading again must not send the text or ask another site either.
  await page.reload();
  await page.waitForLoadState("networkidle");
  await expectEmptyScreen(app);
  await expectNothingStored(page, context);

  expectOnlyTheApp(requests, process.env.E2E_BASE_URL!, ["casa", C_CEDILLA]);
});

// ---------------------------------------------------------------------------
// P-8 (plan VS-005 §3 and §5.1): the button Borrar on the published version. Against a
// version where the button does nothing (the preview of batch 1), the failure is that
// the touch does not empty the screen (L-021).

const CLEAR_MODES = [
  { scheme: "light", mode: "modo claro", suffix: "claro" },
  { scheme: "dark", mode: "modo oscuro", suffix: "oscuro" },
] as const;

for (const { scheme, mode, suffix } of CLEAR_MODES) {
  test(`TC-101 / TC-104 — publicada, ${mode}: "casa", tocar Borrar deja el campo vacío y 0/0/0/0, y "sol" entra sin tocar el campo con 1/2/0/0 (CA-50, CA-52, C-012, C-017)`, async ({
    page,
  }, testInfo) => {
    await page.emulateMedia({ colorScheme: scheme });
    const app = await openPublished(page);
    await expectEmptyScreen(app);
    await app.field.focus();
    await type(app, "casa");
    await expectState(app, "casa", "2/2/0/0");
    await expectPainted(page, "CVCV");
    await saveEvidence(page, testInfo, `tc-101-antes-${suffix}.png`);

    await tapClearButton(app);

    await expectEmptied(app, "tapping Borrar");
    await saveEvidence(page, testInfo, `tc-101-despues-${suffix}.png`);

    // page.keyboard writes where the focus is: `type` would focus the field by itself.
    await page.keyboard.type("sol");
    await expectState(app, "sol", "1/2/0/0", 3);
    await expectPainted(page, "CVC");
  });
}

// ---------------------------------------------------------------------------
// P-9 (plan VS-006 §3 and §5.1): the name, the icon, the full screen and the opening without
// internet on the published version. TC-115 and TC-116 ask the same as in home-screen.spec.ts.

// The full screen of the iPhone of 390 x 844, below its zone of the hour of 47 px.
const FULL_SCREEN = { width: 390, height: 797 };

// The one <link> of this kind, in the head, with the exact address of the contract, and where
// it points: the published address itself.
async function declaredAddress(page: Page, rel: string, href: string) {
  await expect(page.locator(`link[rel="${rel}"]`), `link rel="${rel}"`).toHaveCount(1);
  await expect(page.locator(`head > link[rel="${rel}"]`), `rel="${rel}" in the head`).toHaveCount(1);
  await expect(page.locator(`link[rel="${rel}"]`)).toHaveAttribute("href", href);
  const address = new URL(href, page.url());
  expect(address.origin, `address of the ${rel}`).toBe(new URL(page.url()).origin);
  return address.href;
}

async function readManifest(page: Page, context: BrowserContext) {
  const address = await declaredAddress(page, "manifest", "/manifest.webmanifest");
  const response = await context.request.get(address);
  expect(response.status(), "HTTP status of the manifest").toBe(200);
  return { manifest: (await response.json()) as Record<string, unknown>, address };
}

type Rgb = [number, number, number];
const BOARD: Rgb = [20, 32, 23]; // #142017
const VOWEL: Rgb = [255, 123, 114]; // #ff7b72
const CONSONANT: Rgb = [130, 177, 255]; // #82b1ff
const DIGIT: Rgb = [255, 183, 77]; // #ffb74d
const ICON_SIZE = 180;
const COLOR_TOLERANCE = 12;
// F-008 §5.1, rule 3: the drawing stays 12 px or more away from each side.
const MARGIN = 12;

// Points of the PNG and their color (plan §5.1 and the exact drawing of F-008 §5.1).
const SAMPLES: Array<{ what: string; x: number; y: number; color: Rgb }> = [
  { what: "board, top left", x: 10, y: 10, color: BOARD },
  { what: "board, bottom right", x: 170, y: 170, color: BOARD },
  { what: 'stick of "a"', x: 64, y: 120, color: VOWEL },
  { what: 'stick of "b"', x: 86, y: 70, color: CONSONANT },
  { what: 'stick of "1"', x: 156, y: 100, color: DIGIT },
  { what: 'left of the circle of "a"', x: 24, y: 110, color: VOWEL },
  { what: 'top of the circle of "a"', x: 44, y: 90, color: VOWEL },
  { what: 'inside the circle of "a"', x: 44, y: 110, color: BOARD },
  { what: 'right of the circle of "b"', x: 126, y: 110, color: CONSONANT },
  { what: 'top of the circle of "b"', x: 106, y: 90, color: CONSONANT },
  { what: 'inside the circle of "b"', x: 106, y: 110, color: BOARD },
  { what: 'little stroke of "1"', x: 149, y: 57, color: DIGIT },
];

// The pixels of the downloaded file, decoded in an empty page (L-049).
async function decodeIcon(context: BrowserContext, file: Buffer) {
  const decoder = await context.newPage();
  const result = await decoder.evaluate(
    async ({ source, points, board, margin, tolerance }) => {
      const image = new Image();
      image.src = source;
      await image.decode();
      const canvas = document.createElement("canvas");
      canvas.width = image.width;
      canvas.height = image.height;
      const drawing = canvas.getContext("2d") as CanvasRenderingContext2D;
      drawing.drawImage(image, 0, 0);
      const { data } = drawing.getImageData(0, 0, canvas.width, canvas.height);
      let notOpaque = 0;
      let inTheMargin = 0;
      for (let y = 0; y < canvas.height; y++) {
        for (let x = 0; x < canvas.width; x++) {
          const at = (y * canvas.width + x) * 4;
          if (data[at + 3] !== 255) notOpaque++;
          const inside =
            x >= margin && x < canvas.width - margin && y >= margin && y < canvas.height - margin;
          if (!inside && board.some((channel, c) => Math.abs(data[at + c] - channel) > tolerance)) {
            inTheMargin++;
          }
        }
      }
      const colors = points.map(({ x, y }) => [
        ...data.slice((y * canvas.width + x) * 4, (y * canvas.width + x) * 4 + 3),
      ]);
      return { width: image.width, height: image.height, notOpaque, inTheMargin, colors };
    },
    {
      source: `data:image/png;base64,${file.toString("base64")}`,
      points: SAMPLES.map(({ x, y }) => ({ x, y })),
      board: BOARD,
      margin: MARGIN,
      tolerance: COLOR_TOLERANCE,
    },
  );
  await decoder.close();
  return result;
}

// The usual screen, with its title, its button, its label and its 4 painted images.
async function expectUsualScreen(app: App) {
  const { page } = app;
  await expect(page).toHaveTitle(APP_NAME);
  await expect(page.getByTestId("app-title")).toHaveText(APP_NAME);
  await expect(page.getByTestId("clear-button")).toBeVisible();
  await expect(page.getByTestId("clear-button")).toHaveText(CLEAR_BUTTON_TEXT);
  await expect(page.getByLabel("Escribe una palabra o frase")).toHaveAttribute(
    "data-testid",
    "text-field",
  );
  await expectEmptyScreen(app);
  await expectNoNotice(app);
  await expectImagesPainted(page);
}

test("TC-115 — publicada: la app publica su nombre, exactamente Contapp, desde su propia dirección (CA-63, C-010, C-013)", async ({
  page,
  context,
}) => {
  await openPublished(page);

  const { manifest } = await readManifest(page, context);

  expect(manifest.name, "name of the manifest").toBe(APP_NAME);
  expect(manifest.short_name, "short_name of the manifest").toBe(APP_NAME);
  expect(manifest.lang, "lang of the manifest").toBe("es-CO");
  expect(Object.keys(manifest), "keys of the manifest").not.toContain("icons");
  await expect(page).toHaveTitle(APP_NAME);
  await expect(page.getByTestId("app-title")).toHaveText(APP_NAME);
});

test("TC-115 — publicada: el ícono se descarga de la dirección publicada: PNG de 180 × 180, sin ningún píxel transparente y con el dibujo «a b 1» de colores (CA-63, C-010)", async ({
  page,
  context,
}) => {
  await openPublished(page);
  const address = await declaredAddress(page, "apple-touch-icon", "/apple-touch-icon.png");
  await expect(page.locator('link[rel="apple-touch-icon"]')).not.toHaveAttribute("sizes");

  const response = await context.request.get(address);

  expect(response.status(), "HTTP status of the icon").toBe(200);
  expect(response.headers()["content-type"], "content-type of the icon").toMatch(/^image\/png/);
  const file = await response.body();
  expect(file.subarray(0, 8).toString("hex"), "first bytes of a PNG file").toBe("89504e470d0a1a0a");
  const icon = await decodeIcon(context, file);
  expect({ width: icon.width, height: icon.height }, "size of the icon").toEqual({
    width: ICON_SIZE,
    height: ICON_SIZE,
  });
  expect(icon.notOpaque, "pixels with any transparency").toBe(0);
  const wrong = SAMPLES.flatMap((sample, index) => {
    const seen = icon.colors[index];
    const off = sample.color.some((channel, c) => Math.abs(seen[c] - channel) > COLOR_TOLERANCE);
    return off ? [`${sample.what} (${sample.x}, ${sample.y}): ${seen} for ${sample.color}`] : [];
  });
  expect(wrong, "points of the drawing with another color").toEqual([]);
  expect(icon.inTheMargin, `pixels of the drawing less than ${MARGIN} px from a side`).toBe(0);
});

test("TC-116 — publicada: la app declara que se abre a pantalla completa desde su dirección, y esa página de inicio abre como recién abierta (CA-64, C-012)", async ({
  page,
  context,
}, testInfo) => {
  await page.setViewportSize(FULL_SCREEN);
  await page.emulateMedia({ colorScheme: "light" });
  const app = await openPublished(page);
  const origin = new URL(page.url()).origin;

  const { manifest, address } = await readManifest(page, context);

  expect(manifest.display, "display of the manifest").toBe("standalone");
  expect(new URL(String(manifest.start_url), address).href, "start page").toBe(`${origin}/`);
  expect(new URL(String(manifest.scope), address).href, "scope").toBe(`${origin}/`);
  expect(manifest, "the whole manifest").toEqual({
    name: APP_NAME,
    short_name: APP_NAME,
    lang: "es-CO",
    start_url: "/",
    scope: "/",
    display: "standalone",
  });

  const response = await page.goto(new URL(String(manifest.start_url), address).href);

  expect(response?.status(), "HTTP status of the start page").toBe(200);
  expect(page.url(), "no redirect from the start page").toBe(`${origin}/`);
  await expectUsualScreen(app);
  await expectPainted(page, "");
  await expectGroupImages(page, COLORS.light);

  await saveEvidence(page, testInfo, "tc-116-al-abrir.png");
});

// The published version seen through the test server, which only passes on each request and
// its answer, so that the network can be cut (plan §5.3). `setOffline` is not used: it is not
// documented to reach a service worker in WebKit (L-121).
test('TC-122 — publicada, sin conexión: abrir, cortar la red y recargar: la pantalla de siempre con sus 4 imágenes pintadas, y "casa" da 2/2/0/0 (CA-70, C-010, C-012, D-017)', async ({
  page,
  context,
}, testInfo) => {
  const publishedUrl = process.env.E2E_BASE_URL;
  expect(publishedUrl, "E2E_BASE_URL must hold the published address").toBeTruthy();
  const server = await startAppServer({ upstream: publishedUrl });
  try {
    await page.emulateMedia({ colorScheme: "light" });
    const dialogs: string[] = [];
    page.on("dialog", (dialog) => {
      dialogs.push(dialog.message());
      void dialog.dismiss();
    });
    const response = await page.goto(server.url);
    expect(response?.status(), "HTTP status of the published page").toBe(200);
    const app: App = { page, field: page.getByTestId("text-field"), dialogs };
    await expectUsualScreen(app);
    await waitForOfflineCopy(page);

    server.setNetwork("down");
    // Proves the network is really cut: asked without the service worker, nothing answers.
    await expect(context.request.get(server.url), "the network is cut").rejects.toThrow();
    await page.reload();

    await expectUsualScreen(app);
    await type(app, "casa");
    await expectState(app, "casa", "2/2/0/0");
    await expectPainted(page, "CVCV");

    // The picture shows the text with the keyboard closed.
    await app.field.blur();
    await saveEvidence(page, testInfo, "tc-122-sin-conexion.png");
  } finally {
    await server.close();
  }
});
