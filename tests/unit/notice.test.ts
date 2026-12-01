// Acceptance unit tests of F-006, steps P-1 and P-2 (TC-085 and the cases of applyInput;
// plan VS-004 §5.2). Written from the plan, before the code exists.
import { describe, expect, test } from "vitest";
import { applyInput, hasForeignLetter } from "../../src/inputFilter";

// Every special character is written with its code (L-009, L-018).
const GRAVE = "\u{0300}";
const ACUTE = "\u{0301}";
const CIRCUMFLEX = "\u{0302}";
const TILDE = "\u{0303}";
const DIAERESIS = "\u{0308}";
const CEDILLA_MARK = "\u{0327}";
const KEYCAP = "\u{20E3}";
const VS16 = "\u{FE0F}";
const DOT_REPH = "\u{0D4E}"; // prepend: a letter of another script
const ARABIC_NUMBER_SIGN = "\u{0600}"; // prepend: not a letter
const SMILE = "\u{1F600}";
const C_CEDILLA = "\u{00E7}";
const ARABIC_THREE = "\u{0663}";

// Each row is one single character (TC-085).
const ASKS_FOR_NOTICE: Array<[string, string]> = [
  ["c with cedilla", C_CEDILLA],
  ["capital C with cedilla", "\u{00C7}"],
  ["a grave", "\u{00E0}"],
  ["a circumflex", "\u{00E2}"],
  ["o diaeresis", "\u{00F6}"],
  ["sharp s", "\u{00DF}"],
  ["long s", "\u{017F}"],
  ["capital I with a dot", "\u{0130}"],
  ["dotless i", "\u{0131}"],
  ["greek alpha", "\u{03B1}"],
  ["greek capital omega", "\u{03A9}"],
  ["cyrillic zhe", "\u{0436}"],
  ["a Chinese character", "\u{4E2D}"],
  ["full width capital A", "\u{FF21}"],
  ["e grave in two pieces", `e${GRAVE}`],
  ["c with cedilla in two pieces", `c${CEDILLA_MARK}`],
  ["e circumflex in two pieces", `e${CIRCUMFLEX}`],
  ["a acute + a grave accent", `\u{00E1}${GRAVE}`],
  ["a with two accents", `a${ACUTE}${ACUTE}`],
  ["c with cedilla + keycap sign", `${C_CEDILLA}${KEYCAP}`],
  ["greek alpha + keycap sign", `\u{03B1}${KEYCAP}`],
  ["U+0D4E before an emoji", `${DOT_REPH}${SMILE}`],
  ["U+0D4E before a (DT-011 a)", `${DOT_REPH}a`],
  ["U+0D4E before a number key", `${DOT_REPH}1${VS16}${KEYCAP}`],
  ["the Spanish letter a + keycap sign", `a${KEYCAP}`],
];

// Do not get in, with no notice.
const SILENT: Array<[string, string]> = [
  ["arabic-indic three", ARABIC_THREE],
  ["devanagari three", "\u{0969}"],
  ["full width three", "\u{FF13}"],
  ["arabic-indic three + keycap sign", `${ARABIC_THREE}${KEYCAP}`],
  ["U+0600 before an emoji", `${ARABIC_NUMBER_SIGN}${SMILE}`],
  ["U+200B", "\u{200B}"],
  ["U+200D", "\u{200D}"],
  ["U+2060", "\u{2060}"],
  ["U+FEFF", "\u{FEFF}"],
  ["U+00AD", "\u{00AD}"],
  ["U+FE0F", VS16],
  ["a lone acute mark", ACUTE],
  ["a lone grave mark", GRAVE],
  ["a space + acute mark", ` ${ACUTE}`],
  ["1 + acute mark", `1${ACUTE}`],
  ["? + acute mark", `?${ACUTE}`],
  ["an emoji + acute mark", `${SMILE}${ACUTE}`],
];

const SPANISH_ONE_PIECE = [
  ..."\u{00E1}\u{00E9}\u{00ED}\u{00F3}\u{00FA}\u{00FC}\u{00F1}",
  ..."\u{00C1}\u{00C9}\u{00CD}\u{00D3}\u{00DA}\u{00DC}\u{00D1}",
];
const ALPHABET = "abcdefghijklmnopqrstuvwxyz";

