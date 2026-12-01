import { test, expect, type Page } from "@playwright/test";
import {
  compose,
  expectColoredLetters,
  expectPainted,
  recordChanges,
  recordedChanges,
} from "./color-helpers";
import {
  CASA_WRITTEN,
  expectCleared,
  expectColorsOfTheText,
  expectEntered,
  expectNoNotice,
  expectRejected,
  expectState,
  HISTORY_WAYS,
  openApp,
  paste,
  select,
  selectionOf,
  type,
  written,
  type App,
  type History,
} from "./field-helpers";

// F-006: a letter of another language clears everything (plan VS-004 P-2 and P-3, lot 1).
// The notice for the child is not checked yet: it comes with P-4. Counts are written as
// "vowel/consonant/digit/other"; painted text, as in color-helpers.ts.
// Special characters are written with their codes (L-009, L-018).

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
// ---------------------------------------------------------------------------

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
      test(`TC-095 — ${how}, y deshacer/rehacer ${way} (${times}): nunca entra la letra ajena ni se repite texto (C-011, C-017)`, async ({
        page,
      }) => {
        const app = await openApp(page);
        await enter(app);
        await expectCleared(app, how);
        await recordChanges(page);

        for (const [step, action] of actions.entries()) {
          await run(app, action);
          await expectColorsOfTheText(app, allowed, `${action} (step ${step + 1})`);
        }
      });
    }
  }
}
