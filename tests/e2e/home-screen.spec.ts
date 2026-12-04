import { test, expect, type BrowserContext, type Page } from "@playwright/test";
import { expectPainted, expectSameDocument, markDocument } from "./color-helpers";
import {
  APP_NAME,
  CLEAR_BUTTON_TEXT,
  expectCleared,
  expectEmptied,
  expectNoNotice,
  expectNothingStored,
  expectNoticeShown,
  expectOnlyTheApp,
  expectRejected,
  expectState,
  openApp,
  paste,
  readCounts,
  tapClearButton,
  type,
  watchRequests,
  withPausedClock,
  type App,
} from "./field-helpers";
import { COLORS, expectGroupImages, KEYS } from "./group-helpers";

// F-008, the icon on the home screen (plan VS-006 §3, P-1 to P-3, and §5.1). No test can
// "add to the home screen": what the app publishes is checked, and what it does in a window
// with the size of the full screen. The iPhone itself is checked by hand (TC-121).

// The full screen of the iPhone of 390 x 844, below its zone of the hour of 47 px.
const FULL_SCREEN = { width: 390, height: 797 };
const FIELD_LABEL = "Escribe una palabra o frase";
const C_CEDILLA = "\u{00E7}";
const ZERO_WIDTH_SPACE = "\u{200B}";

type Manifest = Record<string, unknown>;

// The one <link> of this kind, in the head, with the exact address of the contract: what the
// app declares and where it really points (plan §5.1, table of the <head>).
async function declaredAddress(page: Page, rel: string, href: string) {
  await expect(page.locator(`link[rel="${rel}"]`), `link rel="${rel}"`).toHaveCount(1);
  await expect(page.locator(`head > link[rel="${rel}"]`), `rel="${rel}" in the head`).toHaveCount(1);
  await expect(page.locator(`link[rel="${rel}"]`)).toHaveAttribute("href", href);
  const address = new URL(href, page.url());
  expect(address.origin, `address of the ${rel}`).toBe(new URL(page.url()).origin);
  return address.href;
}

// The manifest of the page that is open, asked to the address of the app itself.
async function readManifest(page: Page, context: BrowserContext) {
  const address = await declaredAddress(page, "manifest", "/manifest.webmanifest");
  const response = await context.request.get(address);
  expect(response.status(), "HTTP status of the manifest").toBe(200);
  return { manifest: (await response.json()) as Manifest, address };
}

// Where the icon of the home screen opens the app: the start_url the manifest declares.
async function readStartUrl(page: Page, context: BrowserContext) {
  await page.goto("/");
  const { manifest, address } = await readManifest(page, context);
  expect(typeof manifest.start_url, "start_url of the manifest").toBe("string");
  return new URL(manifest.start_url as string, address).href;
}

async function openAt(page: Page, address: string): Promise<App> {
  const dialogs: string[] = [];
  page.on("dialog", (dialog) => {
    dialogs.push(dialog.message());
    void dialog.dismiss();
  });
  await page.goto(address);
  const field = page.getByTestId("text-field");
  await expect(field).toBeVisible();
  await expect.poll(() => readCounts(page), "counts when it opens").toBe("0/0/0/0");
  await field.focus();
  return { page, field, dialogs };
}

// The app as the icon opens it (simulated): its start page, in the full screen.
async function openFromIcon(page: Page, context: BrowserContext) {
  await page.setViewportSize(FULL_SCREEN);
  return openAt(page, await readStartUrl(page, context));
}

async function writeCasa(app: App) {
  await type(app, "casa");
  await expectState(app, "casa", "2/2/0/0");
  await expectPainted(app.page, "CVCV");
}

// ---------------------------------------------------------------------------
// P-1: the name and the icon (CA-63).

type Rgb = [number, number, number];
const BOARD: Rgb = [20, 32, 23]; // #142017
const VOWEL: Rgb = [255, 123, 114]; // #ff7b72
const CONSONANT: Rgb = [130, 177, 255]; // #82b1ff
const DIGIT: Rgb = [255, 183, 77]; // #ffb74d
const ICON_SIZE = 180;
const COLOR_TOLERANCE = 12;
// F-008 §5.1, rule 3: the drawing stays 12 px or more away from each side.
const MARGIN = 12;

