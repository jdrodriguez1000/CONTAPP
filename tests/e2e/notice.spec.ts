import { test, expect, type Page } from "@playwright/test";
import {
  compose,
  contrast,
  expectColoredLetters,
  expectPainted,
  markDocument,
  readPainted,
  recordChanges,
  recordedChanges,
  type Scheme,
} from "./color-helpers";
import {
  CASA_WRITTEN,
  changeMode,
  expectCleared,
  expectColorsOfTheText,
  expectEntered,
  expectNoNotice,
  expectNoticeShown,
  expectNothingStored,
  expectOnlyTheApp,
  expectRejected,
  expectState,
  HISTORY_WAYS,
  KEYBOARD_LIMIT,
  NOTICE_TEXT,
  openApp,
  openAppPaused,
  paste,
  readCounts,
  readNotice,
  select,
  selectionOf,
  type,
  watchRequests,
  written,
  type App,
  type History,
} from "./field-helpers";
import {
  CARD_MIN_HEIGHTS,
  expectAnnouncedOnce,
  expectedNoticeLooks,
  readMinHeights,
  readNoticeLooks,
} from "./notice-helpers";

// F-006: a letter of another language clears everything (plan VS-004 P-2 and P-3, lot 1),
// the notice for the child shows up and goes away by itself (P-4 and P-5, lot 2), and it
// has its size and place and does not come back (P-6 and P-7, lot 3).
// Counts are written as "vowel/consonant/digit/other"; painted text, as in
// color-helpers.ts. Special characters are written with their codes (L-009, L-018).
// The tests that measure time use the clock of Playwright: none waits for real (L-076).

const C_CEDILLA = "\u{00E7}";
const GRAVE = "\u{0300}";
const ACUTE = "\u{0301}";
const TILDE = "\u{0303}";
const CEDILLA_MARK = "\u{0327}";
const FACADE = `fa${C_CEDILLA}ade`;
const FAMILY = "\u{1F468}\u{200D}\u{1F469}\u{200D}\u{1F467}";

const a = (times: number) => "a".repeat(times);

// "casa" in the field, painted and counted, and the cursor where it is asked.
async function writeCasa(app: App, cursor = 4) {
  await type(app, "casa");
  await expectEntered(app, "casa", "CVCV");
  await select(app, cursor);
}

async function openWithCasa(page: Page) {
  const app = await openApp(page);
  await writeCasa(app);
  return app;
}

async function openFull(page: Page, times: number) {
  const app = await openApp(page);
  await paste(app, a(times));
  await expectEntered(app, a(times), "V".repeat(times));
  return app;
}

// ---------------------------------------------------------------------------
// P-2: typing (TC-086 without the message, TC-087)
// ---------------------------------------------------------------------------

test('TC-086 — con "casa" pintada, escribir "ç" borra todo: campo y capa vacíos, 0/0/0/0, cursor en 0 y foco en el campo (C-011, C-012, C-017)', async ({
  page,
}) => {
  const app = await openWithCasa(page);
  await expectColoredLetters(page, "CVCV", "light");

  await type(app, C_CEDILLA);
  await expectCleared(app, "typing c with cedilla");

  // Without touching anything else: typed on the page, wherever the focus is.
  await page.keyboard.type("sol");
  await expectEntered(app, "sol", "CVC");
  await expectColoredLetters(page, "CVC", "light");
});

// à â ö ß α ж, their capitals (ß has no capital of one piece), full width A and long s.
const FOREIGN = [
  "\u{00E0}",
  "\u{00E2}",
  "\u{00F6}",
  "\u{00DF}",
  "\u{03B1}",
  "\u{0436}",
  "\u{00C0}",
  "\u{00C2}",
  "\u{00D6}",
  "\u{0391}",
  "\u{0416}",
  "\u{FF21}",
  "\u{017F}",
];

for (const { where, cursor } of [
  { where: "al final", cursor: 4 },
  { where: "en medio (posición 2)", cursor: 2 },
  { where: "al principio", cursor: 0 },
]) {
  test(`TC-087 — con "casa", escribir ${where}, de a una, cada letra de otro idioma borra todo (C-011, C-012)`, async ({
    page,
  }) => {
    const app = await openApp(page);

    for (const letter of FOREIGN) {
      const name = `U+${letter.codePointAt(0)!.toString(16)} at ${cursor}`;
      await writeCasa(app, cursor);
      await type(app, letter);
      await expectCleared(app, `typing ${name}`);
    }
  });
}

test('TC-087 — control: en el campo vacío, escribir "ç" lo deja vacío (C-011, C-012)', async ({
  page,
}) => {
  const app = await openApp(page);

  await type(app, C_CEDILLA);

  await expectCleared(app, "typing c with cedilla in the empty field");
});

// ---------------------------------------------------------------------------
// P-3: pasting (TC-088)
// ---------------------------------------------------------------------------

test('TC-088 — pegar "façade" en el campo vacío no deja entrar nada: ni "faade" (C-011, C-017)', async ({
  page,
}) => {
  const app = await openApp(page);

  await paste(app, FACADE);

  await expectCleared(app, "pasting facade in the empty field");
});

for (const { what, from, to, clip } of [
  { what: 'pegar "façade" en medio de "casa"', from: 2, to: 2, clip: FACADE },
  { what: 'seleccionar "as" en "casa" y pegar "aç"', from: 1, to: 3, clip: `a${C_CEDILLA}` },
  { what: 'seleccionar TODO "casa" y pegar "façade"', from: 0, to: 4, clip: FACADE },
  { what: 'seleccionar TODO "casa" y pegar solo "ç"', from: 0, to: 4, clip: C_CEDILLA },
]) {
  test(`TC-088 — ${what} borra todo, también lo que no estaba seleccionado (C-011)`, async ({
    page,
  }) => {
    const app = await openWithCasa(page);
    await select(app, from, to);
    expect(await selectionOf(app.field), "selection before pasting").toEqual([from, to]);

    await paste(app, clip);

    await expectCleared(app, what);
  });
}

test('TC-088 — seleccionar TODO "casa" y escribir "ç" encima borra todo (C-011)', async ({
  page,
}) => {
  const app = await openWithCasa(page);
  await select(app, 0, 4);

  await type(app, C_CEDILLA);

  await expectCleared(app, "typing c with cedilla over everything selected");
});

for (const where of ["en el campo vacío", 'tras "casa"']) {
  test(`TC-088 — pegar ${where} un texto mezclado con signos, dígitos, emoji, salto, tabulación y letras ajenas no deja entrar nada (C-011)`, async ({
    page,
  }) => {
    const app = await openApp(page);
    if (where !== "en el campo vacío") await writeCasa(app);

    await paste(
      app,
      `\u{00A1}Ho\u{00E0}la, 2026! ${C_CEDILLA}${FAMILY}\n\tni\u{00F1}o\u{00DF}`,
    );

    await expectCleared(app, "pasting the mixed text");
  });
}

