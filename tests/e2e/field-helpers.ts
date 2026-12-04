import { expect, type BrowserContext, type Locator, type Page } from "@playwright/test";
import {
  countsOf,
  expectModeLooks,
  expectPainted,
  expectSameDocument,
  readPainted,
  recordedChanges,
  type Scheme,
} from "./color-helpers";

// Shared by the E2E specs (plan VS-001 §5.1, plan VS-002 §5.3).
// Counts are written as "vowel/consonant/digit/other".

const GROUP_KEYS = ["vowel", "consonant", "digit", "other"];
const NOTICES =
  '[role="alert"], [role="status"], [role="dialog"], [role="alertdialog"], [aria-live], dialog';
// The notice for the child, letter by letter (plan VS-004 §5.1).
export const NOTICE_TEXT =
  "\u{00A1}Uy! Esa letra es de otro idioma. Escribe tu palabra otra vez \u{1F60A}";

// The text of the only button of the page, letter by letter (plan VS-005 §5.1, F-007 §5.4):
// the one place of the tests that has it (L-042).
export const CLEAR_BUTTON_TEXT = "Borrar";

// The name of the app, letter by letter (plan VS-006 §5.1, F-008 §5.2): title of the tab,
// title of the screen and name under the icon. The one place of the tests that has it (L-042).
export const APP_NAME = "Contapp";

// The visible text of the whole screen in one line (plan VS-005 §5.3): `counts` is
// "vowel/consonant/digit/other" and can be "#/#/#/#"; the notice, if any, goes between the
// label and the cards.
export function screenText(counts: string, notice = ""): string {
  const [vowel, consonant, digit, other] = counts.split("/");
  return (
    `${APP_NAME} ${CLEAR_BUTTON_TEXT} Escribe una palabra o frase` +
    (notice ? ` ${notice}` : "") +
    ` Vocales ${vowel} Consonantes ${consonant} N\u{00FA}meros ${digit} Otros ${other}`
  );
}

export type App = { page: Page; field: Locator; dialogs: string[] };

// One single read, with no retries: §5.1 says the counts are already up to date.
export async function readCounts(page: Page) {
  const values: string[] = [];
  for (const key of GROUP_KEYS) {
    values.push((await page.getByTestId(`count-${key}`).textContent()) ?? "");
  }
  return values.join("/");
}

export async function openApp(page: Page): Promise<App> {
  const dialogs: string[] = [];
  page.on("dialog", (dialog) => {
    dialogs.push(dialog.message());
    void dialog.dismiss();
  });
  await page.goto("/");
  const field = page.getByTestId("text-field");
  await expect(field).toBeVisible();
  await expect.poll(() => readCounts(page)).toBe("0/0/0/0");
  await field.focus();
  return { page, field, dialogs };
}

// The name of every copy of the app starts like this (plan VS-006 §5.2).
const COPY_NAME = /^contapp-/;

type CopyEntry = { cache: string; url: string; body: string };

// Every entry of every cache of the page, with its body in base64: some files of the app are
// not text.
export async function readCopies(page: Page): Promise<{ names: string[]; entries: CopyEntry[] }> {
  return page.evaluate(async () => {
    const names = "caches" in window ? await caches.keys() : [];
    const entries: Array<{ cache: string; url: string; body: string }> = [];
    for (const name of names) {
      const cache = await caches.open(name);
      for (const request of await cache.keys()) {
        const response = await cache.match(request);
        if (!response) continue;
        const bytes = new Uint8Array(await response.arrayBuffer());
        let binary = "";
        for (const byte of bytes) binary += String.fromCharCode(byte);
        entries.push({ cache: name, url: request.url, body: btoa(binary) });
      }
    }
    return { names, entries };
  });
}

// The entries whose body is not, byte by byte, what the address serves for that path today.
// `context.request` does not go through the service worker.
async function notAsServed(context: BrowserContext, entries: CopyEntry[]): Promise<string[]> {
  const different: string[] = [];
  for (const entry of entries) {
    const response = await context.request.get(entry.url);
    const served = (await response.body()).toString("base64");
    if (!response.ok() || served !== entry.body) {
      different.push(`${entry.url} (status ${response.status()})`);
    }
  }
  return different;
}

// The entries that carry any of the typed texts, in the address or in the body, as they are
// or as an address writes them.
function carrying(entries: CopyEntry[], typed: string[]): string[] {
  const forms = typed.flatMap((text) => [text, encodeURIComponent(text)]);
  return entries.flatMap((entry) => {
    const content = `${entry.url}\n${Buffer.from(entry.body, "base64").toString("utf8")}`;
    return forms
      .filter((form) => content.toLowerCase().includes(form.toLowerCase()))
      .map((form) => `${entry.url} has "${form}"`);
  });
}

