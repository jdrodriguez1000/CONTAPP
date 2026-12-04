import { createHash } from "node:crypto";
import { test, expect, type BrowserContext, type Page } from "@playwright/test";
import { startAppServer, type AppServer, type SeenRequest } from "./app-server";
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
  paste,
  readCopies,
  readCounts,
  tapClearButton,
  type,
  waitForOfflineCopy,
  watchRequests,
  withPausedClock,
  type App,
} from "./field-helpers";
import { COLORS, expectGroupImages } from "./group-helpers";

// F-009, the app works without internet (plan VS-006 §3, P-4 to P-8, §5.2 and §5.3). Each
// test has its own server, so its own address, service worker and copy. The network is cut in
// that server, not with the tools of Playwright (L-121).

const FIELD_LABEL = "Escribe una palabra o frase";
const PINGUINO = "ping\u{00FC}ino";
const C_CEDILLA = "\u{00E7}";
const ARABIC_THREE = "\u{0663}";
const ZERO_WIDTH_SPACE = "\u{200B}";

let server: AppServer;

test.beforeEach(async () => {
  server = await startAppServer();
});

test.afterEach(async () => {
  await server.close();
});

// The app on screen after a load: field and counts in 0, ready to be written.
async function onScreen(page: Page): Promise<App> {
  const dialogs: string[] = [];
  page.on("dialog", (dialog) => {
    dialogs.push(dialog.message());
    void dialog.dismiss();
  });
  const field = page.getByTestId("text-field");
  await expect(field).toBeVisible();
  await expect.poll(() => readCounts(page), "counts when it opens").toBe("0/0/0/0");
  await field.focus();
  return { page, field, dialogs };
}

async function open(page: Page): Promise<App> {
  await page.goto(server.url);
  return onScreen(page);
}

async function openWithCopy(page: Page): Promise<App> {
  const app = await open(page);
  await waitForOfflineCopy(page);
  return app;
}

async function reload(page: Page): Promise<App> {
  await page.reload();
  return onScreen(page);
}

// What the page itself is told when the phone loses or gets back its connection: the server
// only cuts the network, it fires nothing in the page.
async function tellPage(page: Page, online: boolean) {
  await page.evaluate((value) => {
    Object.defineProperty(Navigator.prototype, "onLine", { configurable: true, get: () => value });
    window.dispatchEvent(new Event(value ? "online" : "offline"));
  }, online);
}

// From now on every page of this context that loads believes it has no connection.
async function loadAsOffline(context: BrowserContext) {
  await context.addInitScript(() => {
    Object.defineProperty(Navigator.prototype, "onLine", { configurable: true, get: () => false });
  });
}

// The usual screen, just opened: title, Borrar, label, empty field, the 4 cards in 0 with
// their image painted, and no notice nor any other text (CA-70, F-009 §5.1 state 1).
async function expectOpensComplete(app: App, what: string) {
  const { page } = app;
  await expect(page).toHaveTitle(APP_NAME);
  await expect(page.getByTestId("app-title")).toHaveText(APP_NAME);
  await expect(page.getByTestId("clear-button")).toBeVisible();
  await expect(page.getByTestId("clear-button")).toHaveText(CLEAR_BUTTON_TEXT);
  await expect(page.getByLabel(FIELD_LABEL)).toHaveAttribute("data-testid", "text-field");
  await expectEmptied(app, what);
  await expectGroupImages(page, COLORS.light);
}

// And it is alive: its own code came with it, so what is written is counted and painted.
async function expectCounts(app: App) {
  await type(app, "sol");
  await expectState(app, "sol", "1/2/0/0");
  await expectPainted(app.page, "CVC");
}

// ---------------------------------------------------------------------------
// P-4: the copy of the app (CA-72), with internet.

// The files the page the address serves names in `src` and `href`: those that start with one
// "/", without repeating and without "/" itself (plan §5.2). Read here with the parser of the
// browser, not with the function of the app.
async function filesNamedBy(page: Page, html: string) {
  return page.evaluate((source) => {
    const parsed = new DOMParser().parseFromString(source, "text/html");
    const values = [...parsed.querySelectorAll("[src], [href]")].flatMap((el) => [
      el.getAttribute("src"),
      el.getAttribute("href"),
    ]);
    return [...new Set(values.filter((value): value is string => /^\/(?!\/)./.test(value ?? "")))];
  }, html);
}