// What the app itself writes in the field must be exactly "": never the rest of what was
// there or of what was pasted, not even for a moment.
test('TC-088 — al pegar "façade" en medio de "casa", la app solo escribe "" en el campo (C-011)', async ({
  page,
}) => {
  await page.addInitScript(() => {
    const own = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")!;
    const log: string[] = [];
    (window as unknown as { appWrites: string[] }).appWrites = log;
    Object.defineProperty(HTMLTextAreaElement.prototype, "value", {
      configurable: true,
      get() {
        return own.get!.call(this) as string;
      },
      set(next: string) {
        log.push(next);
        own.set!.call(this, next);
      },
    });
  });
  const app = await openWithCasa(page);
  await select(app, 2);
  await page.evaluate(() => {
    (window as unknown as { appWrites: string[] }).appWrites.length = 0;
  });

  await paste(app, FACADE);

  const writes = await page.evaluate(
    () => (window as unknown as { appWrites: string[] }).appWrites,
  );
  // The plan fixes what is written, not how many times.
  expect([...new Set(writes)], "texts the app wrote in the field").toEqual([""]);
});

// ---------------------------------------------------------------------------
// P-3: what stays silent (TC-089). Controls: they protect what already happens.
// ---------------------------------------------------------------------------

test('TC-089 — control: con "a1", pegar "٣" no cambia nada, sin aviso (C-015)', async ({ page }) => {
  const app = await openApp(page);
  await paste(app, "a1");

  await expectRejected(app, () => paste(app, "\u{0663}"), "pasting an arabic-indic three");
  await expectState(app, "a1", "1/0/1/0", 2);
});

for (const code of [0x200b, 0x200d, 0x2060, 0xfeff, 0x00ad, 0xfe0f]) {
  const name = `U+${code.toString(16).toUpperCase().padStart(4, "0")}`;

  test(`TC-089 — control: con "a1", pegar el invisible suelto ${name} no cambia nada, sin aviso (C-015)`, async ({
    page,
  }) => {
    const app = await openApp(page);
    await paste(app, "a1");

    await expectRejected(app, () => paste(app, String.fromCharCode(code)), `pasting ${name}`);
    await expectState(app, "a1", "1/0/1/0", 2);
  });
}

for (const { what, base, mark, counts } of [
  { what: 'con "casa", pegar una tilde combinable sola', base: "casa", mark: ACUTE, counts: "2/2/0/0" },
  { what: 'con "e", pegar una tilde grave suelta (no forma "è")', base: "e", mark: GRAVE, counts: "1/0/0/0" },
]) {
  test(`TC-089 — control: ${what} no cambia nada, sin aviso (C-015)`, async ({ page }) => {
    const app = await openApp(page);
    await paste(app, base);

    await expectRejected(app, () => paste(app, mark), what);
    await expectState(app, base, counts, base.length);
  });
}

test('TC-089 — control: con "casa", pegar espacio + tilde deja "casa " sin aviso (D-018)', async ({
  page,
}) => {
  const app = await openApp(page);
  await paste(app, "casa");

  await paste(app, ` ${ACUTE}`);

  await expectState(app, "casa ", "2/2/0/0", 5);
});

test('TC-089 — control: con 100 "a", escribir "b" no entra, sin aviso (A-001, D-007)', async ({
  page,
}) => {
  const app = await openFull(page, 100);

  await expectRejected(app, () => type(app, "b"), "typing character 101");
  await expectState(app, a(100), "100/0/0/0", 100);
});

for (const { how, enter } of [
  { how: "pegar \"٣\"", enter: (app: App) => paste(app, "\u{0663}") },
  { how: "pegar un invisible (U+200B)", enter: (app: App) => paste(app, "\u{200B}") },
]) {
  test(`TC-089 — control: seleccionar TODO "casa" y ${how} deja "casa", sin aviso (C-015)`, async ({
    page,
  }) => {
    const app = await openApp(page);
    await paste(app, "casa");
    await select(app, 0, 4);

    await enter(app);

    // The selection after this is not defined by the plan: it is not checked.
    await expectState(app, "casa", "2/2/0/0");
  });
}

test("TC-089 — control: escribir las tildes de teclado ´ ¨ ` ^ entran como 4 otros, sin aviso (C-015)", async ({
  page,
}) => {
  const app = await openApp(page);
  const accents = "\u{00B4}\u{00A8}`^";

  await type(app, accents);

  await expectState(app, accents, "0/0/0/4", 4);
});

// ---------------------------------------------------------------------------
// P-3: two pieces (TC-090)
// ---------------------------------------------------------------------------

for (const { what, written: base, clip } of [
  { what: 'con "casa", pegar "è" en dos piezas', written: "casa", clip: `e${GRAVE}` },
  { what: 'en el campo vacío, pegar "càsa" con la "à" en dos piezas', written: "", clip: `ca${GRAVE}sa` },
  { what: 'con "casa", pegar "ç" en dos piezas', written: "casa", clip: `c${CEDILLA_MARK}` },
]) {
  test(`TC-090 — ${what} borra todo (C-011, C-014)`, async ({ page }) => {
    const app = await openApp(page);
    if (base) await writeCasa(app);

    await paste(app, clip);

    await expectCleared(app, what);
  });
}

for (const { name, clip, value, painted, counts } of [
  { name: "á", clip: `a${ACUTE}`, value: "\u{00E1}", painted: "V", counts: "1/0/0/0" },
  { name: "ñ", clip: `n${TILDE}`, value: "\u{00F1}", painted: "C", counts: "0/1/0/0" },
]) {
  test(`TC-090 — control: "${name}" en dos piezas entra como una sola letra, sin aviso (C-014)`, async ({
    page,
  }) => {
    const app = await openApp(page);

    await paste(app, clip);

    await expectState(app, value, counts, 1);
    await expectPainted(page, painted);
  });
}

// ---------------------------------------------------------------------------
// P-3: simulated composition (TC-096), as TC-083 of VS-003
// ---------------------------------------------------------------------------

test('TC-096 — componer "ç" tras "casa": mientras se compone, nada se borra ni se cuenta; al terminar se borra todo (C-011, C-014)', async ({
  page,
}) => {
  const app = await openWithCasa(page);
  const composing = `casa${C_CEDILLA}`;
  await recordChanges(page, ["input", "compositionend"]);

  await compose(app, { kind: "start" });
  await compose(app, { kind: "composing", value: composing, data: C_CEDILLA });
  expect(await selectionOf(app.field), "cursor while composing").toEqual([5, 5]);
  await expect(app.field).toHaveValue(composing);
  await expectNoNotice(app);
  await compose(app, { kind: "end", data: C_CEDILLA });
  await expectCleared(app, "the end of the composition");
  // The input that Safari sends after compositionend: it changes nothing.
  await compose(app, { kind: "plain input" });
  await expectCleared(app, "the input after the composition");

  // Each reading is taken at the end of its own event, with no waits.
  expect(await recordedChanges(page), "composing, end and the input after it").toEqual([
    { value: composing, text: composing, painted: "CVCV_", counts: "2/2/0/0" },
    { value: "", text: "", painted: "", counts: "0/0/0/0" },
    { value: "", text: "", painted: "", counts: "0/0/0/0" },
  ]);
});