// Nothing typed is kept in the browser (C-010). The only thing the app keeps is a copy of its
// own files, to open without internet (D-055, plan VS-006 §5.3). With internet each file of
// the copy is compared with what the address serves; `offline` cannot ask for it, so it needs
// the typed texts.
export async function expectNothingStored(
  page: Page,
  context: BrowserContext,
  options: { typed?: string[]; offline?: boolean } = {},
): Promise<void> {
  const { typed = [], offline = false } = options;
  if (offline) expect(typed.length, "typed texts to look for, without internet").toBeGreaterThan(0);
  const stored = await page.evaluate(async () => ({
    local: JSON.stringify({ ...localStorage }),
    session: JSON.stringify({ ...sessionStorage }),
    cookies: document.cookie,
    databases: (await indexedDB.databases()).length,
  }));
  expect(stored, "stored in the page").toEqual({
    local: "{}",
    session: "{}",
    cookies: "",
    databases: 0,
  });
  expect(await context.cookies(), "cookies of the browser").toEqual([]);
  const { names, entries } = await readCopies(page);
  expect(
    names.filter((name) => !COPY_NAME.test(name)),
    "caches that are not a copy of the app",
  ).toEqual([]);
  const origin = new URL(page.url()).origin;
  expect(
    entries.map((entry) => entry.url).filter((url) => new URL(url).origin !== origin),
    "entries of the copy from another site",
  ).toEqual([]);
  if (!offline) {
    expect(
      await notAsServed(context, entries),
      "entries of the copy that are not the file the address serves",
    ).toEqual([]);
  }
  expect(carrying(entries, typed), "entries of the copy with the typed text").toEqual([]);
}

// What is missing for the copy of the version that is open to be complete; "complete" if
// nothing is.
function missingInTheCopy(page: Page) {
  return page.evaluate(async () => {
    if (!("serviceWorker" in navigator)) return "the browser has no service workers here";
    const registration = await navigator.serviceWorker.getRegistration();
    if (!registration?.active) return "no active service worker";
    const names = (await caches.keys()).filter((name) => name.startsWith("contapp-"));
    if (names.length !== 1) return `copies of the app: ${names.length} (${names.join(", ")})`;
    const root = await (await caches.open(names[0])).match("/");
    if (!root) return "the copy has no / yet";
    const script = document.querySelector('script[type="module"]')?.getAttribute("src");
    if (!script) return "the open page has no module script";
    const html = await root.text();
    return html.includes(script) ? "complete" : `the / of the copy does not name ${script}`;
  });
}

// Waits until the copy of the version that is open is complete (plan VS-006 §5.3).
export async function waitForOfflineCopy(page: Page): Promise<void> {
  await expect
    .poll(() => missingInTheCopy(page), {
      message: "the copy of the app to open without internet",
      timeout: 10_000,
    })
    .toBe("complete");
}

// Where the number really sits inside its <dd>. The image is a ::before, with no box of
// its own, so what it takes on screen is read from where the number starts (plan VS-002
// §5.1: the image is on the left of the number, in the same row). A squeezed image would
// keep its computed width, but the number would start earlier.
export async function numberRow(page: Page, key: string) {
  return page.getByTestId(`count-${key}`).evaluate((el) => {
    const text = [...el.childNodes].find((node) => node.nodeType === Node.TEXT_NODE);
    if (!text) throw new Error("the number has no text");
    const range = document.createRange();
    range.selectNodeContents(text);
    const number = range.getBoundingClientRect();
    const box = el.getBoundingClientRect();
    const style = getComputedStyle(el);
    return {
      display: style.display,
      // From the left edge of the content of the <dd> to the number: image + gap.
      beforeNumber: number.left - box.left - parseFloat(style.paddingLeft),
      rowHeight: box.height,
      offCenter: Math.abs(number.top + number.height / 2 - (box.top + box.height / 2)),
      pastRightEdge: number.right - box.right,
      lineHeight: parseFloat(style.lineHeight),
    };
  });
}

