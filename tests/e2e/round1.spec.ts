import { expect, test } from "@playwright/test";
import {
  type App,
  expectCleared,
  expectEntered,
  expectRejected,
  expectState,
  HISTORY_WAYS,
  openApp,
  paste,
  select,
  selectionOf,
  type,
} from "./field-helpers";

// Round 1 (F-001 TC-043 to TC-048; plan VS-001 §5.1 and §5.2; D-017, D-018).
// Combining marks, invisible characters, foreign letters and composed emojis are built
// from their codes (L-002, L-009): in the editor they cannot be told apart.

const cp = (...codes: number[]) => String.fromCodePoint(...codes);

const GRAVE = cp(0x0300);
const ACUTE = cp(0x0301);
const CEDILLA_MARK = cp(0x0327);
const KEYCAP = cp(0x20e3);
const VS16 = cp(0xfe0f);
const NO_BREAK_SPACE = cp(0x00a0);
const LONG_S = cp(0x017f);
const C_CEDILLA = cp(0x00e7);
const ARABIC_THREE = cp(0x0663);
const SMILE = cp(0x1f600);
const KEYCAP_ONE = "1" + VS16 + KEYCAP;

// ---------------------------------------------------------------------------
// TC-043: back navigation (CA-7, D-017)
// ---------------------------------------------------------------------------

async function leaveAndComeBack(app: App, leave: () => Promise<unknown>) {
  const home = app.page.url();
  await leave();
  await expect.poll(() => app.page.url()).not.toBe(home);
  await app.page.goBack();
  await expect(app.page).toHaveURL(home);
  await app.page.waitForLoadState("load");
  await expect(app.field).toBeVisible();
  // The browser restores form values some time after the page shows up. Without this
  // fixed wait, an early read would see the empty field and pass by mistake.
  await app.page.waitForTimeout(1000);
}

for (const [way, leave] of [
  ["abrir otra dirección", (app: App) => app.page.goto("about:blank")],
  [
    "navegar desde la propia página",
    (app: App) =>
      app.page.evaluate(() => {
        window.location.assign("about:blank");
      }),
  ],
] as const) {
  test(`TC-043 — volver con "atrás" (tras ${way}) deja el campo vacío y los 4 en 0 (CA-7, D-017, C-010)`, async ({
    page,
  }) => {
    const app = await openApp(page);
    await type(app, "casa 12");
    await expectState(app, "casa 12", "2/2/2/0");

    await leaveAndComeBack(app, () => leave(app));

    await expectState(app, "", "0/0/0/0");

    // The app still counts after coming back, with nothing left from before.
    await app.field.focus();
    await type(app, "sol");
    await expectState(app, "sol", "1/2/0/0", 3);
  });
}

// ---------------------------------------------------------------------------
// TC-044: undo and redo. Since VS-004 a foreign letter clears everything, so the cases
// after a rejection are now TC-095 in notice.spec.ts (plan VS-004 §7).
// ---------------------------------------------------------------------------

test("TC-044 — control: en este navegador de pruebas, deshacer y rehacer sí funcionan en un campo sin la app", async ({
  page,
}) => {
  for (const { way, run } of HISTORY_WAYS) {
    await page.setContent('<textarea data-testid="text-field"></textarea>');
    const app: App = { page, field: page.getByTestId("text-field"), dialogs: [] };
    await type(app, "ab");

    await run(app, "undo");
    expect(await app.field.inputValue(), `after undo ${way}`).not.toBe("ab");
    await run(app, "redo");
    await expect(app.field, `after redo ${way}`).toHaveValue("ab");
  }
});

// ---------------------------------------------------------------------------
// TC-045: keycap sign U+20E3 and "prepend" characters (CA-5, CA-10, C-011, C-015)
// ---------------------------------------------------------------------------

const KEYCAP_FORMS = [
  ["U+20E3", KEYCAP],
  ["U+FE0F + U+20E3", VS16 + KEYCAP],
];