test('TC-096 — control: componer "ü" detrás de "ping" entra como siempre, sin aviso (C-001, C-014)', async ({
  page,
}) => {
  const app = await openApp(page);
  await type(app, "ping");

  await compose(app, { kind: "start" });
  await compose(app, { kind: "composing", value: "ping\u{00FC}", data: "\u{00FC}" });
  await compose(app, { kind: "end", data: "\u{00FC}" });

  await expectState(app, "ping\u{00FC}", "2/3/0/0", 5);
  await expectPainted(page, "CVCCV");
});

// ---------------------------------------------------------------------------
// P-3: length (TC-097)
// ---------------------------------------------------------------------------

for (const { how, enter } of [
  { how: "escribir", enter: type },
  { how: "pegar", enter: paste },
]) {
  test(`TC-097 — con 100 "a", ${how} "ç" borra todo aunque no quepa (A-001, C-011, D-007)`, async ({
    page,
  }) => {
    const app = await openFull(page, 100);

    await enter(app, C_CEDILLA);

    await expectCleared(app, `${how} c with cedilla as character 101`);
  });
}

test('TC-097 — pegar 150 caracteres con "ç" en la posición 130: no entra nada (A-001, C-011)', async ({
  page,
}) => {
  const app = await openApp(page);
  const clip = `${a(129)}${C_CEDILLA}${a(20)}`;
  expect(clip).toHaveLength(150);

  await paste(app, clip);

  await expectCleared(app, "pasting 150 characters");
});

test('TC-097 — con 99 "a", pegar "ç" + "b" borra todo (A-001, C-011, D-007)', async ({ page }) => {
  const app = await openFull(page, 99);

  await paste(app, `${C_CEDILLA}b`);

  await expectCleared(app, "pasting where only one character fits");
});

// ---------------------------------------------------------------------------
// TC-095 (and what was TC-044 in round1.spec.ts): undo and redo after the clearing.
// The page is new, so the history of the browser is alive when the letter arrives
// (L-072); that undo changes the text in this browser is proved by the controls of
// TC-044 (round1.spec.ts) and TC-076 (colored-text.spec.ts).
// Since P-7 it is also checked with the notice on screen, and with the clock paused so it
// stays there: undo never doubles it, never brings a new one and never touches it.
// ---------------------------------------------------------------------------

// What happens to the notice region: after each change of its content, its text (plan
// §5.3). The first text node is kept, to see whether a new one replaced it.
type NoticeLog = Window & {
  firstNode?: ChildNode | null;
  changes?: { type: string; text: string | null }[];
};

async function watchNotice(page: Page) {
  await page.evaluate(() => {
    const region = document.querySelector('[data-testid="notice"]')!;
    const log = window as NoticeLog;
    log.firstNode = region.firstChild;
    log.changes = [];
    new MutationObserver((records) => {
      for (const record of records) {
        log.changes!.push({ type: record.type, text: region.textContent });
      }
    }).observe(region, { childList: true, characterData: true, subtree: true });
  });
}

const noticeChanges = (page: Page) =>
  page.evaluate(() => (window as NoticeLog).changes!);

const ONE_TIME: History[] = ["undo", "redo"];
const THREE_TIMES: History[] = ["undo", "undo", "undo", "redo", "redo", "redo"];

for (const { way, run } of HISTORY_WAYS) {
  for (const { how, enter, allowed } of [
    {
      how: 'escribir "casa" y "ç"',
      enter: async (app: App) => {
        await writeCasa(app);
        await type(app, C_CEDILLA);
      },
      allowed: CASA_WRITTEN,
    },
    {
      // Nothing of what was pasted ever got in, so only the empty field is possible.
      how: 'pegar "façade"',
      enter: (app: App) => paste(app, FACADE),
      allowed: [written("", "")],
    },
  ]) {
    for (const { times, actions } of [
      { times: "una vez", actions: ONE_TIME },
      { times: "tres veces", actions: THREE_TIMES },
      { times: "rehacer sin haber deshecho", actions: ["redo", "redo"] as History[] },
    ]) {
      test(`TC-095 — ${how}, y deshacer/rehacer ${way} (${times}): nunca entra la letra ajena ni se repite texto, y el aviso sigue una sola vez, sin cambios (C-011, C-017)`, async ({
        page,
      }) => {
        const app = await openAppPaused(page);
        await enter(app);
        await expectCleared(app, how);
        await recordChanges(page);
        await watchNotice(page);

        for (const [step, action] of actions.entries()) {
          await run(app, action);
          await expectColorsOfTheText(app, allowed, `${action} (step ${step + 1})`);
          await expectNoticeShown(app, `${action} (step ${step + 1})`);
        }
        expect(await noticeChanges(page), "changes of the notice by undo or redo").toEqual([]);
      });
    }

    test(`TC-095 — ${how}, esperar a que el aviso se vaya y deshacer/rehacer ${way}: no aparece un aviso nuevo (C-011, C-017, A-002)`, async ({
      page,
    }) => {
      const app = await openAppPaused(page);
      await enter(app);
      await expectCleared(app, how);
      await page.clock.runFor(5500);
      await expectNoNotice(app);
      await recordChanges(page);
      await watchNotice(page);

      for (const [step, action] of THREE_TIMES.entries()) {
        await run(app, action);
        await expectColorsOfTheText(app, allowed, `${action} (step ${step + 1})`);
        await expectNoNotice(app);
      }
      expect(await noticeChanges(page), "changes of the notice by undo or redo").toEqual([]);
    });
  }
}

// ---------------------------------------------------------------------------
// P-4: the message for the child (TC-086 complete, TC-093)
// ---------------------------------------------------------------------------

const SIDES = ["top", "right", "bottom", "left"];

// With no notice, the region is there, empty, and draws nothing; it is not hidden with
// `display` or `visibility`, so a screen reader hears it when it is filled (plan §2.3, §5.1).
async function expectNothingDrawn(page: Page, what: string) {
  expect(await readNotice(page), `text of the region: ${what}`).toBe("");
  const region = await page.getByTestId("notice").evaluate((el, sides) => {
    const style = getComputedStyle(el);
    const value = (name: string) => style.getPropertyValue(name);
    return {
      children: el.childNodes.length,
      hidden: style.display === "none" || style.visibility !== "visible",
      height: el.getBoundingClientRect().height,
      borderWidth: sides.map((side) => value(`border-${side}-width`)),
      padding: sides.map((side) => value(`padding-${side}`)),
      backgroundColor: style.backgroundColor,
    };
  }, SIDES);
  expect(region, `the empty region draws nothing: ${what}`).toEqual({
    children: 0,
    hidden: false,
    height: 0,
    borderWidth: ["0px", "0px", "0px", "0px"],
    padding: ["0px", "0px", "0px", "0px"],
    backgroundColor: "rgba(0, 0, 0, 0)",
  });
}