// Points of the PNG and their color. The first five are the ones of the table of plan §5.1;
// the rest come from the exact drawing (F-008 §5.1, rule 6, moved by (4, -2)): the round
// part of "a" and "b" with the board inside, and the little stroke on top of "1".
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

// The pixels of the downloaded file, decoded in an empty page: what is read is the image
// itself, not what is declared about it (L-049).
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

test("TC-115 — la app publica su nombre, exactamente Contapp, desde su propia dirección, y el título de la pestaña y el de la pantalla siguen iguales (CA-63, C-010, C-013)", async ({
  page,
  context,
}) => {
  await page.goto("/");

  const { manifest } = await readManifest(page, context);

  expect(manifest.name, "name of the manifest").toBe(APP_NAME);
  expect(manifest.short_name, "short_name of the manifest").toBe(APP_NAME);
  expect(manifest.lang, "lang of the manifest").toBe("es-CO");
  // The only icon is the apple-touch-icon (plan §2.4 and §5.1).
  expect(Object.keys(manifest), "keys of the manifest").not.toContain("icons");
  await expect(page).toHaveTitle(APP_NAME);
  await expect(page.getByTestId("app-title")).toHaveText(APP_NAME);
});

test("TC-115 — el ícono se descarga de la dirección de la app: PNG de 180 × 180, sin ningún píxel transparente y con el dibujo «a b 1» de colores (CA-63, C-010)", async ({
  page,
  context,
}) => {
  await page.goto("/");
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

// ---------------------------------------------------------------------------
// P-2: full screen (CA-64, CA-65).

test("TC-116 — la app declara que se abre a pantalla completa desde su dirección, y esa página de inicio abre como recién abierta (CA-64, C-012)", async ({
  page,
  context,
}) => {
  await page.setViewportSize(FULL_SCREEN);
  await page.goto("/");
  const origin = new URL(page.url()).origin;

  const { manifest, address } = await readManifest(page, context);

  expect(manifest.display, "display of the manifest").toBe("standalone");
  expect(new URL(String(manifest.start_url), address).href, "start page").toBe(`${origin}/`);
  expect(new URL(String(manifest.scope), address).href, "scope").toBe(`${origin}/`);
  // The whole manifest of the contract: no icons and no colors (plan §5.1).
  expect(manifest, "the whole manifest").toEqual({
    name: APP_NAME,
    short_name: APP_NAME,
    lang: "es-CO",
    start_url: "/",
    scope: "/",
    display: "standalone",
  });

  const app = await openAt(page, new URL(String(manifest.start_url), address).href);

  await expect(page).toHaveTitle(APP_NAME);
  await expect(page.getByTestId("app-title")).toHaveText(APP_NAME);
  await expect(page.getByTestId("clear-button")).toBeVisible();
  await expect(page.getByTestId("clear-button")).toHaveText(CLEAR_BUTTON_TEXT);
  await expect(page.getByLabel(FIELD_LABEL)).toHaveAttribute("data-testid", "text-field");
  await expectState(app, "", "0/0/0/0");
  await expectPainted(page, "");
  await expectGroupImages(page, COLORS.light);
});

const MODES = [
  {
    scheme: "light",
    mode: "modo claro",
    content: "#ffffff",
    media: "(prefers-color-scheme: light)",
    background: "rgb(255, 255, 255)",
  },
  {
    scheme: "dark",
    mode: "modo oscuro",
    content: "#142017",
    media: "(prefers-color-scheme: dark)",
    background: "rgb(20, 32, 23)",
  },
] as const;

test("TC-117 — cabecera: la zona de la hora se pide del color de la pantalla en cada modo, y nada pone la página debajo de ella (CA-65)", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByTestId("text-field")).toBeVisible();

  await expect(page.locator('meta[name="theme-color"]'), "theme-color tags").toHaveCount(2);
  for (const { scheme, content, media, background } of MODES) {
    const tag = page.locator(`head > meta[name="theme-color"][media="${media}"]`);
    await expect(tag, `theme-color of ${scheme} mode`).toHaveCount(1);
    await expect(tag).toHaveAttribute("content", content);
    await page.emulateMedia({ colorScheme: scheme });
    // Both colors as the browser resolves them: the token of the screen and the tag.
    const colors = await page.evaluate(
      (value) => {
        const probe = document.createElement("div");
        document.body.append(probe);
        probe.style.color = "var(--color-bg)";
        const token = getComputedStyle(probe).color;
        probe.style.color = value;
        const declared = getComputedStyle(probe).color;
        probe.remove();
        return { token, declared };
      },
      (await tag.getAttribute("content"))!,
    );
    expect(colors, `--color-bg and theme-color in ${scheme} mode`).toEqual({
      token: background,
      declared: background,
    });
  }
  const colorScheme = page.locator('meta[name="color-scheme"]');
  await expect(colorScheme, "color-scheme tag").toHaveCount(1);
  await expect(colorScheme).toHaveAttribute("content", "light dark");
  for (const selector of [
    'meta[name="apple-mobile-web-app-status-bar-style"]',
    'meta[name="apple-mobile-web-app-capable"]',
    'link[rel="apple-touch-startup-image"]',
  ]) {
    await expect(page.locator(selector), selector).toHaveCount(0);
  }
  await expect(page.locator('meta[name="viewport"]')).toHaveCount(1);
  expect(
    await page.locator('meta[name="viewport"]').getAttribute("content"),
    "viewport",
  ).not.toContain("viewport-fit");
});