// Get in, with no notice.
const GETS_IN: Array<[string, string]> = [
  ...SPANISH_ONE_PIECE.map((letter): [string, string] => [`the letter ${letter}`, letter]),
  ["a acute in two pieces", `a${ACUTE}`],
  ["n tilde in two pieces", `n${TILDE}`],
  ["u diaeresis in two pieces", `u${DIAERESIS}`],
  ...[...ALPHABET, ...ALPHABET.toUpperCase()].map((letter): [string, string] => [
    `the letter ${letter}`,
    letter,
  ]),
  ["the acute accent of the keyboard", "\u{00B4}"],
  ["the diaeresis of the keyboard", "\u{00A8}"],
  ["the grave accent of the keyboard", "`"],
  ["the circumflex of the keyboard", "^"],
  ["superscript two", "\u{00B2}"],
  ["one half", "\u{00BD}"],
  ["feminine ordinal", "\u{00AA}"],
  ["masculine ordinal", "\u{00BA}"],
  ["the number key 1", `1${VS16}${KEYCAP}`],
  ["a face", SMILE],
  ["a family", "\u{1F468}\u{200D}\u{1F469}\u{200D}\u{1F467}"],
  ["a flag", "\u{1F1E8}\u{1F1F4}"],
  ...[..."0123456789"].map((digit): [string, string] => [`the digit ${digit}`, digit]),
  ["a space", " "],
  ["a tab", "\t"],
  ["a line break", "\n"],
];

describe("TC-085 — hasForeignLetter, character by character (C-011, C-014, C-015, D-018)", () => {
  test.each(ASKS_FOR_NOTICE)("TC-085 — asks for the notice: %s", (_name, character) => {
    expect(hasForeignLetter(character)).toBe(true);
  });

  test.each(SILENT)("TC-085 — stays silent: %s", (_name, character) => {
    expect(hasForeignLetter(character)).toBe(false);
  });

  test.each(GETS_IN)("TC-085 — gets in with no notice: %s", (_name, character) => {
    expect(hasForeignLetter(character)).toBe(false);
  });

  test.each<[string, string, boolean]>([
    ["a mixed word with one foreign letter", `fa${C_CEDILLA}ade`, true],
    ["a mixed Spanish phrase with an emoji", `\u{00A1}Hola, 2026! ${SMILE}`, false],
    ["the empty text", "", false],
    ["a foreign letter after 150 Spanish ones", `${"a".repeat(150)}${C_CEDILLA}`, true],
    ["silent rejections together", `a${ARABIC_THREE}\u{200B} ${ACUTE}`, false],
  ])("TC-085 — in a text: %s", (_name, text, expected) => {
    expect(hasForeignLetter(text)).toBe(expected);
  });

  test("TC-085 — edge: half of a surrogate pair does not make it throw, and is not a letter", () => {
    expect(hasForeignLetter("\u{D800}")).toBe(false);
  });
});

const CLEARED = { text: "", cursor: 0, notice: true };
const a = (times: number) => "a".repeat(times);
// 150 characters, the foreign one is the number 130.
const LONG_PASTE = `${a(129)}${C_CEDILLA}${a(20)}`;

describe("TC-085 — applyInput: a letter of another language clears everything (C-011, C-012, A-001)", () => {
  test.each<[string, string, string, number]>([
    ["typed at the end", "casa", `casa${C_CEDILLA}`, 5],
    ["typed in the middle", "casa", `ca${C_CEDILLA}sa`, 3],
    ["typed at the start", "casa", `${C_CEDILLA}casa`, 1],
    ["typed in the empty field", "", C_CEDILLA, 1],
    ["pasted in the middle", "casa", `cafa${C_CEDILLA}adesa`, 8],
    ["U+0D4E before a (DT-011 a)", "casa", `casa${DOT_REPH}a`, 6],
    ["as character 101", a(100), `${a(100)}${C_CEDILLA}`, 101],
    ["pasted where only one character fits", a(99), `${a(99)}${C_CEDILLA}b`, 101],
    ["as number 130 of 150 pasted characters", "", LONG_PASTE, 150],
    ["pasted in a word in the empty field", "", `fa${C_CEDILLA}ade`, 6],
  ])("TC-085 — applyInput, %s: empty text, cursor 0 and notice", (_name, previous, next, cursor) => {
    expect([...LONG_PASTE]).toHaveLength(150);
    expect(applyInput(previous, next, cursor)).toStrictEqual(CLEARED);
  });
});

// These already pass before the code exists: they protect what must not change.
describe("TC-085 — control: applyInput stays silent, with no notice property (C-015, D-007, D-018)", () => {
  test.each<[string, string, string, number, string, number]>([
    ["an arabic-indic three", "a1", `a1${ARABIC_THREE}`, 3, "a1", 2],
    ["a lone grave mark after e (C-015)", "e", `e${GRAVE}`, 2, "e", 1],
    ["a space + acute mark (D-018)", "casa", `casa ${ACUTE}`, 6, "casa ", 5],
    ["character 101 (D-007)", a(100), `${a(100)}b`, 101, a(100), 100],
  ])("TC-085 — control: applyInput with %s", (_name, previous, next, cursor, text, left) => {
    expect(applyInput(previous, next, cursor)).toStrictEqual({ text, cursor: left });
  });
});