for (const { width, height, scheme, mode } of [
  { width: 390, height: 844, scheme: "light", mode: "modo claro" },
  { width: 390, height: 844, scheme: "dark", mode: "modo oscuro" },
  { width: 320, height: 568, scheme: "light", mode: "modo claro" },
  { width: 320, height: 568, scheme: "dark", mode: "modo oscuro" },
  // The two sides of the limit of the narrow screen ("less than 360px").
  { width: 359, height: 700, scheme: "light", mode: "modo claro" },
  { width: 360, height: 700, scheme: "light", mode: "modo claro" },
] as const) {
  test(`TC-086 — ${mode}, ${width} px: "casa" + "ç" muestra el mensaje exacto con los estilos del diseño y contraste de 4,5:1 o más (C-011, C-012, C-013, C-017)`, async ({
    page,
  }) => {
    // The formula itself, with its two known limits.
    expect(contrast("rgb(0, 0, 0)", "rgb(255, 255, 255)")).toBeCloseTo(21, 5);
    expect(contrast("rgb(28, 46, 32)", "rgb(28, 46, 32)")).toBeCloseTo(1, 5);
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ colorScheme: scheme });
    const app = await openWithCasa(page);

    await type(app, C_CEDILLA);

    await expectCleared(app, "typing c with cedilla");
    expect(await readNotice(page), "text of the notice").toBe(NOTICE_TEXT);
    const looks = await readNoticeLooks(page);
    expect(looks, "styles of the notice").toEqual(expectedNoticeLooks(scheme, width < 360));
    expect(
      contrast(looks.color, looks.backgroundColor),
      `${looks.color} on ${looks.backgroundColor}`,
    ).toBeGreaterThanOrEqual(4.5);
  });
}

test("TC-086 — el mensaje es un solo nodo de texto, letra por letra: ¡ de apertura, espacios normales, 😊 al final y sin punto (C-013)", async ({
  page,
}) => {
  const app = await openWithCasa(page);

  await type(app, C_CEDILLA);

  await expectCleared(app, "typing c with cedilla");
  const content = await page.getByTestId("notice").evaluate((el) => ({
    nodes: [...el.childNodes].map((node) => node.nodeName),
    codes: [...(el.textContent ?? "")].map((character) => character.codePointAt(0)!),
    length: el.textContent?.length,
  }));
  expect(content.nodes, "children of the region").toEqual(["#text"]);
  expect(content.codes, "characters of the notice").toHaveLength(63);
  expect(content.length, "length as JavaScript counts it").toBe(64);
  expect(content.codes[0], "first character: U+00A1").toBe(0xa1);
  expect(content.codes.at(-1), "last character: U+1F60A, with no period").toBe(0x1f60a);
  expect(
    content.codes.filter((code) => /\s/u.test(String.fromCodePoint(code))),
    "only normal spaces",
  ).toEqual(Array.from({ length: 12 }, () => 0x20));
});

// The clearing and the message come in the same event: what each event leaves behind is
// read by a listener on window, which runs after the ones on the field (plan §5.1).
test("TC-086 — el mensaje ya está a la vista al terminar el mismo evento input que borra, y al componer solo al terminar la composición (CA-45)", async ({
  page,
}) => {
  const app = await openWithCasa(page);
  await page.evaluate(() => {
    const log: string[] = [];
    (window as unknown as { noticeLog: string[] }).noticeLog = log;
    for (const name of ["input", "compositionend"]) {
      window.addEventListener(name, () => {
        const text = document.querySelector('[data-testid="notice"]')?.textContent;
        log.push(`${name}: ${text ?? "(no region)"}`);
      });
    }
  });
  const readLog = () =>
    page.evaluate(() => (window as unknown as { noticeLog: string[] }).noticeLog.splice(0));

  await type(app, C_CEDILLA);
  expect(await readLog(), "after typing").toEqual([`input: ${NOTICE_TEXT}`]);

  // A new page, so the notice of before is not there while composing.
  await page.reload();
  await expect.poll(() => readCounts(page)).toBe("0/0/0/0");
  await app.field.focus();
  await writeCasa(app);
  await page.evaluate(() => {
    const log: string[] = [];
    (window as unknown as { noticeLog: string[] }).noticeLog = log;
    for (const name of ["input", "compositionend"]) {
      window.addEventListener(name, () => {
        const text = document.querySelector('[data-testid="notice"]')?.textContent;
        log.push(`${name}: ${text ?? "(no region)"}`);
      });
    }
  });

  await compose(app, { kind: "start" });
  await compose(app, { kind: "composing", value: `casa${C_CEDILLA}`, data: C_CEDILLA });
  await compose(app, { kind: "end", data: C_CEDILLA });

  expect(await readLog(), "while composing and at the end").toEqual([
    "input: ",
    `compositionend: ${NOTICE_TEXT}`,
  ]);
});

// Calls to focus() and blur() made by the page. The actions of Playwright do not go
// through here: only the code of the page.
async function recordFocusCalls(page: Page) {
  await page.evaluate(() => {
    const log: string[] = [];
    (window as unknown as { focusCalls: string[] }).focusCalls = log;
    for (const name of ["focus", "blur"] as const) {
      const own = HTMLElement.prototype[name] as (this: HTMLElement, ...args: unknown[]) => void;
      HTMLElement.prototype[name] = function (this: HTMLElement, ...args: unknown[]) {
        log.push(`${name} ${this.tagName}`);
        own.apply(this, args);
      };
    }
  });
}

const focusCalls = (page: Page) =>
  page.evaluate(() => (window as unknown as { focusCalls: string[] }).focusCalls);

test("TC-093 — (a) con el aviso, el campo sigue activo con el cursor en 0, la app no llama focus() ni blur() y escribir sin tocar nada entra", async ({
  page,
}) => {
  const app = await openWithCasa(page);
  await recordFocusCalls(page);

  // Typed on the page, wherever the focus is.
  await page.keyboard.type(C_CEDILLA);

  await expectCleared(app, "typing c with cedilla");
  await expect(app.field).toBeFocused();
  expect(await selectionOf(app.field), "cursor").toEqual([0, 0]);

  await page.keyboard.type("sol");

  await expectEntered(app, "sol", "CVC");
  await expect(app.field).toBeFocused();
  expect(await focusCalls(page), "calls to focus() and blur()").toEqual([]);
});

test("TC-093 — (b) el árbol accesible tiene una sola región status con el texto del aviso, y ese texto aparece una sola vez (CA-42)", async ({
  page,
}) => {
  const app = await openWithCasa(page);

  await type(app, C_CEDILLA);

  await expectCleared(app, "typing c with cedilla");
  await expectAnnouncedOnce(page);
});

test("TC-093 — (c) el aviso no se puede enfocar, no es un control y la página sigue con un solo control", async ({
  page,
}) => {
  const app = await openWithCasa(page);

  await type(app, C_CEDILLA);

  await expectCleared(app, "typing c with cedilla");
  const notice = await page.getByTestId("notice").evaluate((el: HTMLElement) => {
    const hasTabindex = el.hasAttribute("tabindex");
    const { tabIndex } = el;
    el.focus();
    return {
      hasTabindex,
      tabIndex,
      takesFocus: document.activeElement === el,
      editable: el.isContentEditable,
    };
  });
  expect(notice).toEqual({
    hasTabindex: false,
    tabIndex: -1,
    takesFocus: false,
    editable: false,
  });
  await expect(app.field).toBeFocused();
  await page.keyboard.press("Tab");
  expect(
    await page.evaluate(() => document.activeElement?.getAttribute("data-testid") ?? null),
    "focus after Tab",
  ).not.toBe("notice");
  await expect(page.locator("input, textarea, select, button")).toHaveCount(1);
  await expect(page.locator("[contenteditable='true']")).toHaveCount(0);
});

