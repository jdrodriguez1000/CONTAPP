import { expect, type Page } from "@playwright/test";
import type { App } from "./field-helpers";
import { COLORS, KEYS } from "./group-helpers";

// The tools to read and measure the layer of colors (plan VS-003 §5.1 and §5.3).
// Painted text is written with one letter for each character of the field (plan §3):
// V vowel, C consonant, N digit, O other in purple, E emoji, _ no color.

type Reading = {
  painted: string;
  // textContent of the layer: it must be exactly the value of the field.
  text: string | null;
  value: string;
  counts: string;
};

type Recorded = { layer: Node | null; value: string; counts: string };
type RecordingWindow = Window & { paintLog?: Recorded[] };

// Runs in the page. `index` null reads the page as it is now; a number reads what was
// recorded at the end of that change.
function readInPage(index: number | null): Reading {
  const now = (): Recorded => ({
    layer: document.querySelector('[data-testid="colored-text"]'),
    value: (document.querySelector('[data-testid="text-field"]') as HTMLTextAreaElement).value,
    counts: ["vowel", "consonant", "digit", "other"]
      .map((key) => document.querySelector(`[data-testid="count-${key}"]`)?.textContent ?? "")
      .join("/"),
  });
  const source = index === null ? now() : (window as RecordingWindow).paintLog![index];
  const { layer, value, counts } = source;
  if (!layer) return { painted: "(no colored-text layer)", text: null, value, counts };

  const letters: Record<string, string> = {
    "char--vowel": "V",
    "char--consonant": "C",
    "char--digit": "N",
    "char--other": "O",
    "char--emoji": "E",
  };
  const segmenter = new Intl.Segmenter("es-CO", { granularity: "grapheme" });
  const size = (text: string) => [...segmenter.segment(text)].length;
  const nodes = [...layer.childNodes];

  const spanLetter = (span: Element) => {
    // The whole `class` attribute: exactly one of the five classes.
    const letter = letters[span.getAttribute("class") ?? ""];
    const oneCharacter = span.children.length === 0 && size(span.textContent ?? "") === 1;
    return letter && oneCharacter ? letter : "?";
  };

  // "?" marks a child that the contract does not allow (plan §5.1, "Hijos de la capa").
  const painted = nodes
    .map((node, position) => {
      if (node.nodeType === Node.TEXT_NODE) return "_".repeat(size(node.textContent ?? ""));
      if (node.nodeName === "SPAN") return spanLetter(node as Element);
      const lastLineBreak =
        node.nodeName === "BR" && position === nodes.length - 1 && value.endsWith("\n");
      return lastLineBreak ? "" : "?";
    })
    .join("");

  return { painted, text: layer.textContent, value, counts };
}

// One single read, with no retries: §5.1 says the colors are already up to date.
export async function readPainted(page: Page) {
  return (await page.evaluate(readInPage, null)).painted;
}

// The colors and the text of the layer, read together.
export async function expectPainted(page: Page, painted: string, what = "painted letters") {
  const reading = await page.evaluate(readInPage, null);
  expect({ painted: reading.painted, text: reading.text }, what).toEqual({
    painted,
    text: reading.value,
  });
}

export type Scheme = "light" | "dark";