// Image of `size` px, then `gap` px, then the number: one single row, nothing cut.
export async function expectImageBesideNumber(page: Page, key: string, size: number, gap: number) {
  const row = await numberRow(page, key);
  expect(row.display, `display of the <dd> of ${key}`).toBe("flex");
  expect(
    Math.abs(row.beforeNumber - (size + gap)),
    `image + gap before the number of ${key}: ${row.beforeNumber}px, expected ${size + gap}px`,
  ).toBeLessThanOrEqual(1);
  // Same row: the <dd> is no taller than the taller of the two.
  expect(row.rowHeight, `height of the row of ${key}`).toBeLessThanOrEqual(
    Math.max(size, row.lineHeight) + 1,
  );
  expect(row.offCenter, `number of ${key} off the middle of the row`).toBeLessThanOrEqual(2);
  expect(row.pastRightEdge, `number of ${key} past the row`).toBeLessThanOrEqual(0.5);
}

// "Paste": the text enters all at once at the cursor (plan VS-001 §3).
export async function paste(app: App, text: string) {
  await app.page.keyboard.insertText(text);
}

// "Type": one key at a time.
export async function type(app: App, text: string) {
  await app.field.pressSequentially(text);
}

export async function select(app: App, start: number, end = start) {
  await app.field.evaluate(
    (el, range) => (el as HTMLTextAreaElement).setSelectionRange(range[0], range[1]),
    [start, end],
  );
}

export async function selectionOf(field: Locator) {
  return field.evaluate((el) => {
    const area = el as HTMLTextAreaElement;
    return [area.selectionStart, area.selectionEnd];
  });
}

// The visible text of the page, in one line, without the layer of colors: that layer
// repeats on purpose what was typed (plan VS-003 §5.1). It is hidden and put back inside
// one evaluation. `visibility`, not `display`, so the scroll of the layer is not lost.
export async function readVisibleText(page: Page) {
  const text = await page.evaluate(() => {
    const layer = document.querySelector<HTMLElement>('[data-testid="colored-text"]');
    const style = layer?.getAttribute("style") ?? null;
    layer?.style.setProperty("visibility", "hidden", "important");
    const visible = document.body.innerText;
    if (style === null) layer?.removeAttribute("style");
    else layer?.setAttribute("style", style);
    return visible;
  });
  return text.replace(/\s+/g, " ").trim();
}

// The text of the notice region as it is now; null when there is no region.
export async function readNotice(page: Page) {
  return page.evaluate(
    () => document.querySelector('[data-testid="notice"]')?.textContent ?? null,
  );
}

// One single live region in the whole page, the notice, with this text; the visible text of
// the screen with it between the label and the cards; two controls, the button and the field,
// in that order, and no dialog. One single read, with no retries (plan VS-004 §5.1, plan
// VS-005 §5.3).
async function expectScreenNotice({ page, dialogs }: App, text: string, what: string) {
  const regions = await page.evaluate(
    (selector) =>
      [...document.querySelectorAll(selector)].map((el) => ({
        testId: el.getAttribute("data-testid"),
        text: el.textContent,
      })),
    NOTICES,
  );
  expect(regions, `live regions of the page: ${what}`).toEqual([{ testId: "notice", text }]);
  const visibleText = await readVisibleText(page);
  expect(visibleText.replace(/\d+/g, "#"), `visible text: ${what}`).toBe(
    screenText("#/#/#/#", text),
  );
  const controls = await page.evaluate(() =>
    [...document.querySelectorAll("input, textarea, select, button")].map((el) =>
      el.getAttribute("data-testid"),
    ),
  );
  expect(controls, `controls of the page: ${what}`).toEqual(["clear-button", "text-field"]);
  expect(dialogs, "browser dialogs").toEqual([]);
}

// The notice region is there and empty, and the only visible text is title, label, names
// and numbers: no notice of any kind.
export async function expectNoNotice(app: App) {
  await expectScreenNotice(app, "", "no notice");
}

// The notice for the child is on screen, once, with its exact text.
export async function expectNoticeShown(app: App, what = "the notice is on screen") {
  await expectScreenNotice(app, NOTICE_TEXT, what);
}

// A page with a clock that only moves when the test says so: `page.clock.runFor(ms)`
// (plan VS-004 §2.3). Installed before `open` loads the page, and paused 1 s after the time
// of the page once it is open, so a slow load never asks to pause in the past. With it
// paused, requestAnimationFrame does not run.
export async function withPausedClock(page: Page, open: () => Promise<App>): Promise<App> {
  await page.clock.install({ time: new Date("2026-01-01T08:00:00") });
  const app = await open();
  await page.clock.pauseAt((await page.evaluate(() => Date.now())) + 1000);
  return app;
}

export async function openAppPaused(page: Page): Promise<App> {
  return withPausedClock(page, () => openApp(page));
}