test("TC-093 — (d) al abrir, la región del aviso ya existe, vacía y sin dibujar nada, dentro de la caja del campo (CA-42)", async ({
  page,
}) => {
  const app = await openApp(page);

  await expectNoNotice(app);
  await expectNothingDrawn(page, "when the app opens");
  const region = await page.getByTestId("notice").evaluate((el) => {
    const layer = document.querySelector('[data-testid="colored-text"]')!;
    return {
      tag: el.tagName,
      className: el.getAttribute("class"),
      role: el.getAttribute("role"),
      atomic: el.getAttribute("aria-atomic"),
      inTheBoxOfTheField: el.parentElement?.classList.contains("field-box") ?? false,
      besideTheLayer: el.parentElement === layer.parentElement,
      afterTheLayer: Boolean(
        layer.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING,
      ),
    };
  });
  expect(region).toEqual({
    tag: "P",
    className: "notice",
    role: "status",
    atomic: "true",
    inTheBoxOfTheField: true,
    besideTheLayer: true,
    afterTheLayer: true,
  });
});

for (const { how, enter } of [
  { how: 'escribir otra "ç"', enter: (app: App) => type(app, C_CEDILLA) },
  { how: 'pegar "façade"', enter: (app: App) => paste(app, FACADE) },
]) {
  test(`TC-093 — (e) con el aviso a la vista, ${how} deja un solo aviso: la región cambia (se vuelve a anunciar) y nunca queda vacía (CA-40, CA-42)`, async ({
    page,
  }) => {
    const app = await openWithCasa(page);
    await type(app, C_CEDILLA);
    await expectCleared(app, "the first letter");
    await watchNotice(page);

    await enter(app);

    await expectCleared(app, how);
    const { changes, newNode, nodes } = await page.evaluate(() => {
      const region = document.querySelector('[data-testid="notice"]')!;
      const log = window as NoticeLog;
      return {
        changes: log.changes!,
        newNode: region.firstChild !== log.firstNode,
        nodes: region.childNodes.length,
      };
    });
    expect(
      changes.filter(({ type: kind }) => kind === "childList").length,
      "changes of the children of the region",
    ).toBeGreaterThanOrEqual(1);
    expect(
      changes.filter(({ text }) => text !== NOTICE_TEXT),
      "moments with the region empty or with another text",
    ).toEqual([]);
    expect(newNode, "the text is in a new node").toBe(true);
    expect(nodes, "one single text node").toBe(1);
  });
}

// ---------------------------------------------------------------------------
// P-5: the message goes away by itself (TC-091, TC-092), with the clock paused
// ---------------------------------------------------------------------------

async function boxesOfTheCards(page: Page) {
  return page.evaluate(() =>
    ["count-grid", "text-field"]
      .concat(["vowel", "consonant", "digit", "other"].map((key) => `count-card-${key}`))
      .map((testId) => {
        const box = document.querySelector(`[data-testid="${testId}"]`)!.getBoundingClientRect();
        return { testId, sides: [box.x, box.y, box.width, box.height] };
      }),
  );
}

function expectSameBoxes(
  got: Awaited<ReturnType<typeof boxesOfTheCards>>,
  expected: Awaited<ReturnType<typeof boxesOfTheCards>>,
  what: string,
) {
  expect(got.map(({ testId }) => testId)).toEqual(expected.map(({ testId }) => testId));
  for (const [index, { testId, sides }] of got.entries()) {
    for (const [side, value] of sides.entries()) {
      expect(
        Math.abs(value - expected[index].sides[side]),
        `${testId} (x, y, width, height)[${side}] ${what}`,
      ).toBeLessThanOrEqual(0.5);
    }
  }
}

// The app with the clock paused, "casa" written and cleared by a "ç": the notice has just
// come, and its time has not moved yet.
async function openWithNotice(page: Page) {
  const app = await openAppPaused(page);
  await writeCasa(app);
  await type(app, C_CEDILLA);
  await expectCleared(app, "the first letter");
  return app;
}

test("TC-091 — el aviso sigue a los 4,5 s, a los 5,5 s ya no está, sin botón; después la pantalla es la de la app vacía y el foco no se movió (A-002)", async ({
  page,
}) => {
  const app = await openAppPaused(page);
  const fresh = await boxesOfTheCards(page);
  await writeCasa(app);
  await recordFocusCalls(page);
  await page.keyboard.type(C_CEDILLA);
  await expectCleared(app, "typing c with cedilla");

  await page.clock.runFor(4500);

  await expectNoticeShown(app, "after 4.5 s");

  await page.clock.runFor(1000);

  await expectNoNotice(app);
  await expectNothingDrawn(page, "after 5.5 s");
  await expect(app.field).toHaveValue("");
  await expect(app.field).toBeFocused();
  expect(await readCounts(page), "counts").toBe("0/0/0/0");
  await expectPainted(page, "");
  expect(await focusCalls(page), "calls to focus() and blur()").toEqual([]);
  expect(await page.evaluate(() => window.scrollY), "scroll of the page").toBe(0);
  expectSameBoxes(await boxesOfTheCards(page), fresh, "against a page just opened");
});

test("TC-091 — borde: el aviso dura 5000 ms: sigue a los 4999 ms y se va al cumplir los 5000 (A-002: nunca más de 5 s)", async ({
  page,
}) => {
  const app = await openWithNotice(page);

  await page.clock.runFor(4999);
  await expectNoticeShown(app, "after 4999 ms");

  await page.clock.runFor(1);
  await expectNoNotice(app);
});

test("TC-091 — después de que se va, otra letra de otro idioma lo vuelve a mostrar por otros 5 s", async ({
  page,
}) => {
  const app = await openWithNotice(page);
  await page.clock.runFor(5500);
  await expectNoNotice(app);

  await type(app, C_CEDILLA);

  await expectCleared(app, "a letter after the notice left");
  await page.clock.runFor(4500);
  await expectNoticeShown(app, "4.5 s after the new letter");
  await page.clock.runFor(1000);
  await expectNoNotice(app);
});

test('TC-092 — con el aviso a la vista entra "sol"; otra "ç" a los 3 s borra todo, deja un solo aviso y sus 5 s empiezan de nuevo (C-011, C-017, A-002)', async ({
  page,
}) => {
  const app = await openWithNotice(page);
  await page.clock.runFor(3000);

  await type(app, "sol");

  await expectEntered(app, "sol", "CVC");
  expect(await readCounts(page), "counts of sol").toBe("1/2/0/0");
  await expectNoticeShown(app, 'with "sol" written');

  await type(app, C_CEDILLA);

  await expectCleared(app, "the second letter, at 3 s");
  // 7.5 s after the first letter.
  await page.clock.runFor(4500);
  await expectNoticeShown(app, "4.5 s after the second letter");

  await page.clock.runFor(1000);

  await expectNoNotice(app);
});