// The two screens of plan §5.1: what on the screen is at y, in the page is at y - zone.
const SCREENS = [
  { screen: "390 × 844", window: FULL_SCREEN, zone: 47, titleAt: 55 },
  { screen: "320 × 568", window: { width: 320, height: 548 }, zone: 20, titleAt: 28 },
];

for (const { scheme, mode } of MODES) {
  for (const { screen, window: size, zone, titleAt } of SCREENS) {
    test(`TC-117 — disposición, ${screen}, ${mode}: el título y Borrar empiezan a ${titleAt} px de la pantalla, nada queda en la zona de la hora y no hay desplazamiento a los lados (CA-65)`, async ({
      page,
    }) => {
      await page.setViewportSize(size);
      await page.emulateMedia({ colorScheme: scheme });
      await openApp(page);

      const seen = await page.evaluate(() => {
        const top = (testId: string) =>
          document.querySelector(`[data-testid="${testId}"]`)!.getBoundingClientRect().top;
        return {
          scroll: window.scrollY,
          row: top("title-row"),
          title: top("app-title"),
          button: top("clear-button"),
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
        };
      });

      expect(seen.scroll, "scroll of the page").toBe(0);
      for (const [what, top] of [
        ["title row", seen.row],
        ["button Borrar", seen.button],
      ] as const) {
        expect(
          Math.abs(top + zone - titleAt),
          `top of the ${what}: ${top + zone}px of the screen, expected ${titleAt}px`,
        ).toBeLessThanOrEqual(0.5);
      }
      for (const [what, top] of Object.entries({
        row: seen.row,
        title: seen.title,
        button: seen.button,
      })) {
        expect(top, `top of the ${what} in the page`).toBeGreaterThanOrEqual(0);
      }
      expect(seen.clientWidth, "width of the page").toBe(size.width);
      expect(seen.scrollWidth, "horizontal scroll of the page").toBe(seen.clientWidth);
    });
  }
}

// With the keyboard open: what is left of the page and where things must end (plan §5.1).
// At 320 the cards are not asked for (P-D2 a).
const KEYBOARDS = [
  {
    screen: "390 × 844",
    window: { width: 390, height: 449 },
    limit: 439,
    whole: ["clear-button", "text-field", ...KEYS.map((key) => `count-card-${key}`)],
    what: "Borrar, el campo y las 4 fichas",
  },
  {
    screen: "320 × 568",
    window: { width: 320, height: 288 },
    limit: 278,
    whole: ["clear-button", "text-field"],
    what: "Borrar y el campo",
  },
];