const pathOf = (url: string) => url.slice(new URL(url).origin.length);

test('TC-125 — con internet, "casa": hay exactamente una copia de la app, con "/" y los archivos que nombra esa página tal como los sirve la dirección, sin lo escrito y sin nada más guardado (CA-72, C-009, C-010)', async ({
  page,
  context,
}) => {
  const requests = watchRequests(page, context);
  const app = await openWithCopy(page);

  await type(app, "casa");
  await expectState(app, "casa", "2/2/0/0");
  await expectNothingStored(page, context, { typed: ["casa"] });

  const html = await (await context.request.get(server.url)).text();
  const declared = await filesNamedBy(page, html);
  // Proves the reading works: the page names its code, its style, its name and its icon.
  expect(declared).toEqual(
    expect.arrayContaining([
      "/manifest.webmanifest",
      "/apple-touch-icon.png",
      expect.stringMatching(/^\/assets\/.+\.js$/),
      expect.stringMatching(/^\/assets\/.+\.css$/),
    ]),
  );
  const { names, entries } = await readCopies(page);
  const digits = createHash("sha256").update(html, "utf8").digest("hex").slice(0, 16);
  expect(names, "caches of the browser").toEqual([`contapp-${digits}`]);
  expect(entries.map((entry) => pathOf(entry.url)).sort(), "entries of the copy").toEqual(
    ["/", ...declared].sort(),
  );
  const root = entries.find((entry) => pathOf(entry.url) === "/")!;
  expect(Buffer.from(root.body, "base64").toString("utf8"), "the / of the copy").toBe(html);
  expectOnlyTheApp(requests, server.url, ["casa"]);
});

test("TC-125 — la dirección sirve el ayudante en /sw.js y es un solo archivo, sin ningún import (plan P-4, C-010)", async ({
  page,
  context,
}) => {
  await openWithCopy(page);

  const response = await context.request.get(new URL("/sw.js", server.url).href);

  expect(response.status(), "HTTP status of /sw.js").toBe(200);
  expect(await response.text(), "code of the service worker").not.toMatch(/\bimport\b/);
});

// ---------------------------------------------------------------------------
// P-5: open without internet (CA-70, CA-72).

// Opened once with internet, "casa" written, and then no connection.
async function loseConnectionAfterCasa(page: Page, context: BrowserContext) {
  const app = await openWithCopy(page);
  await type(app, "casa");
  await expectState(app, "casa", "2/2/0/0");
  server.setNetwork("down");
  await loadAsOffline(context);
}

test('TC-122 — abrir con internet, "casa", cortar la conexión y recargar: la pantalla de siempre, vacía, con las 4 imágenes pintadas, sin aviso y sin página de error, y cuenta lo que se escribe (CA-70, C-010, C-012, D-017)', async ({
  page,
  context,
}) => {
  await loseConnectionAfterCasa(page, context);

  const app = await reload(page);

  await expectOpensComplete(app, "reloading without internet");
  await tellPage(page, false);
  await expectNoNotice(app);
  await expectCounts(app);
});

test("TC-122 — sin conexión, abrir la dirección en una página nueva: la pantalla de siempre, vacía y completa (CA-70, C-010, C-012, D-017)", async ({
  page,
  context,
}) => {
  await loseConnectionAfterCasa(page, context);
  await page.close();
  const again = await context.newPage();

  const app = await open(again);

  await expectOpensComplete(app, "opening a new page without internet");
  await expectCounts(app);
});

test('TC-122 — sin conexión, recargar, escribir "sol" y recargar otra vez: vuelve a abrir vacía y completa (CA-70, C-010, C-012, D-017)', async ({
  page,
  context,
}) => {
  await loseConnectionAfterCasa(page, context);
  await expectCounts(await reload(page));

  const app = await reload(page);

  await expectOpensComplete(app, "the second reload without internet");
  await expectCounts(app);
});