test('TC-092 — escribir "sol" no reinicia el tiempo: el aviso se va a los 5 s de la primera letra y "sol" sigue pintado y contado (C-017, A-002)', async ({
  page,
}) => {
  const app = await openWithNotice(page);
  await page.clock.runFor(3000);
  await type(app, "sol");
  await expectEntered(app, "sol", "CVC");
  await expectNoticeShown(app, 'with "sol" written');

  // 5.5 s after the first letter.
  await page.clock.runFor(2500);

  await expectState(app, "sol", "1/2/0/0", 3);
  await expectColoredLetters(page, "CVC", "light");
});

test("TC-092 — borrar lo escrito y un rechazo silencioso (٣) tampoco reinician ni quitan el aviso antes de tiempo (C-015, A-002)", async ({
  page,
}) => {
  const app = await openWithNotice(page);
  await page.clock.runFor(3000);
  await type(app, "sol");
  await app.field.press("Backspace");
  await expectEntered(app, "so", "CV");
  await paste(app, "\u{0663}");
  await expectEntered(app, "so", "CV");
  await select(app, 0, 2);
  await app.field.press("Backspace");
  await expectEntered(app, "", "");
  await expectNoticeShown(app, "after deleting everything");

  // 4.5 s after the first letter.
  await page.clock.runFor(1500);
  await expectNoticeShown(app, "4.5 s after the first letter");

  // 5.5 s after the first letter.
  await page.clock.runFor(1000);
  await expectNoNotice(app);
});

// Only the time of the notice is checked here: what undo leaves in the field is TC-095.
test("TC-092 — deshacer y rehacer, con atajo y con orden de edición, tampoco cambian el tiempo del aviso (A-002)", async ({
  page,
}) => {
  const app = await openWithNotice(page);
  await page.clock.runFor(3000);
  await type(app, "sol");
  for (const { run } of HISTORY_WAYS) {
    await run(app, "undo");
    await run(app, "redo");
  }
  await expectNoticeShown(app, "after undo and redo");

  // 4.5 s after the first letter.
  await page.clock.runFor(1500);
  await expectNoticeShown(app, "4.5 s after the first letter");

  // 5.5 s after the first letter.
  await page.clock.runFor(1000);
  await expectNoNotice(app);
});

// ---------------------------------------------------------------------------
// P-6: size and place of the notice, with the keyboard open and at 320 px (TC-098).
// How many lines the message takes depends on the font of each machine: it is never fixed
// (L-044). What is asked is the minimum height, the place, and that nothing is cut.
// ---------------------------------------------------------------------------

type Box = { left: number; right: number; top: number; bottom: number; width: number; height: number };

// The boxes of the screen, read together: positions on the page as it is, not scrolled.
async function readLayout(page: Page) {
  return page.evaluate(() => {
    const box = (testId: string) => {
      const { left, right, top, bottom, width, height } = document
        .querySelector(`[data-testid="${testId}"]`)!
        .getBoundingClientRect();
      return { left, right, top, bottom, width, height };
    };
    return {
      notice: box("notice"),
      field: box("text-field"),
      grid: box("count-grid"),
      vowel: box("count-card-vowel"),
      consonant: box("count-card-consonant"),
      scrolled: [window.scrollX, window.scrollY],
    };
  });
}

// 12 px under the field, as wide as the cards (plan §5.1, "Lugar").
function expectUnderTheField(
  { notice, field, grid }: { notice: Box; field: Box; grid: Box },
  what: string,
) {
  expect(
    Math.abs(notice.top - (field.bottom + 12)),
    `${what}: top of the notice ${notice.top}, bottom of the field ${field.bottom} + 12`,
  ).toBeLessThanOrEqual(1);
  expect(
    Math.abs(notice.left - grid.left),
    `${what}: left of the notice ${notice.left}, of the cards ${grid.left}`,
  ).toBeLessThanOrEqual(0.5);
  expect(
    Math.abs(notice.right - grid.right),
    `${what}: right of the notice ${notice.right}, of the cards ${grid.right}`,
  ).toBeLessThanOrEqual(0.5);
}

// Nothing of the notice is cut or out of the box, and the page does not move sideways. The
// lines of the text are measured too: a centered text that does not fit also comes out by
// the top, where scrollHeight does not see it.
async function expectNothingCut(page: Page, what: string) {
  const cut = await page.getByTestId("notice").evaluate((el) => {
    const box = el.getBoundingClientRect();
    const range = document.createRange();
    range.selectNodeContents(el);
    const lines = [...range.getClientRects()];
    const root = document.documentElement;
    return {
      textLinesMeasured: lines.length > 0,
      textOutOfTheBox: lines.filter(
        (line) =>
          line.left < box.left - 0.5 ||
          line.right > box.right + 0.5 ||
          line.top < box.top - 0.5 ||
          line.bottom > box.bottom + 0.5,
      ).length,
      hiddenToTheSide: Math.max(0, el.scrollWidth - el.clientWidth),
      hiddenBelow: Math.max(0, el.scrollHeight - el.clientHeight),
      pageToTheSide: Math.max(0, root.scrollWidth - root.clientWidth),
      outOfTheScreen:
        box.left < 0 || box.right > root.clientWidth || box.top < 0 || box.bottom > innerHeight,
    };
  });
  expect(cut, `nothing is cut: ${what}`).toEqual({
    textLinesMeasured: true,
    textOutOfTheBox: 0,
    hiddenToTheSide: 0,
    hiddenBelow: 0,
    pageToTheSide: 0,
    outOfTheScreen: false,
  });
}

// What is really on top at the middle of a card, near its top, in its middle and near its
// bottom: a calculated style does not prove what is painted (L-049).
async function onTopOfTheCard(page: Page, testId: string) {
  return page.getByTestId(testId).evaluate((el) => {
    const box = el.getBoundingClientRect();
    return [box.top + 3, box.top + box.height / 2, box.bottom - 3].map(
      (y) =>
        document
          .elementFromPoint(box.left + box.width / 2, y)
          ?.closest("[data-testid]")
          ?.getAttribute("data-testid") ?? null,
    );
  });
}