// A letter of another language with the keycap sign is still that letter (F-006 §2).
for (const [name, foreign] of [
  ["c con cedilla", C_CEDILLA],
  ["alfa griega", cp(0x03b1)],
  ["zhe cirílica", cp(0x0436)],
  ["a grave en dos piezas", "a" + GRAVE],
]) {
  for (const [form, sign] of KEYCAP_FORMS) {
    test(`TC-045 — pegar ${name} + ${form} borra todo, en el campo vacío y tras "casa" (C-011, D-006)`, async ({
      page,
    }) => {
      const app = await openApp(page);
      await paste(app, foreign + sign);
      await expectCleared(app, "pasting in the empty field");

      await paste(app, "casa");
      await expectEntered(app, "casa", "CVCV");
      await paste(app, foreign + sign);
      await expectCleared(app, 'pasting after "casa"');
    });
  }
}

for (const [form, sign] of KEYCAP_FORMS) {
  test(`TC-045 — pegar tres de otro alfabeto + ${form} no entra, en el campo vacío ni tras "casa" (C-015)`, async ({
    page,
  }) => {
    const app = await openApp(page);
    await expectRejected(app, () => paste(app, ARABIC_THREE + sign), "pasting in the empty field");
    await expectState(app, "", "0/0/0/0", 0);

    await paste(app, "casa");
    await expectRejected(app, () => paste(app, ARABIC_THREE + sign), 'pasting after "casa"');
    await expectState(app, "casa", "2/2/0/0", 4);
  });
}

test('TC-045 — borde: "ab" pegado con una c con cedilla + U+20E3 en medio no deja entrar nada (C-011, D-006)', async ({
  page,
}) => {
  const app = await openApp(page);
  await paste(app, "a" + C_CEDILLA + KEYCAP + "b");
  await expectCleared(app, "pasting the mixed text");
});

test('TC-045 — con "c" escrita, pegar U+0327 + U+20E3 no la cambia (C-011, C-015)', async ({ page }) => {
  const app = await openApp(page);
  await type(app, "c");
  await expectRejected(app, () => paste(app, CEDILLA_MARK + KEYCAP), "pasting cedilla + keycap");
  await expectState(app, "c", "0/1/0/0", 1);
});

test('TC-045 — con "1" escrito, pegar U+20E3 solo no lo cambia: sigue 1 número (C-015)', async ({
  page,
}) => {
  const app = await openApp(page);
  await type(app, "1");
  await expectRejected(app, () => paste(app, KEYCAP), "pasting the keycap sign alone");
  await expectState(app, "1", "0/0/1/0", 1);
});

test("TC-045 — control: la tecla 1️⃣ sigue entrando como 1 otro (CA-10, C-015)", async ({ page }) => {
  const app = await openApp(page);
  await paste(app, KEYCAP_ONE);
  await expectState(app, KEYCAP_ONE, "0/0/0/1", KEYCAP_ONE.length);
});

// U+0D4E is a letter of another alphabet; U+0600 is not a letter.
test('TC-045 — pegar U+0D4E delante de un emoji tras "casa" borra todo (C-011, D-006)', async ({
  page,
}) => {
  const app = await openApp(page);
  await paste(app, "casa");
  await expectEntered(app, "casa", "CVCV");
  await paste(app, cp(0x0d4e) + SMILE);
  await expectCleared(app, "pasting U+0D4E before an emoji");
});

test("TC-045 — pegar U+0600 delante de un emoji: entra solo el emoji, sin aviso (C-015)", async ({
  page,
}) => {
  const app = await openApp(page);
  await paste(app, cp(0x0600) + SMILE);
  await expectState(app, SMILE, "0/0/0/1", SMILE.length);
});

test('TC-045 — con "1" escrito, pegar U+FE0F + U+20E3 no lo convierte en tecla: sigue 1 número (C-015)', async ({
  page,
}) => {
  const app = await openApp(page);
  await type(app, "1");
  await expectRejected(app, () => paste(app, VS16 + KEYCAP), "pasting U+FE0F + keycap sign");
  await expectState(app, "1", "0/0/1/0", 1);
});

test("TC-045 — pegar la tecla 1️⃣ con una tilde detrás: entra la tecla intacta, sin la tilde (D-018)", async ({
  page,
}) => {
  const app = await openApp(page);
  await paste(app, KEYCAP_ONE + ACUTE);
  await expectState(app, KEYCAP_ONE, "0/0/0/1", KEYCAP_ONE.length);
});