test("TC-123 — nunca abierta y sin conexión, la app no aparece; después de una sola apertura con internet, sin conexión ya abre completa (CA-70, C-012)", async ({
  page,
  context,
}) => {
  server.setNetwork("down");
  await expect(page.goto(server.url), "first opening without internet").rejects.toThrow();
  await expect(page.getByTestId("text-field")).toHaveCount(0);
  await expect(page.locator('[data-testid^="count-"]')).toHaveCount(0);

  server.setNetwork("online");
  // Another page of the same browser: the error page of the first one is left alone.
  const opened = await context.newPage();
  await openWithCopy(opened);
  server.setNetwork("down");
  await loadAsOffline(context);
  const app = await reload(opened);

  await expectOpensComplete(app, "the first opening without internet after one with it");
  await expectCounts(app);
});

// All that reached the server, or left the page, with any of the typed texts.
function carryingText(requests: SeenRequest[], typed: string[]) {
  const forms = typed.flatMap((text) => [text, encodeURIComponent(text)]);
  return requests.filter((seen) => {
    const sent = `${seen.path}\n${seen.body}\n${JSON.stringify(seen.headers)}`.toLowerCase();
    return forms.some((form) => sent.includes(form.toLowerCase()));
  });
}

// A request that a browser could give any text to: not a plain GET of a file of the app.
async function otherThanTheApp(page: Page, context: BrowserContext, requests: SeenRequest[]) {
  const html = await (await context.request.get(server.url)).text();
  const files = ["/", "/sw.js", ...(await filesNamedBy(page, html))];
  return requests
    .filter((seen) => seen.method !== "GET" || seen.body !== "" || !files.includes(seen.path))
    .map((seen) => `${seen.method} ${seen.path} ${seen.body}`);
}

const byUrl = (copies: Awaited<ReturnType<typeof readCopies>>) => ({
  names: copies.names,
  entries: [...copies.entries].sort((a, b) => a.url.localeCompare(b.url)),
});

test('TC-125 — "casa" con internet, "sol" sin conexión y "luna" al volver: la copia sigue siendo la de antes, byte por byte, no se guarda nada más y ninguna petición lleva lo escrito ni sale de la dirección (CA-72, C-009, C-010)', async ({
  page,
  context,
}) => {
  const requests = watchRequests(page, context);
  const first = await openWithCopy(page);
  // Before anything is written: the files of the app and nothing else.
  await expectNothingStored(page, context);
  const before = byUrl(await readCopies(page));
  await type(first, "casa");
  await expectState(first, "casa", "2/2/0/0");

  server.setNetwork("down");
  const app = await reload(page);
  await tellPage(page, false);
  await type(app, "sol");
  await expectState(app, "sol", "1/2/0/0");
  // "sol" is not looked for as a piece of text in the copy: the style of the app says
  // "solid". That nothing written got in is proved by the copy being the same, byte by byte.
  await expectNothingStored(page, context, { typed: ["casa"], offline: true });
  expect(byUrl(await readCopies(page)), "the copy after writing without internet").toEqual(before);

  server.setNetwork("online");
  await tellPage(page, true);
  await type(app, " luna");
  await expectState(app, "sol luna", "3/4/0/0");
  // Time for anything kept to be sent now that the connection is back.
  await page.waitForTimeout(1500);
  await page.waitForLoadState("networkidle");

  await expectNothingStored(page, context, { typed: ["casa", "luna"] });
  expect(byUrl(await readCopies(page)), "the copy after the connection is back").toEqual(before);
  expectOnlyTheApp(requests, server.url, ["casa", "sol", "luna"]);
  expect(carryingText(server.requests, ["casa", "sol", "luna"]), "requests with the text").toEqual(
    [],
  );
  expect(await otherThanTheApp(page, context, server.requests), "requests for other things").toEqual(
    [],
  );
});

// ---------------------------------------------------------------------------
// P-6: use everything without internet (CA-71, CA-73).