for (const { width, height, scheme, mode, noticeWidth } of [
  { width: 390, height: 844, scheme: "light", mode: "modo claro", noticeWidth: 358 },
  { width: 390, height: 844, scheme: "dark", mode: "modo oscuro", noticeWidth: 358 },
  // 360 px: the narrowest width with no narrow-screen rule (L-047).
  { width: 360, height: 700, scheme: "light", mode: "modo claro", noticeWidth: null },
  { width: 360, height: 700, scheme: "dark", mode: "modo oscuro", noticeWidth: null },
  { width: 320, height: 568, scheme: "light", mode: "modo claro", noticeWidth: 288 },
  { width: 320, height: 568, scheme: "dark", mode: "modo oscuro", noticeWidth: 288 },
] as const) {
  test(`TC-098 — ${mode}, ${width} px: el aviso mide al menos 104 px, va 12 px bajo el campo, al ancho de las fichas, tapa la primera fila sin empujar nada y no se corta (C-010)`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ colorScheme: scheme });
    const app = await openAppPaused(page);
    await writeCasa(app);
    await expectNoNotice(app);
    const without = await boxesOfTheCards(page);

    await type(app, C_CEDILLA);

    await expectCleared(app, "typing c with cedilla");
    expect(await readMinHeights(page), "calculated min-height").toEqual(CARD_MIN_HEIGHTS);
    const layout = await readLayout(page);
    expect(layout.scrolled, "scroll of the page").toEqual([0, 0]);
    expectUnderTheField(layout, `${width} px`);
    if (noticeWidth !== null) {
      expect(
        Math.abs(layout.notice.width - noticeWidth),
        `width of the notice: ${layout.notice.width}`,
      ).toBeLessThanOrEqual(0.5);
    }
    expect(layout.notice.height, "height of the notice").toBeGreaterThanOrEqual(104 - 0.5);
    for (const name of ["vowel", "consonant"] as const) {
      expect(
        layout.notice.bottom,
        `bottom of the notice against the bottom of ${name}`,
      ).toBeGreaterThanOrEqual(layout[name].bottom - 0.5);
      expect(await onTopOfTheCard(page, `count-card-${name}`), `on top of ${name}`).toEqual([
        "notice",
        "notice",
        "notice",
      ]);
    }
    // The notice takes no height: the field, the grid and the 4 cards are where they were.
    expectSameBoxes(await boxesOfTheCards(page), without, "with and without the notice");
    await expectNothingCut(page, `${width} px, ${scheme}`);
  });
}

test("TC-098 — el alto mínimo del aviso y el de la ficha salen del mismo token --size-card-min-height, de 104 px", async ({
  page,
}) => {
  const app = await openWithNotice(page);
  await expectNoticeShown(app);
  expect(
    await page.evaluate(() =>
      getComputedStyle(document.documentElement)
        .getPropertyValue("--size-card-min-height")
        .trim(),
    ),
    "the token in :root",
  ).toBe("104px");
  expect(await readMinHeights(page), "calculated min-height").toEqual(CARD_MIN_HEIGHTS);

  await page.evaluate(() => {
    document.documentElement.style.setProperty("--size-card-min-height", "150px");
  });

  expect(await readMinHeights(page), "min-height with the token at 150px").toEqual({
    notice: "150px",
    card: "150px",
  });
});

test("TC-098 — control: si el texto necesita más alto que el de una ficha, el aviso crece hacia abajo y no se corta (320 px, letra agrandada por la prueba)", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 700 });
  const app = await openWithNotice(page);
  const before = (await readLayout(page)).notice;

  await page.getByTestId("notice").evaluate((el: HTMLElement) => {
    el.style.fontSize = "32px";
  });

  await expectNoticeShown(app);
  const layout = await readLayout(page);
  // The guard: with this letter the message really needs more than a card.
  expect(layout.notice.height, "height with the large letter").toBeGreaterThan(104 + 20);
  expect(Math.abs(layout.notice.top - before.top), "the top does not move").toBeLessThanOrEqual(
    0.5,
  );
  await expectNothingCut(page, "with the large letter");
});

// The keyboard is not drawn: the screen is cut to what the iPhone leaves in sight with it
// open, as in VS-002 (an approximation; the iPhone itself is P-9).
const EMPTY_FIELD = { min: 80, max: 85 };

for (const { what, text, painted, height } of [
  { what: "campo vacío (2 líneas)", text: "", painted: "", height: EMPTY_FIELD },
  {
    what: "el campo en 3 líneas con saltos de línea",
    text: "a\nb\nc",
    painted: "V_C_C",
    height: { min: 105, max: 125 },
  },
  {
    // F-006 §5.2: the notice is seen with the field up to its cap of 5 lines.
    what: "el campo en su tope de 5 líneas",
    text: "a\nb\nc\nd\ne",
    painted: "V_C_C_C_V",
    height: { min: 173, max: 179 },
  },
]) {
  test(`TC-098 (aproximación) — teclado abierto (390 × 427), ${what}: el aviso y el campo terminan dentro de lo visible, el aviso 12 px bajo el campo (CA-41)`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 427 });
    const app = await openWithNotice(page);

    if (text) await type(app, text);

    await expectEntered(app, text, painted);
    await expect(app.field).toBeFocused();
    await expectNoticeShown(app);
    const layout = await readLayout(page);
    expect(layout.field.height, "height of the field").toBeGreaterThanOrEqual(height.min);
    expect(layout.field.height, "height of the field").toBeLessThanOrEqual(height.max);
    // The screen was not moved, so these positions count from the start of the page.
    expect(layout.scrolled, "scroll of the page").toEqual([0, 0]);
    expect(layout.field.top, "top of the field").toBeGreaterThanOrEqual(0);
    expect(layout.field.bottom, "bottom of the field").toBeLessThanOrEqual(KEYBOARD_LIMIT);
    expect(layout.notice.bottom, "bottom of the notice").toBeLessThanOrEqual(KEYBOARD_LIMIT);
    expectUnderTheField(layout, what);
  });
}

for (const { width, height } of [
  { width: 390, height: 844 },
  { width: 320, height: 568 },
]) {
  test(`TC-098 — ${width} px, después de que se va: el campo vacío mide entre 80 y 85 px y el campo, la cuadrícula y las fichas están donde en la app recién abierta (CA-39)`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    const app = await openAppPaused(page);
    const fresh = await boxesOfTheCards(page);
    await writeCasa(app);
    await type(app, C_CEDILLA);
    await expectCleared(app, "typing c with cedilla");

    await page.clock.runFor(5000);

    await expectNoNotice(app);
    await expectNothingDrawn(page, "after 5 s");
    await expect(app.field).toHaveValue("");
    const layout = await readLayout(page);
    expect(layout.field.height, "height of the empty field").toBeGreaterThanOrEqual(
      EMPTY_FIELD.min,
    );
    expect(layout.field.height, "height of the empty field").toBeLessThanOrEqual(EMPTY_FIELD.max);
    expectSameBoxes(await boxesOfTheCards(page), fresh, "against a page just opened");
  });
}

test('TC-098 — red y datos: al escribir "casa" y "ç", con el aviso, al irse y al recargar con otro aviso, todo se pide a la app, nada lleva el texto y nada queda guardado (C-009, C-010)', async ({
  page,
  context,
  baseURL,
}) => {
  const requests = watchRequests(page, context);
  const app = await openAppPaused(page);
  await page.waitForLoadState("networkidle");
  await writeCasa(app);
  await type(app, C_CEDILLA);
  await expectCleared(app, "typing c with cedilla");
  await page.waitForLoadState("networkidle");
  await expectNothingStored(page, context);

  await page.clock.runFor(5500);
  await expectNoNotice(app);
  await page.waitForLoadState("networkidle");
  await expectNothingStored(page, context);

  // Leaving with a notice on screen must not send or keep anything either.
  await type(app, "casa");
  await type(app, C_CEDILLA);
  await expectCleared(app, "the second letter");
  await page.reload();
  await page.waitForLoadState("networkidle");
  await expect.poll(() => readCounts(page)).toBe("0/0/0/0");
  await expectNothingStored(page, context);

  expectOnlyTheApp(requests, baseURL!, ["casa", C_CEDILLA]);
});