// What the keyboard leaves in sight on the iPhone of the photo is 427 px (F-003 §5.2); the
// tests keep 10 px for the SF Pro font. It is only an approximation, for a viewport of
// 390 x 427: the iPhone itself is checked by hand (L-010, L-015).
export const KEYBOARD_LIMIT = 417;

// Everything the page asks for, and what each request carries. It is called before the
// address is opened.
export function watchRequests(page: Page, context: BrowserContext) {
  const requests: Array<{ url: string; sent: string }> = [];
  context.on("request", (request) => {
    requests.push({
      url: request.url(),
      sent: `${request.url()} ${request.postData() ?? ""} ${JSON.stringify(request.headers())}`,
    });
  });
  page.on("websocket", (socket) => {
    // A socket to the same address has the same origin as the page.
    const url = socket.url().replace(/^ws/, "http");
    requests.push({ url, sent: url });
    socket.on("framesent", (frame) => requests.push({ url, sent: String(frame.payload) }));
  });
  return requests;
}

// All to the address of the app, and none with any of the typed texts, as they are or as
// an address writes them.
export function expectOnlyTheApp(
  requests: Array<{ url: string; sent: string }>,
  address: string,
  typed: string[],
) {
  const origin = new URL(address).origin;
  // Proves the listener works: loading the page itself was seen.
  expect(requests.map((request) => request.url)).toContain(`${origin}/`);
  // A data: address carries its own content, so it counts as part of the app.
  expect(
    requests
      .map((request) => request.url)
      .filter((url) => !url.startsWith("data:") && new URL(url).origin !== origin),
    "requests to another site",
  ).toEqual([]);
  const forms = typed.flatMap((text) => [text, encodeURIComponent(text)]);
  expect(
    requests.filter((request) =>
      forms.some((form) => request.sent.toLowerCase().includes(form.toLowerCase())),
    ),
    "requests that carry the typed text",
  ).toEqual([]);
}

// Value, counts and no notice after something entered (fully or in part).
export async function expectState(app: App, value: string, counts: string, cursor?: number) {
  expect(await app.field.inputValue(), "field text").toBe(value);
  expect(await readCounts(app.page), "counts").toBe(counts);
  if (cursor !== undefined) {
    expect(await selectionOf(app.field), "cursor").toEqual([cursor, cursor]);
  }
  await expectNoNotice(app);
}

// A letter of another language arrived (F-006 CA-35, CA-36; plan VS-004 §5.3): the whole
// text is gone, nothing is painted, the field is ready to be written again and the notice
// for the child is on screen. One single read of each, with no retries: it all changes in
// the same event (plan §5.1).
export async function expectCleared(app: App, what: string) {
  const left = await app.page.evaluate(() => {
    const field = document.querySelector<HTMLTextAreaElement>('[data-testid="text-field"]')!;
    return {
      value: field.value,
      selection: [field.selectionStart, field.selectionEnd],
      focused: document.activeElement === field,
      layerText: document.querySelector('[data-testid="colored-text"]')?.textContent ?? null,
    };
  });
  expect(
    { ...left, painted: await readPainted(app.page), counts: await readCounts(app.page) },
    `everything cleared after ${what}`,
  ).toEqual({
    value: "",
    selection: [0, 0],
    focused: true,
    layerText: "",
    painted: "",
    counts: "0/0/0/0",
  });
  await expectNoticeShown(app, `the notice after ${what}`);
}

// A real touch (touchstart and touchend) on the button Borrar (plan VS-005 §3 and §5.3).
export async function tapClearButton(app: App): Promise<void> {
  await app.page.getByTestId("clear-button").tap();
}

// Everything emptied by the button Borrar (F-007 CA-50, plan VS-005 §5.3): no text, nothing
// painted, all the counts in 0, and no notice, or the one that was already on screen. One
// single read of each, with no retries: it all changes in the same click (plan §5.1). It
// says nothing about the focus: TC-104, TC-105 and TC-107 check it.
export async function expectEmptied(app: App, what: string, notice: "none" | "shown" = "none") {
  const left = await app.page.evaluate(() => ({
    value: document.querySelector<HTMLTextAreaElement>('[data-testid="text-field"]')!.value,
    layerText: document.querySelector('[data-testid="colored-text"]')?.textContent ?? null,
  }));
  expect(
    { ...left, painted: await readPainted(app.page), counts: await readCounts(app.page) },
    `everything emptied after ${what}`,
  ).toEqual({ value: "", layerText: "", painted: "", counts: "0/0/0/0" });
  if (notice === "shown") await expectNoticeShown(app, `the notice after ${what}`);
  else await expectNoNotice(app);
}