// WCAG 2.x contrast of two opaque "rgb(r, g, b)" colors.
function luminance(color: string) {
  const match = /^rgb\((\d+), (\d+), (\d+)\)$/.exec(color);
  if (!match) throw new Error(`not an opaque rgb color: ${color}`);
  const [r, g, b] = match.slice(1).map((channel) => {
    const value = Number(channel) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(first: string, second: string) {
  const [light, dark] = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (light + 0.05) / (dark + 0.05);
}

// --color-text, --color-input-bg and transparent, as the browser returns them (plan §5.1).
export const TEXT_COLOR: Record<Scheme, string> = {
  light: "rgb(17, 34, 17)",
  dark: "rgb(245, 245, 238)",
};
export const FIELD_BACKGROUND: Record<Scheme, string> = {
  light: "rgb(255, 255, 255)",
  dark: "rgb(28, 46, 32)",
};
export const TRANSPARENT = "rgba(0, 0, 0, 0)";

// What each letter of the notation must look like (plan §5.1, table of colors). An emoji
// takes the color of the text, never the one of Others: it keeps its own colors.
export function expectedLooks(painted: string, scheme: Scheme) {
  const looks: Record<string, { paint: string; color: string }> = {
    V: { paint: "char--vowel", color: COLORS[scheme].vowel },
    C: { paint: "char--consonant", color: COLORS[scheme].consonant },
    N: { paint: "char--digit", color: COLORS[scheme].digit },
    O: { paint: "char--other", color: COLORS[scheme].other },
    E: { paint: "char--emoji", color: TEXT_COLOR[scheme] },
  };
  return [...painted]
    .filter((letter) => letter !== "_")
    .map((letter) => ({ ...looks[letter], fill: looks[letter].color }));
}

// `fill` is the color the letter is really drawn with.
export async function spanLooks(page: Page) {
  return page.getByTestId("colored-text").evaluateAll((layers) =>
    layers.flatMap((layer) =>
      [...layer.querySelectorAll("span")].map((span) => {
        const style = getComputedStyle(span);
        return {
          paint: span.className,
          color: style.color,
          fill: style.getPropertyValue("-webkit-text-fill-color"),
        };
      }),
    ),
  );
}

export async function expectColoredLetters(page: Page, painted: string, scheme: Scheme) {
  await expectPainted(page, painted);
  expect(await spanLooks(page), "class and color of each painted letter").toEqual(
    expectedLooks(painted, scheme),
  );
}

// What a screen reader gets: the text once, in the field, with no names of colors (CA-29).
export async function expectReadOnce(page: Page, text: string) {
  await expect(page.locator("body")).toMatchAriaSnapshot(`
    - textbox "Escribe una palabra o frase": ${text}
  `);
  const snapshot = await page.locator("body").ariaSnapshot();
  expect(snapshot.split(text).length - 1, `times the text is read:\n${snapshot}`).toBe(1);
  expect(snapshot).not.toMatch(/rojo|azul|naranja|morado|color|red|blue|orange|purple/i);
}

// Everything on screen that changes with the mode of the phone, read together (L-051):
// letters, cursor, field, numbers, borders and images (CA-28, TC-078).
async function readModeLooks(page: Page) {
  const letters = await spanLooks(page);
  const rest = await page.evaluate((keys) => {
    const find = (testId: string) => document.querySelector(`[data-testid="${testId}"]`);
    const style = (testId: string, pseudo?: string) => {
      const element = find(testId);
      return element ? getComputedStyle(element, pseudo) : null;
    };
    const field = style("text-field");
    return {
      field: {
        caret: field?.caretColor,
        text: field?.color,
        fill: field?.getPropertyValue("-webkit-text-fill-color"),
        background: field?.backgroundColor,
      },
      // The spaces and the emojis take the color of the layer.
      layer: style("colored-text")?.color,
      cards: Object.fromEntries(
        keys.map((key) => {
          const card = style(`count-card-${key}`);
          const image = style(`count-${key}`, "::before");
          return [
            key,
            {
              number: style(`count-${key}`)?.color,
              borders: ["top", "right", "bottom", "left"].map((side) =>
                card?.getPropertyValue(`border-${side}-color`),
              ),
              image: image?.backgroundColor,
              // Without these two, the color of an image that is not there would count.
              imageContent: image?.content,
              hasMask: ["mask-image", "-webkit-mask-image"].some((name) =>
                image?.getPropertyValue(name).includes("data:image/svg+xml"),
              ),
            },
          ];
        }),
      ),
    };
  }, KEYS);
  return { letters, ...rest };
}

function expectedModeLooks(painted: string, scheme: Scheme) {
  return {
    letters: expectedLooks(painted, scheme),
    field: {
      caret: TEXT_COLOR[scheme],
      text: TEXT_COLOR[scheme],
      fill: TRANSPARENT,
      background: FIELD_BACKGROUND[scheme],
    },
    layer: TEXT_COLOR[scheme],
    cards: Object.fromEntries(
      KEYS.map((key) => {
        const color = COLORS[scheme][key];
        return [
          key,
          {
            number: color,
            borders: [color, color, color, color],
            image: color,
            imageContent: '""',
            hasMask: true,
          },
        ];
      }),
    ),
  };
}

// The plan gives no time for a change of mode, so one single comparison is retried for a
// short while.
export async function expectModeLooks(page: Page, painted: string, scheme: Scheme) {
  await expect
    .poll(() => readModeLooks(page), {
      message: `the colors of the screen are the ones of ${scheme} mode`,
      timeout: 1000,
    })
    .toEqual(expectedModeLooks(painted, scheme));
}

// A mark that only lives while the page is not loaded again.
type MarkedWindow = Window & { sameDocument?: boolean };

export async function markDocument(page: Page) {
  await page.evaluate(() => {
    (window as MarkedWindow).sameDocument = true;
  });
}

export async function expectSameDocument(page: Page, what: string) {
  expect(
    await page.evaluate(() => (window as MarkedWindow).sameDocument === true),
    `${what}: the page was not loaded again`,
  ).toBe(true);
}

// "vowel/consonant/digit/other" that goes with a painted text: emojis count in Others.
export function countsOf(painted: string) {
  const letters = [...painted];
  return ["V", "C", "N", "OE"]
    .map((group) => letters.filter((letter) => group.includes(letter)).length)
    .join("/");
}

// Records colors and counts as they are when each change of the field ends. A listener on
// window runs after the ones on the field, so a late paint is recorded as stale.
export async function recordChanges(page: Page, events = ["input"]) {
  await page.evaluate((names) => {
    const log: Recorded[] = [];
    (window as RecordingWindow).paintLog = log;
    for (const name of names) {
      window.addEventListener(name, () => {
        log.push({
          layer: document.querySelector('[data-testid="colored-text"]')?.cloneNode(true) ?? null,
          value: (document.querySelector('[data-testid="text-field"]') as HTMLTextAreaElement)
            .value,
          counts: ["vowel", "consonant", "digit", "other"]
            .map((key) => document.querySelector(`[data-testid="count-${key}"]`)?.textContent ?? "")
            .join("/"),
        });
      });
    }
  }, events);
}

// A keyboard that composes, simulated with the events Safari sends (plan VS-003 P-4 and
// §5.3). Playwright cannot drive a real one; that one is checked on the iPhone (TC-082).
// "composing": the keyboard puts `value` in the field and says it is still composing.
// "end": `compositionend`. "plain input": an `input` that no longer says it is composing.
export type CompositionStep = {
  kind: "start" | "composing" | "end" | "plain input";
  // Left out: the field keeps its value.
  value?: string;
  // Left out with a value: the cursor goes to the end.
  cursor?: number;
  data?: string;
};

export async function compose({ field }: App, step: CompositionStep) {
  await field.evaluate((el, { kind, value, cursor, data = "" }) => {
    const area = el as HTMLTextAreaElement;
    if (value !== undefined) {
      area.value = value;
      area.setSelectionRange(cursor ?? value.length, cursor ?? value.length);
    }
    const event =
      kind === "start" || kind === "end"
        ? new CompositionEvent(`composition${kind}`, { bubbles: true, data })
        : new InputEvent("input", {
            bubbles: true,
            isComposing: kind === "composing",
            inputType: kind === "composing" ? "insertCompositionText" : "insertReplacementText",
            data,
          });
    area.dispatchEvent(event);
  }, step);
}

// The layer is moved as far as the field. The copy goes in the `scroll` event, which comes
// after the scroll, so it is read with retries (plan §5.1).
export async function expectSameScroll({ page, field }: App, what = "scroll of the layer") {
  await expect
    .poll(
      async () => {
        const [ofField, ofLayer] = await Promise.all([
          field.evaluate((el) => el.scrollTop),
          page.getByTestId("colored-text").evaluate((el) => el.scrollTop),
        ]);
        return ofLayer - ofField;
      },
      { message: `${what}: layer minus field, in px`, timeout: 2000 },
    )
    .toBe(0);
}

// Moves the field by hand to a part of what it can scroll: 0 top, 1 bottom. It waits two
// frames, so the `scroll` event has been sent.
export async function scrollField({ field }: App, part: number) {
  return field.evaluate(async (el, where) => {
    el.scrollTop = Math.round((el.scrollHeight - el.clientHeight) * where);
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
    return { scrollTop: el.scrollTop, hidden: el.scrollHeight - el.clientHeight };
  }, part);
}

// With the cursor at the end, the line being written is in sight. The browser scrolls the
// field by itself, only as far as the cursor needs, and how tall the cursor is depends on
// the font of each machine (L-044). So what may stay below comes from the styles of the
// field: the bottom padding, the empty space a line has under its letters (half of line
// height minus font size) and 1 px of rounding. It is always less than one line.
export async function expectLastLineInSight({ field }: App, what = "last line") {
  const { below, allowed } = await field.evaluate((el) => {
    const style = getComputedStyle(el);
    const underTheLetters = (parseFloat(style.lineHeight) - parseFloat(style.fontSize)) / 2;
    return {
      below: el.scrollHeight - el.clientHeight - el.scrollTop,
      allowed: parseFloat(style.paddingBottom) + underTheLetters + 1,
    };
  });
  expect(below, `${what}: pixels below what is seen`).toBeLessThanOrEqual(allowed);
}

export async function recordedChanges(page: Page) {
  const length = await page.evaluate(() => (window as RecordingWindow).paintLog!.length);
  const changes: Reading[] = [];
  for (let index = 0; index < length; index++) {
    changes.push(await page.evaluate(readInPage, index));
  }
  return changes;
}

// What is changed for one screenshot of the box of the field. The styles are set from the
// script (not with a <style> tag), so they also work under the headers of the published app.
type Shot = "only the field" | "only the layer" | "without the layer";

async function shootField({ page, field }: App, shot: Shot) {
  const before = await page.evaluate((what) => {
    const area = document.querySelector<HTMLElement>('[data-testid="text-field"]')!;
    const layer = document.querySelector<HTMLElement>('[data-testid="colored-text"]');
    const targets = [area, ...(layer ? [layer, ...layer.querySelectorAll("span")] : [])];
    const styles = targets.map((el) => el.getAttribute("style"));
    const set = (el: HTMLElement, name: string, value: string) =>
      el.style.setProperty(name, value, "important");

    set(area, "caret-color", "transparent");
    if (what === "only the field") set(area, "-webkit-text-fill-color", "rgb(0, 0, 0)");
    if (what !== "only the layer" && layer) set(layer, "visibility", "hidden");
    if (what === "only the layer") {
      for (const el of targets.slice(1)) set(el, "color", "rgb(0, 0, 0)");
    }
    return styles;
  }, shot);

  const image = await field.screenshot({ scale: "css" });

  await page.evaluate((styles) => {
    const area = document.querySelector<HTMLElement>('[data-testid="text-field"]')!;
    const layer = document.querySelector<HTMLElement>('[data-testid="colored-text"]');
    const targets = [area, ...(layer ? [layer, ...layer.querySelectorAll("span")] : [])];
    targets.forEach((el, index) => {
      const style = styles[index];
      if (style === null) el.removeAttribute("style");
      else el.setAttribute("style", style);
    });
  }, before);

  return image.toString("base64");
}

// The field without focus while it is measured, so there is no cursor; the focus and the
// selection come back at the end.
async function withoutFocus<T>({ field }: App, measure: () => Promise<T>) {
  const hadFocus = await field.evaluate((el) => {
    const focused = document.activeElement === el;
    (el as HTMLElement).blur();
    return focused;
  });
  const result = await measure();
  if (hadFocus) await field.focus();
  return result;
}

// The ink of each screenshot: the pixels inside the box that are not its background.
// The border and the round corners are left out. `threshold` is the smallest difference
// of one color channel with the background that counts as ink.
async function compareInk(page: Page, first: string, second: string, threshold: number) {
  return page.evaluate(
    async ({ images, minimum }) => {
      const pixels = await Promise.all(
        images.map(async (base64) => {
          const bytes = Uint8Array.from(atob(base64), (char) => char.charCodeAt(0));
          const bitmap = await createImageBitmap(new Blob([bytes], { type: "image/png" }));
          const canvas = document.createElement("canvas");
          canvas.width = bitmap.width;
          canvas.height = bitmap.height;
          const context = canvas.getContext("2d")!;
          context.drawImage(bitmap, 0, 0);
          return context.getImageData(0, 0, bitmap.width, bitmap.height);
        }),
      );
      const { width, height } = pixels[0];
      // Border of 2 px (and 1 px more for its soft edge) and corners of 14 px: the text
      // starts 14 px from the left, so no letter is inside a corner.
      const edge = 3;
      const corner = 14;
      const inside = (x: number, y: number) =>
        x >= edge &&
        x < width - edge &&
        y >= edge &&
        y < height - edge &&
        !((x < corner || x >= width - corner) && (y < corner || y >= height - corner));
      // The background is read in the left padding, half way down: letters never get
      // there, not even when the field is scrolled and a cut line shows in the top padding.
      const background = (Math.floor(height / 2) * width + 6) * 4;
      const isInk = (data: Uint8ClampedArray, at: number) =>
        [0, 1, 2].some(
          (channel) => Math.abs(data[at + channel] - data[background + channel]) >= minimum,
        );

      const ink = [0, 0];
      const boxes = [0, 1].map(() => ({ left: width, top: height, right: -1, bottom: -1 }));
      let either = 0;
      let different = 0;
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          if (!inside(x, y)) continue;
          const at = (y * width + x) * 4;
          const marks = pixels.map((image) => isInk(image.data, at));
          marks.forEach((mark, index) => {
            if (!mark) return;
            ink[index]++;
            const box = boxes[index];
            box.left = Math.min(box.left, x);
            box.top = Math.min(box.top, y);
            box.right = Math.max(box.right, x);
            box.bottom = Math.max(box.bottom, y);
          });
          if (marks[0] || marks[1]) either++;
          if (marks[0] !== marks[1]) different++;
        }
      }
      return {
        sameSize: pixels[1].width === width && pixels[1].height === height,
        ink,
        boxes,
        differentShare: either === 0 ? 0 : different / either,
      };
    },
    { images: [first, second], minimum: threshold },
  );
}

// Half of the way between black and the white of the field: the soft edges of a letter do
// not decide anything.
const LETTER_INK = 100;
const BOX_TOLERANCE = 1;
const DIFFERENT_TOLERANCE = 0.03;

// Each color falls on its letter: the letters of the field alone and the letters of the
// layer alone, both in black, are in the same pixels. Light mode only (black letters).
export async function expectColorsAligned(app: App, what = "colors on their letters") {
  const { page, field } = app;
  // Without these two, "only the layer" would show the letters of the field itself and
  // the comparison would pass with no colors at all.
  await expect(page.getByTestId("colored-text"), `${what}: the layer of colors`).toHaveCount(1, {
    timeout: 1000,
  });
  expect(
    await field.evaluate((el) => getComputedStyle(el).getPropertyValue("-webkit-text-fill-color")),
    `${what}: the letters of the field are transparent`,
  ).toBe("rgba(0, 0, 0, 0)");

  const result = await withoutFocus(app, async () => {
    const ofField = await shootField(app, "only the field");
    const ofLayer = await shootField(app, "only the layer");
    return compareInk(page, ofField, ofLayer, LETTER_INK);
  });

  const [fieldInk, layerInk] = result.ink;
  expect(result.sameSize, `${what}: both screenshots have the same size`).toBe(true);
  expect(fieldInk, `${what}: pixels of the letters of the field`).toBeGreaterThan(0);
  expect(layerInk, `${what}: pixels of the letters of the layer`).toBeGreaterThan(0);
  const [fieldBox, layerBox] = result.boxes;
  for (const side of ["left", "top", "right", "bottom"] as const) {
    expect(
      Math.abs(fieldBox[side] - layerBox[side]),
      `${what}: the colors are off their letters; ${side} of the ink: field ${fieldBox[side]}, layer ${layerBox[side]}`,
    ).toBeLessThanOrEqual(BOX_TOLERANCE);
  }
  expect(
    result.differentShare,
    `${what}: the colors are off their letters; share of ink pixels that differ`,
  ).toBeLessThanOrEqual(DIFFERENT_TOLERANCE);
}

// Where each visual line of the field starts. The text of a <textarea> cannot be measured
// from the page, so it is asked to the field itself, as a keyboard does: from the top,
// "Home" gives the start of the line and "ArrowDown" goes to the next one. Windows and
// Linux only (on macOS "Home" does something else).
async function fieldLineStarts({ field }: App) {
  const length = (await field.inputValue()).length;
  await field.focus();
  await field.evaluate((el) => (el as HTMLTextAreaElement).setSelectionRange(0, 0));
  const starts: number[] = [];
  for (let line = 0; line <= length + 1; line++) {
    await field.press("Home");
    const start = await field.evaluate((el) => (el as HTMLTextAreaElement).selectionStart);
    if (starts.length > 0 && start <= starts[starts.length - 1]) break;
    starts.push(start);
    await field.press("ArrowDown");
  }
  return starts;
}

// The visual lines of the text in the field and in the layer: for each line that has
// something to see, its text. Spaces do not decide where a line starts, because the ones
// at the end of a line hang outside it. Two characters are on different lines when their
// middles are more than half a line height (read from the styles) apart.
export async function readLines(app: App) {
  const value = await app.field.inputValue();
  const starts = await fieldLineStarts(app);
  return app.page.evaluate(
    ({ text, lineStarts }) => {
      const layer = document.querySelector<HTMLElement>('[data-testid="colored-text"]')!;
      const half = parseFloat(getComputedStyle(layer).lineHeight) / 2;
      const segmenter = new Intl.Segmenter("es-CO", { granularity: "grapheme" });
      const seen = (character: string) => !/^\p{White_Space}+$/u.test(character);
      // Offset (as selectionStart counts) of the first visible character of each line.
      const ofField = lineStarts.flatMap((start, line) => {
        const part = text.slice(start, lineStarts[line + 1] ?? text.length);
        const first = [...segmenter.segment(part)].find(({ segment }) => seen(segment));
        return first ? [start + first.index] : [];
      });

      const ofLayer: number[] = [];
      let offset = 0;
      let middle = -Infinity;
      const walker = document.createTreeWalker(layer, NodeFilter.SHOW_TEXT);
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const content = node.textContent ?? "";
        for (const { segment, index } of segmenter.segment(content)) {
          if (!seen(segment)) continue;
          const range = document.createRange();
          range.setStart(node, index);
          range.setEnd(node, index + segment.length);
          // At a line break WebKit may also give an empty box on the line before.
          const [box] = [...range.getClientRects()].sort((a, b) => b.width - a.width);
          if (!box) continue;
          const here = box.top + box.height / 2;
          if (here - middle > half) {
            ofLayer.push(offset + index);
            middle = here;
          }
        }
        offset += content.length;
      }

      const lines = (firsts: number[]) =>
        firsts.map((first, line) => text.slice(first, firsts[line + 1] ?? text.length).trimEnd());
      return { field: lines(ofField), layer: lines(ofLayer) };
    },
    { text: value, lineStarts: starts },
  );
}

// Any faint trace of a letter counts here.
const ANY_INK = 16;

// The field draws no letters of its own: with the layer and the cursor out of sight, its
// box has nothing but background, as the empty field does.
export async function expectFieldTextHidden(app: App, what = "letters of the field") {
  expect(await app.field.inputValue(), `${what}: there is text to hide`).not.toBe("");

  const result = await withoutFocus(app, async () => {
    const shot = await shootField(app, "without the layer");
    return compareInk(app.page, shot, shot, ANY_INK);
  });

  expect(result.ink[0], `${what}: pixels drawn by the field itself`).toBe(0);
}