// The change of mode with the notice on screen (VS-004.md §6). The time moves 3 s before,
// so a notice that started its time again on a change of mode would be seen at the end.
test("TC-098 — borde: el celular pasa a oscuro y vuelve a claro con el aviso a la vista: cambia de colores sin recargar, sin moverse, sin perder nada y sin cambiar su tiempo (C-010, A-002)", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "light" });
  const app = await openWithNotice(page);
  await markDocument(page);
  expect(await readNoticeLooks(page), "styles before").toEqual(
    expectedNoticeLooks("light", false),
  );
  expect(await readPainted(page), "painted letters before").toBe("");
  await page.clock.runFor(3000);
  const box = (await readLayout(page)).notice;

  for (const { scheme, what } of [
    { scheme: "dark", what: "from light to dark" },
    { scheme: "light", what: "back to light" },
  ] satisfies { scheme: Scheme; what: string }[]) {
    // changeMode also checks that the page is the same one and that text, cursor, counts
    // and colors are as before; expectCleared, that they are those of a clearing.
    await changeMode(app, scheme, what, async () => {
      await expectCleared(app, what);
      expect(await readNoticeLooks(page), `styles ${what}`).toEqual(
        expectedNoticeLooks(scheme, false),
      );
    });
    const now = (await readLayout(page)).notice;
    for (const side of ["left", "top", "width", "height"] as const) {
      expect(
        Math.abs(now[side] - box[side]),
        `${what}: ${side} of the notice`,
      ).toBeLessThanOrEqual(0.5);
    }
  }

  // 4999 ms after the letter, and then 5000.
  await page.clock.runFor(1999);
  await expectNoticeShown(app, "4999 ms after the letter");
  await page.clock.runFor(1);
  await expectNoNotice(app);
});

// ---------------------------------------------------------------------------
// P-7: reload, going back and a page restored from the memory of the browser (TC-094)
// ---------------------------------------------------------------------------

// As when the app opens: empty field, nothing painted, 0/0/0/0 and no notice. One single
// read of each, with no retries.
async function expectAsJustOpened(app: App, what: string) {
  expect(
    {
      value: await app.field.inputValue(),
      layerText: await app.page.getByTestId("colored-text").evaluate((el) => el.textContent),
      painted: await readPainted(app.page),
      counts: await readCounts(app.page),
      notice: await readNotice(app.page),
    },
    `as just opened: ${what}`,
  ).toEqual({ value: "", layerText: "", painted: "", counts: "0/0/0/0", notice: "" });
  await expectNoNotice(app);
  await expectNothingDrawn(app.page, what);
}

async function expectStaysAsJustOpened(app: App, what: string) {
  await expectAsJustOpened(app, what);
  await app.page.clock.runFor(6000);
  await expectAsJustOpened(app, `${what}, and 6 s later`);
}

test("TC-094 — control: recargar con el aviso a la vista deja la app como al abrir, sin aviso, y 6 s después sigue igual (C-010, C-012, D-017)", async ({
  page,
}) => {
  const app = await openWithNotice(page);

  await page.reload();

  await page.waitForLoadState("load");
  await expect.poll(() => readCounts(page)).toBe("0/0/0/0");
  await expectStaysAsJustOpened(app, "after reloading");
});

test('TC-094 — control: "casa" + "ç", ir a otra página y volver atrás deja la app como al abrir, sin aviso ni letras pintadas (C-010, C-012, D-017)', async ({
  page,
}) => {
  const app = await openWithNotice(page);
  await page.goto("about:blank");

  await page.goBack();

  await page.waitForLoadState("load");
  await expect(app.field).toBeVisible();
  await expect.poll(() => readCounts(page)).toBe("0/0/0/0");
  await expectStaysAsJustOpened(app, "after going back");
});

// The timers of 5000 ms the page has started and not yet finished or cancelled: "no timer
// left" after a restore (plan §5.1) cannot be seen on screen, because an old timer would
// only empty a region that is already empty. Called before the letter arrives.
type TimerWindow = Window & { noticeTimers?: Set<number> };

async function watchNoticeTimers(page: Page) {
  await page.evaluate(() => {
    const pending = new Set<number>();
    (window as TimerWindow).noticeTimers = pending;
    const start = window.setTimeout.bind(window);
    const cancel = window.clearTimeout.bind(window);
    window.setTimeout = ((run: (...args: unknown[]) => void, delay?: number) => {
      if (delay !== 5000) return start(run, delay);
      const id: number = start(() => {
        pending.delete(id);
        run();
      }, delay);
      pending.add(id);
      return id;
    }) as typeof window.setTimeout;
    window.clearTimeout = ((id?: number) => {
      if (id !== undefined) pending.delete(id);
      cancel(id);
    }) as typeof window.clearTimeout;
  });
}

const pendingNoticeTimers = (page: Page) =>
  page.evaluate(() => (window as TimerWindow).noticeTimers!.size);

// "Back", "reload" and a restore leave no notice, also when the browser brings the page back
// as it was, from its memory (persisted).
for (const { persisted, kind } of [
  { persisted: true, kind: "restaurada de la memoria del navegador (pageshow persisted: true)" },
  { persisted: false, kind: "con un pageshow sin memoria (persisted: false)" },
]) {
  for (const { state, reach } of [
    { state: "con el campo vacío", reach: async () => {} },
    {
      state: 'con "sol" ya escrito',
      reach: async (app: App) => {
        await type(app, "sol");
        await expectEntered(app, "sol", "CVC");
      },
    },
  ]) {
    test(`TC-094 — con el aviso a la vista ${state}, la página ${kind} queda como al abrir: sin aviso ni temporizador pendiente, y el siguiente aviso dura sus 5 s (C-010, C-012, D-017, A-002)`, async ({
      page,
    }) => {
      const app = await openAppPaused(page);
      await writeCasa(app);
      await watchNoticeTimers(page);
      await type(app, C_CEDILLA);
      await expectCleared(app, "typing c with cedilla");
      // The watch really sees the timer of the notice.
      expect(await pendingNoticeTimers(page), "timer of the notice before").toBe(1);
      await reach(app);
      await expectNoticeShown(app, "before the page is shown again");
      await page.clock.runFor(2000);

      await page.evaluate((fromMemory) => {
        window.dispatchEvent(new PageTransitionEvent("pageshow", { persisted: fromMemory }));
      }, persisted);

      await expectAsJustOpened(app, "right after pageshow");
      expect(await pendingNoticeTimers(page), "timers of the notice left").toBe(0);
      await watchNotice(page);
      await expectStaysAsJustOpened(app, "after pageshow");
      expect(await noticeChanges(page), "changes of the notice in those 6 s").toEqual([]);

      await app.field.focus();
      await writeCasa(app);
      await type(app, C_CEDILLA);
      await expectCleared(app, "a letter after pageshow");
      await page.clock.runFor(4999);
      await expectNoticeShown(app, "4999 ms after the new letter");
      await page.clock.runFor(1);
      await expectNoNotice(app);
    });
  }
}