test("TC-049 — pegar un emoji con 2000 tildes detrás: entra solo el emoji (CA-11, D-018, A-001)", async ({
  page,
}) => {
  const app = await openApp(page);
  await paste(app, "casa");
  await paste(app, SMILE + ACUTE.repeat(2_000));
  await expectState(app, "casa" + SMILE, "2/2/0/1", 4 + SMILE.length);
});

// ---------------------------------------------------------------------------
// TC-046: long s, U+017F (CA-5, C-011, C-016)
// ---------------------------------------------------------------------------

test('TC-046 — con "casa", escribir la s larga (U+017F) borra todo (C-011, D-006)', async ({
  page,
}) => {
  const app = await openApp(page);
  await type(app, "casa");
  await type(app, LONG_S);
  await expectCleared(app, "typing the long s");
});

test('TC-046 — pegar "casa" escrita con s larga en el campo vacío no deja entrar nada (C-011, D-006)', async ({
  page,
}) => {
  const app = await openApp(page);
  await paste(app, "ca" + LONG_S + "a");
  await expectCleared(app, "pasting with a long s");
});

// ---------------------------------------------------------------------------
// TC-047: paste over a selection (CA-5, CA-36; plan §5.1 and §5.2)
// ---------------------------------------------------------------------------

async function pasteOverSelection(app: App, base: string, from: number, to: number, clip: string) {
  await paste(app, base);
  await select(app, from, to);
  expect(await selectionOf(app.field), "selection before pasting").toEqual([from, to]);
  await paste(app, clip);
}

for (const { name, base, from, to, clip } of [
  { name: '"casa", "as" ← "aç"', base: "casa", from: 1, to: 3, clip: "a" + C_CEDILLA },
  { name: '"casa" entera ← "caç"', base: "casa", from: 0, to: 4, clip: "ca" + C_CEDILLA },
  {
    name: "100 letras seleccionadas ← 10 iguales + letra ajena",
    base: "a".repeat(100),
    from: 0,
    to: 100,
    clip: "a".repeat(10) + C_CEDILLA,
  },
  { name: '"casa" entera ← "casa" + letra ajena', base: "casa", from: 0, to: 4, clip: "casa" + C_CEDILLA },
]) {
  test(`TC-047 — pegar sobre una selección: ${name} borra todo (C-011, D-006)`, async ({ page }) => {
    const app = await openApp(page);

    await pasteOverSelection(app, base, from, to, clip);

    await expectCleared(app, "pasting over a selection");
  });
}

test('TC-047 — pegar sobre una selección: "banana" entera ← "ban" + dígito ajeno → "ban", sin aviso (C-015)', async ({
  page,
}) => {
  const app = await openApp(page);

  await pasteOverSelection(app, "banana", 0, 6, "ban" + ARABIC_THREE);

  await expectState(app, "ban", "1/2/0/0", 3);
});

// ---------------------------------------------------------------------------
// TC-048: combining mark pasted on a blank (CA-11, C-015, D-018)
// ---------------------------------------------------------------------------

for (const [name, blank, mark] of [
  ["espacio + U+0300", " ", GRAVE],
  ["espacio + U+0327", " ", CEDILLA_MARK],
  ["espacio que no se parte + U+0300", NO_BREAK_SPACE, GRAVE],
  ["tabulación + U+0300", "\t", GRAVE],
  ["salto de línea + U+0300", "\n", GRAVE],
  ["espacio + 3 tildes", " ", GRAVE + GRAVE + CEDILLA_MARK],
]) {
  // After a tab or a line break the mark is a piece of its own, already rejected: controls.
  const label = blank === " " || blank === NO_BREAK_SPACE ? "" : "control: ";
  test(`TC-048 — ${label}con "casa", pegar ${name}: entra el blanco y la tilde no (CA-11, D-018)`, async ({
    page,
  }) => {
    const app = await openApp(page);
    await paste(app, "casa");

    await paste(app, blank + mark);

    await expectState(app, "casa" + blank, "2/2/0/0", 5);
  });
}