const WRITTEN = [
  { state: "con el campo vacío", text: "", counts: "0/0/0/0" },
  { state: 'con "la casa" + salto + "el sol"', text: "la casa\nel sol", counts: "5/6/0/0" },
];

for (const { scheme, mode } of MODES) {
  for (const { screen, window: size, limit, whole, what } of KEYBOARDS) {
    for (const { state, text, counts } of WRITTEN) {
      test(`TC-117 — teclado (aproximación), ${screen}, ${mode}, ${state}: ${what} terminan a ${limit} px o menos de la página (CA-65, D-021)`, async ({
        page,
      }) => {
        await page.setViewportSize(size);
        await page.emulateMedia({ colorScheme: scheme });
        const app = await openApp(page);
        if (text) await type(app, text);
        await expect(app.field).toBeFocused();
        await expectState(app, text, counts);

        const seen = await page.evaluate(
          (testIds) => ({
            scroll: window.scrollY,
            boxes: testIds.map((testId) => {
              const box = document
                .querySelector(`[data-testid="${testId}"]`)!
                .getBoundingClientRect();
              return { testId, top: box.top, bottom: box.bottom, height: box.height };
            }),
          }),
          whole,
        );

        expect(seen.scroll, "scroll of the page").toBe(0);
        expect(
          seen.boxes.filter((box) => box.height <= 0 || box.top < 0 || box.bottom > limit),
          `elements that are not whole above ${limit}px`,
        ).toEqual([]);
      });
    }
  }
}

// ---------------------------------------------------------------------------
// P-3: everything the same from the icon (CA-66, CA-67, CA-68). No app code of its own.

test('TC-118 — desde la página de inicio, a pantalla completa: "casa", "ç" con su aviso de 5 s, "sol", Borrar, el carácter 101 y lo invisible pegado, igual que en Safari (CA-66, C-001, C-011, C-012, C-015, C-017, C-018, A-001, A-002, D-007)', async ({
  page,
  context,
}) => {
  const app = await withPausedClock(page, () => openFromIcon(page, context));

  await writeCasa(app);

  await type(app, C_CEDILLA);
  await expectCleared(app, "typing c with cedilla");
  await page.clock.runFor(4999);
  await expectNoticeShown(app, "4999 ms after the letter");
  await page.clock.runFor(1);
  await expectNoNotice(app);

  await type(app, "sol");
  await expectState(app, "sol", "1/2/0/0");
  await expectPainted(page, "CVC");

  await tapClearButton(app);
  await expectEmptied(app, "tapping Borrar");

  const hundred = "a".repeat(100);
  await type(app, hundred);
  await expectState(app, hundred, "100/0/0/0");
  await expectRejected(app, () => type(app, "b"), "the character 101");

  await tapClearButton(app);
  await expectEmptied(app, "tapping Borrar with 100 characters");
  await app.field.focus();
  await paste(app, `a${ZERO_WIDTH_SPACE}`);
  await expectState(app, "a", "1/0/0/0", 1);
  await expectPainted(page, "V");
});

// Everything as just opened, and a silent rejection right after leaves it so: nothing of
// what was written before is hidden somewhere (L-110).
async function expectOpensEmpty(app: App, what: string) {
  await expectEmptied(app, what);
  await app.field.focus();
  await expectRejected(app, () => paste(app, ZERO_WIDTH_SPACE), `an invisible alone, ${what}`);
  expect(await app.field.inputValue(), `field ${what}`).toBe("");
}

test('TC-119 — "casa", cerrar la página y abrir otra vez la página de inicio: campo vacío, nada pintado, 0/0/0/0 y sin aviso (CA-67, C-010, C-012, D-017)', async ({
  page,
  context,
}) => {
  const app = await openFromIcon(page, context);
  const startUrl = page.url();
  await writeCasa(app);

  await page.close();
  const again = await context.newPage();
  await again.setViewportSize(FULL_SCREEN);
  const reopened = await openAt(again, startUrl);

  await expectOpensEmpty(reopened, "opening again");
});