test('TC-124 — sin conexión: "pingüino", "ç" con su aviso de 5 s, "sol", Borrar, el carácter 101, "٣" y lo invisible pegado, igual que con internet (CA-71, C-001, C-006, C-011, C-012, C-015, C-017, C-018, A-001, A-002, D-007)', async ({
  page,
  context,
}) => {
  await openWithCopy(page);
  server.setNetwork("down");
  await loadAsOffline(context);
  const app = await withPausedClock(page, () => reload(page));

  await type(app, PINGUINO);
  await expectState(app, PINGUINO, "4/4/0/0");
  await expectPainted(page, "CVCCVVCV");

  await type(app, C_CEDILLA);
  await expectCleared(app, "typing c with cedilla without internet");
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
  await type(app, "a1");
  await expectState(app, "a1", "1/0/1/0", 2);
  await expectRejected(app, () => paste(app, ARABIC_THREE), "pasting an Arabic digit");

  await tapClearButton(app);
  await expectEmptied(app, 'tapping Borrar with "a1"');
  await app.field.focus();
  await paste(app, `a${ZERO_WIDTH_SPACE}`);
  await expectState(app, "a", "1/0/0/0", 1);
  await expectPainted(page, "V");
});

test('TC-126 — control: "ca" con internet, cortar, "sa", volver, " sol": "casa sol" pintada, 3/4/0/0, ningún mensaje en ningún momento, sin cargar de nuevo y ninguna petición lleva lo escrito (CA-73, C-010, C-017)', async ({
  page,
  context,
}) => {
  const requests = watchRequests(page, context);
  const app = await open(page);
  await markDocument(page);

  // The screen right after a change and a second later: a message that comes late is seen.
  async function expectStill(value: string, counts: string, moment: string) {
    await test.step(moment, async () => {
      await expectState(app, value, counts);
      await page.waitForTimeout(1000);
      await expectState(app, value, counts);
    });
  }

  await type(app, "ca");
  await expectStill("ca", "1/1/0/0", 'after "ca"');
  server.setNetwork("down");
  await tellPage(page, false);
  await expectStill("ca", "1/1/0/0", "after losing the connection");
  await type(app, "sa");
  await expectStill("casa", "2/2/0/0", 'after "sa"');
  server.setNetwork("online");
  await tellPage(page, true);
  await expectStill("casa", "2/2/0/0", "after getting the connection back");
  await type(app, " sol");
  await expectStill("casa sol", "3/4/0/0", 'after " sol"');

  await expectPainted(page, "CVCV_CVC");
  await expectSameDocument(page, "losing and getting back the connection");
  await page.waitForLoadState("networkidle");
  expectOnlyTheApp(requests, server.url, ["casa", "sol"]);
  expect(carryingText(server.requests, ["casa", "sol"]), "requests with the text").toEqual([]);
  // "ca" and "sa" are too short to look for ("Safari" is in every request): instead, nothing
  // but plain files of the app is ever asked for.
  expect(await otherThanTheApp(page, context, server.requests), "requests for other things").toEqual(
    [],
  );
});

// ---------------------------------------------------------------------------
// P-7: a network that does not answer (CA-74). Real time: the clock of Playwright only moves
// the page, not the service worker.

// A-003 (3 s) plus 0.5 s of margin of the test machine (plan §5.1).
const ON_SCREEN_MS = 3500;
// The worker waits NETWORK_WAIT_MS = 2500 for a network that does not answer (plan §2.4 and
// §5.2), counted from after the page asked to open. 100 ms less, for the rounding of clocks.
const WAITED_MS = 2400;
// Far over the limit: only so that a screen that never comes is told as such.
const GIVE_UP_MS = 10_000;

// Asks for the app and says how long it took to be on screen: field and the 4 cards in 0,
// with its code run.
async function timeToScreen(page: Page, ask: () => Promise<unknown>) {
  const asked = Date.now();
  await ask();
  const field = page.getByTestId("text-field");
  await expect(field).toBeVisible({ timeout: GIVE_UP_MS });
  await expect.poll(() => readCounts(page), { intervals: [50] }).toBe("0/0/0/0");
  await page.waitForLoadState("domcontentloaded", { timeout: GIVE_UP_MS });
  return { elapsed: Date.now() - asked, app: { page, field, dialogs: [] } as App };
}