// Text, cursor, counts and colors of what is written, saying nothing about a notice: after
// a clearing, what the child writes next goes in while the notice may still be there.
export async function expectEntered(
  app: App,
  value: string,
  painted: string,
  cursor = value.length,
) {
  expect(await app.field.inputValue(), "field text").toBe(value);
  expect(await selectionOf(app.field), "cursor").toEqual([cursor, cursor]);
  expect(await readCounts(app.page), "counts").toBe(countsOf(painted));
  await expectPainted(app.page, painted);
}

export type History = "undo" | "redo";

// Two ways to ask for undo and redo: the keyboard shortcut and the editing command
// (the second does not depend on the key bindings of the machine).
export const HISTORY_WAYS = [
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

// A text that undo or redo may leave, with its colors and counts.
type Written = { value: string; painted: string; counts: string };
export const written = (value: string, painted: string): Written => ({
  value,
  painted,
  counts: countsOf(painted),
});
export const CASA_WRITTEN = [
  written("", ""),
  written("c", "C"),
  written("ca", "CV"),
  written("cas", "CVC"),
  written("casa", "CVCV"),
];

// After one step of undo or redo: what is on screen now, and what was on screen at the end
// of each change, is a text somebody wrote with its own colors, and the layer repeats the
// text of the field exactly once. Needs recordChanges() before.
export async function expectColorsOfTheText(app: App, allowed: Written[], what: string) {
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

// What a change of mode must leave as it was.
async function whatIsWritten(app: App) {
  return {
    value: await app.field.inputValue(),
    selection: await selectionOf(app.field),
    painted: await readPainted(app.page),
    layerText: await app.page.getByTestId("colored-text").evaluate((el) => el.textContent),
    counts: await readCounts(app.page),
  };
}

// The phone changes its mode with the app open (CA-28, TC-078): the colors change, nothing
// else does, and the page is the same one. Needs markDocument() before. `expectNotice`
// says what must be seen of the notice: none, unless the mode changes with it on screen.
export async function changeMode(
  app: App,
  scheme: Scheme,
  what: string,
  expectNotice: (app: App) => Promise<void> = expectNoNotice,
) {
  const before = await whatIsWritten(app);

  await app.page.emulateMedia({ colorScheme: scheme });

  await expectModeLooks(app.page, before.painted, scheme);
  expect(await whatIsWritten(app), `${what}: text, cursor, colors and counts`).toEqual(before);
  await expectSameDocument(app.page, what);
  await expectNotice(app);
}

// How the field and the cards look, to catch a color or a mark (D-007).
async function looks(page: Page) {
  return page
    .locator('[data-testid="text-field"], [data-testid^="count-"]')
    .evaluateAll((elements) =>
      elements.map((el) => {
        const style = getComputedStyle(el);
        return [
          style.color,
          style.backgroundColor,
          style.borderColor,
          style.borderStyle,
          style.borderWidth,
          style.outlineColor,
          style.outlineStyle,
          style.boxShadow,
          style.opacity,
          style.animationName,
          style.transform,
        ].join("|");
      }),
    );
}

// The painted letters: their group, the text of the layer and the color of each one
// (CA-26, plan VS-003 §5.3).
async function letterColors(page: Page) {
  const painted = await readPainted(page);
  const layer = await page.evaluate(() => {
    const colors = document.querySelector('[data-testid="colored-text"]');
    return {
      text: colors?.textContent ?? null,
      letters: [...(colors?.querySelectorAll("span") ?? [])].map(
        (span) => `${span.textContent}|${getComputedStyle(span).color}`,
      ),
    };
  });
  return { painted, ...layer };
}

// Silent rejection (§5.1): text, cursor, counts, looks and the color of each letter stay
// as before; no notice.
export async function expectRejected(app: App, attempt: () => Promise<void>, what: string) {
  const value = await app.field.inputValue();
  const cursor = await selectionOf(app.field);
  const counts = await readCounts(app.page);
  const looksBefore = await looks(app.page);
  const colorsBefore = await letterColors(app.page);

  await attempt();

  expect(await app.field.inputValue(), `field text after ${what}`).toBe(value);
  expect(await selectionOf(app.field), `cursor after ${what}`).toEqual(cursor);
  expect(await readCounts(app.page), `counts after ${what}`).toBe(counts);
  expect(await looks(app.page), `looks after ${what}`).toEqual(looksBefore);
  expect(await letterColors(app.page), `colors of the letters after ${what}`).toEqual(
    colorsBefore,
  );
  await expectNoNotice(app);
}