test('TC-119 — "casa" en la página de inicio, ir a otra página y volver atrás: abre vacía y sin aviso (CA-67, C-010, D-017)', async ({
  page,
  context,
}) => {
  const app = await openFromIcon(page, context);
  const startUrl = page.url();
  await writeCasa(app);
  await page.goto("about:blank");

  await page.goBack();

  await page.waitForLoadState("load");
  expect(page.url(), "address after going back").toBe(startUrl);
  await expect(app.field).toBeVisible();
  await expect.poll(() => readCounts(page), "counts after going back").toBe("0/0/0/0");
  await expectOpensEmpty(app, "going back");
});

test('TC-119 — "casa" en la página de inicio, volver atrás y otra vez adelante: abre vacía y sin aviso (CA-67, C-010, D-017)', async ({
  page,
  context,
}) => {
  await page.setViewportSize(FULL_SCREEN);
  const startUrl = await readStartUrl(page, context);
  const other = await context.newPage();
  await other.setViewportSize(FULL_SCREEN);
  const before = "data:text/html,<p>otra</p>";
  await other.goto(before);
  const app = await openAt(other, startUrl);
  await writeCasa(app);
  await other.goBack();
  expect(other.url(), "address after going back").toBe(before);

  await other.goForward();

  await other.waitForLoadState("load");
  expect(other.url(), "address after going forward").toBe(startUrl);
  await expect(app.field).toBeVisible();
  await expect.poll(() => readCounts(other), "counts after going forward").toBe("0/0/0/0");
  await expectOpensEmpty(app, "going forward");
});

for (const { persisted, kind } of [
  { persisted: true, kind: "restaurada de la memoria del navegador (pageshow persisted: true)" },
  { persisted: false, kind: "mostrada otra vez sin memoria (pageshow persisted: false)" },
]) {
  test(`TC-119 — "casa" en la página de inicio y la página ${kind}: queda vacía y sin aviso (CA-67, C-010, D-017)`, async ({
    page,
    context,
  }) => {
    const app = await openFromIcon(page, context);
    await writeCasa(app);

    await page.evaluate((fromMemory) => {
      window.dispatchEvent(new PageTransitionEvent("pageshow", { persisted: fromMemory }));
    }, persisted);

    await expectOpensEmpty(app, "pageshow");
  });
}

// What the page sees when the user goes to another app and comes back without closing it:
// it is hidden and shown again, with no load and no pageshow.
async function setVisibility(page: Page, state: "hidden" | "visible") {
  await page.evaluate((value) => {
    Object.defineProperty(document, "visibilityState", { configurable: true, get: () => value });
    Object.defineProperty(document, "hidden", { configurable: true, get: () => value === "hidden" });
    document.dispatchEvent(new Event("visibilitychange", { bubbles: true }));
    window.dispatchEvent(new Event(value === "hidden" ? "blur" : "focus"));
  }, state);
}

test('TC-119 — control de P-6: "casa", ir a otra app y volver sin cerrar (oculta y otra vez a la vista): sigue "casa" pintada, 2/2/0/0, sin aviso y sin cargar de nuevo (CA-67)', async ({
  page,
  context,
}) => {
  const app = await openFromIcon(page, context);
  await writeCasa(app);
  await markDocument(page);

  await setVisibility(page, "hidden");
  expect(await page.evaluate(() => document.visibilityState), "the page is hidden").toBe("hidden");
  await setVisibility(page, "visible");
  // A reload started by the page would need a moment to be seen.
  await page.waitForTimeout(500);

  await expectSameDocument(page, "coming back");
  await expectState(app, "casa", "2/2/0/0", 4);
  await expectPainted(page, "CVCV");
});

type PermissionWindow = Window & { permissionCalls?: Record<string, number> };

const NO_CALLS = {
  notifications: 0,
  position: 0,
  watchPosition: 0,
  microphoneAndCamera: 0,
  push: 0,
  persistentStorage: 0,
};