async function expectOpenedAfterWaiting(opened: { elapsed: number; app: App }, what: string) {
  const { elapsed, app } = opened;
  expect(elapsed, `${what}: ms until the screen is there`).toBeLessThanOrEqual(ON_SCREEN_MS);
  expect(elapsed, `${what}: ms the network was waited for`).toBeGreaterThanOrEqual(WAITED_MS);
  await expectOpensComplete(app, what);
  await app.field.focus();
  await type(app, "casa");
  await expectState(app, "casa", "2/2/0/0");
  await expectPainted(app.page, "CVCV");
}

test('TC-127 — con una red que no responde, recargar: la pantalla de siempre, vacía y completa, aparece en 3 s o menos (3,5 s en la prueba) después de esperar a la red, y "casa" da 2/2/0/0 (CA-74, A-003, C-012)', async ({
  page,
}) => {
  const first = await openWithCopy(page);
  // Something written, so that an empty screen can only be the new one.
  await type(first, "sol");
  await expectState(first, "sol", "1/2/0/0");
  server.setNetwork("silent");

  const opened = await timeToScreen(page, () =>
    page.reload({ waitUntil: "commit", timeout: GIVE_UP_MS }),
  );

  await expectOpenedAfterWaiting(opened, "reloading with a network that does not answer");
});

test('TC-127 — con una red que no responde, abrir la dirección en una página nueva: la pantalla de siempre en 3 s o menos (3,5 s en la prueba), y "casa" da 2/2/0/0 (CA-74, A-003, C-012)', async ({
  page,
  context,
}) => {
  await openWithCopy(page);
  await page.close();
  const again = await context.newPage();
  server.setNetwork("silent");

  const opened = await timeToScreen(again, () =>
    again.goto(server.url, { waitUntil: "commit", timeout: GIVE_UP_MS }),
  );

  await expectOpenedAfterWaiting(opened, "a new page with a network that does not answer");
});

// ---------------------------------------------------------------------------
// P-8: a new version is published (CA-75). The two versions are told apart by marks that
// only the test sees, and by the names of the files of /assets/ (plan §5.3).

type Version = 1 | 2;