// Runs in the page before anything of the app: every way of asking for a permission only
// counts and does nothing (L-093). What the engine does not have is added, so that an app
// that asks "if it exists" is counted too.
function countPermissionRequests() {
  const calls: Record<string, number> = {
    notifications: 0,
    position: 0,
    watchPosition: 0,
    microphoneAndCamera: 0,
    push: 0,
    persistentStorage: 0,
  };
  (window as PermissionWindow).permissionCalls = calls;
  const put = (target: object, name: string, value: unknown) =>
    Object.defineProperty(target, name, { configurable: true, writable: true, value });
  const ensure = (target: object, name: string, value: object) => {
    if (!(name in target) || !(target as Record<string, unknown>)[name]) put(target, name, value);
    return (target as Record<string, object>)[name];
  };
  const count = (target: object, name: string, key: string) =>
    put(target, name, () => {
      calls[key]++;
      return new Promise(() => {});
    });
  const prototypeOrSelf = (target: object) => {
    const prototype = Object.getPrototypeOf(target) as object;
    return prototype === Object.prototype ? target : prototype;
  };

  count(ensure(window, "Notification", {}), "requestPermission", "notifications");
  const geolocation = prototypeOrSelf(ensure(navigator, "geolocation", {}));
  count(geolocation, "getCurrentPosition", "position");
  count(geolocation, "watchPosition", "watchPosition");
  const media = prototypeOrSelf(ensure(navigator, "mediaDevices", {}));
  count(media, "getUserMedia", "microphoneAndCamera");
  const push = ensure(window, "PushManager", { prototype: {} }) as { prototype: object };
  count(push.prototype, "subscribe", "push");
  count(prototypeOrSelf(ensure(navigator, "storage", {})), "persist", "persistentStorage");
}

const permissionCalls = (page: Page) =>
  page.evaluate(() => (window as PermissionWindow).permissionCalls);

// One call to each one, as an app would make it.
async function askForEveryPermission(page: Page) {
  await page.evaluate(() => {
    const push = (window as unknown as { PushManager: { prototype: { subscribe(): unknown } } })
      .PushManager;
    void Notification.requestPermission();
    navigator.geolocation.getCurrentPosition(() => {});
    navigator.geolocation.watchPosition(() => {});
    void navigator.mediaDevices.getUserMedia({ audio: true, video: true });
    void push.prototype.subscribe();
    void navigator.storage.persist();
  });
}

test('TC-120 — desde la página de inicio, "casa" y Borrar: ningún permiso pedido, todo se pide a la dirección de la app, nada lleva el texto, nada de lo escrito queda guardado y no hay palabra propuesta (CA-68, C-009, C-010)', async ({
  page,
  context,
}) => {
  await context.addInitScript(countPermissionRequests);
  const requests = watchRequests(page, context);
  const app = await openFromIcon(page, context);

  await page.waitForLoadState("networkidle");
  expect(await permissionCalls(page), "permissions asked the first time it opens").toEqual(NO_CALLS);
  // The counters prove that they count, where there is something to count (L-093).
  await askForEveryPermission(page);
  expect(await permissionCalls(page), "one call to each, from the test").toEqual({
    notifications: 1,
    position: 1,
    watchPosition: 1,
    microphoneAndCamera: 1,
    push: 1,
    persistentStorage: 1,
  });
  await page.reload();
  await expect.poll(() => readCounts(page)).toBe("0/0/0/0");
  await page.waitForLoadState("networkidle");
  expect(await app.field.inputValue(), "no word proposed when it opens").toBe("");
  expect((await app.field.getAttribute("placeholder")) ?? "", "no word shown in the field").toBe("");
  expect(await permissionCalls(page), "permissions asked when it opens").toEqual(NO_CALLS);

  await writeCasa(app);
  await expectNothingStored(page, context);
  await tapClearButton(app);
  await expectEmptied(app, "tapping Borrar");
  await page.waitForLoadState("networkidle");

  expect(await permissionCalls(page), "permissions asked").toEqual(NO_CALLS);
  expectOnlyTheApp(requests, page.url(), ["casa"]);
  await expectNothingStored(page, context);
  expect(await app.field.inputValue(), "no word proposed after Borrar").toBe("");
  expect(app.dialogs, "browser dialogs").toEqual([]);
});