// The three marks of the page that is open.
function readMarks(page: Page) {
  return page.evaluate(() => ({
    html: document.querySelector('meta[name="test-version"]')?.getAttribute("content") ?? null,
    style: getComputedStyle(document.documentElement)
      .getPropertyValue("--test-version")
      .replace(/["'\s]/g, ""),
    script: document.documentElement.dataset.testVersion ?? null,
  }));
}

const marksOf = (version: Version) => ({
  html: `${version}`,
  style: `${version}`,
  script: `${version}`,
});

// The page is of that version in every piece: the three marks, and every file of /assets/ it
// loaded has the name that version gives it.
async function expectWholeVersion(page: Page, version: Version, what: string) {
  expect(await readMarks(page), `marks of the page: ${what}`).toEqual(marksOf(version));
  const assets = await page.evaluate(() =>
    performance
      .getEntriesByType("resource")
      .map((entry) => new URL(entry.name).pathname)
      .filter((path) => path.startsWith("/assets/")),
  );
  // Proves the list works: the code and the style are in it.
  expect(assets, `files of /assets/ loaded: ${what}`).toEqual(
    expect.arrayContaining([expect.stringMatching(/\.js$/), expect.stringMatching(/\.css$/)]),
  );
  expect(
    assets.filter((path) => path.startsWith("/assets/v2-") !== (version === 2)),
    `files of the other version: ${what}`,
  ).toEqual([]);
}

// One single copy, of the version the address publishes now: named after its page, with that
// page as "/" and exactly the files it names (plan §5.2).
async function expectCopyOfPublished(page: Page, context: BrowserContext, version: Version) {
  const html = await (await context.request.get(server.url)).text();
  expect(html, "mark of the published page").toContain(`name="test-version" content="${version}"`);
  const digits = createHash("sha256").update(html, "utf8").digest("hex").slice(0, 16);
  const declared = await filesNamedBy(page, html);
  await expect
    .poll(async () => (await readCopies(page)).names, { message: "caches of the browser" })
    .toEqual([`contapp-${digits}`]);
  const { entries } = await readCopies(page);
  expect(entries.map((entry) => pathOf(entry.url)).sort(), "entries of the copy").toEqual(
    ["/", ...declared].sort(),
  );
  const root = entries.find((entry) => pathOf(entry.url) === "/")!;
  expect(Buffer.from(root.body, "base64").toString("utf8"), "the / of the copy").toBe(html);
}

// Version 1 opened with internet, with its copy, and "casa" written.
async function openVersionOne(page: Page): Promise<App> {
  server.publishVersion(1);
  const app = await openWithCopy(page);
  await expectWholeVersion(page, 1, "the first opening");
  await type(app, "casa");
  await expectState(app, "casa", "2/2/0/0");
  return app;
}

test('TC-128 — control: se publica una versión nueva con la app abierta y "casa" escrito: texto, colores y conteos siguen iguales, la página sigue siendo la versión 1, sin aviso; y sin haberla abierto con internet, sin conexión abre la versión 1 completa (CA-75, C-010, C-017)', async ({
  page,
  context,
}) => {
  const app = await openVersionOne(page);
  await markDocument(page);

  server.publishVersion(2);

  // Right away and two seconds later: a change that comes late is seen.
  for (const wait of [0, 2000]) {
    await page.waitForTimeout(wait);
    await expectState(app, "casa", "2/2/0/0");
    await expectPainted(page, "CVCV");
    expect(await readMarks(page), `marks ${wait} ms after publishing`).toEqual(marksOf(1));
    await expectSameDocument(page, `${wait} ms after publishing a new version`);
  }

  server.setNetwork("down");
  await loadAsOffline(context);
  const again = await reload(page);

  await expectWholeVersion(page, 1, "without internet, never opened version 2");
  await expectOpensComplete(again, "without internet, never opened version 2");
  await expectCounts(again);
});

test('TC-128 — versión nueva publicada: al recargar con internet toda la página es la versión 2 en esa misma apertura, la copia pasa a ser la única y la de la versión 2, y sin conexión abre la versión 2 completa, sin ningún archivo de la 1 (CA-75, C-010, C-017)', async ({
  page,
  context,
}) => {
  await openVersionOne(page);
  server.publishVersion(2);

  const fresh = await reload(page);

  await expectWholeVersion(page, 2, "the first opening after publishing");
  await expectOpensComplete(fresh, "the first opening after publishing");
  await waitForOfflineCopy(page);
  await expectCopyOfPublished(page, context, 2);
  await type(fresh, "casa");
  await expectState(fresh, "casa", "2/2/0/0");
  await expectPainted(page, "CVCV");
  await expectNothingStored(page, context, { typed: ["casa"] });

  server.setNetwork("down");
  await loadAsOffline(context);
  const offline = await reload(page);

  await expectWholeVersion(page, 2, "without internet after opening version 2");
  await expectOpensComplete(offline, "without internet after opening version 2");
  await expectCounts(offline);
});

test("TC-128 — se publica la versión 2, se abre, y se vuelve a publicar la 1: cada apertura con internet muestra la publicada, la copia es solo la de esa versión y sin conexión abre la última abierta (CA-75, C-017)", async ({
  page,
  context,
}) => {
  await openVersionOne(page);
  for (const version of [2, 1] as const) {
    server.publishVersion(version);
    await reload(page);
    await expectWholeVersion(page, version, `with internet, version ${version} published`);
    await waitForOfflineCopy(page);
    await expectCopyOfPublished(page, context, version);
  }

  server.setNetwork("down");
  await loadAsOffline(context);
  const app = await reload(page);

  await expectWholeVersion(page, 1, "without internet after going back to version 1");
  await expectOpensComplete(app, "without internet after going back to version 1");
});

test("TC-128 — después de abrir la versión 2 con internet, con una red que no responde abre la versión 2 completa (CA-74, CA-75, A-003, C-017)", async ({
  page,
}) => {
  await openVersionOne(page);
  server.publishVersion(2);
  await reload(page);
  await expectWholeVersion(page, 2, "the first opening after publishing");
  await waitForOfflineCopy(page);
  server.setNetwork("silent");

  const opened = await timeToScreen(page, () =>
    page.reload({ waitUntil: "commit", timeout: GIVE_UP_MS }),
  );

  await expectWholeVersion(page, 2, "a network that does not answer after opening version 2");
  await expectOpenedAfterWaiting(opened, "version 2 with a network that does not answer");
});
