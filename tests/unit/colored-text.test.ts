// Acceptance unit tests of F-004, step P-2: the group of each character (TC-065 to TC-071).
// Written from the plan VS-003 §5.2 and F-004 §7, before the code exists.
import { describe, expect, test } from "vitest";
import { isEmoji, paintPieces, type PaintedPiece } from "../../src/coloredText";
import { classifyCharacters, countCharacters, type ClassifiedCharacter } from "../../src/counting";
import { textLength } from "../../src/inputFilter";

// Marks, invisible characters, emojis made of parts and foreign letters are written
// with their codes: in an editor they cannot be told apart (L-002, L-009, L-018).
const ACUTE = "\u{0301}";
const DIAERESIS = "\u{0308}";
const TILDE = "\u{0303}";
const VS16 = "\u{FE0F}"; // emoji selector
const KEYCAP = "\u{20E3}";
const ARABIC_NUMBER_SIGN = "\u{0600}"; // a "prepend" character
const SMILE = "\u{1F600}";
const FAMILY = "\u{1F468}\u{200D}\u{1F469}\u{200D}\u{1F467}";
const FLAG = "\u{1F1E8}\u{1F1F4}";
const KEY_ONE = `1${VS16}${KEYCAP}`;
const COPYRIGHT = "\u{00A9}";
const REGISTERED = "\u{00AE}";
const TRADE_MARK = "\u{2122}";
const EMOJI_SIGNS = `${COPYRIGHT}${VS16}${REGISTERED}${VS16}${TRADE_MARK}${VS16}`;
const PHRASE = `¡Hola, 2026! ${SMILE}`;
const RARE = "\u{00B2}\u{00BD}\u{00AA}\u{00BA}\u{00B4}"; // ² ½ ª º ´

// Notation of plan §3: V vowel, C consonant, N number, O other, E emoji, _ no color.
const LETTERS: Record<string, string> = {
  "char--vowel": "V",
  "char--consonant": "C",
  "char--digit": "N",
  "char--other": "O",
  "char--emoji": "E",
};

function notation(pieces: PaintedPiece[]) {
  return pieces
    .map((piece: PaintedPiece) => (piece.paint === null ? "_" : (LETTERS[piece.paint] ?? "?")))
    .join("");
}

const joined = (pieces: Array<{ text: string }>) => pieces.map((piece) => piece.text).join("");

// One character as a person sees it (plan §5.2).
const segmenter = new Intl.Segmenter("es-CO", { granularity: "grapheme" });
const graphemes = (text: string) => Array.from(segmenter.segment(text), (part) => part.segment);

// Counts are written as "vowel/consonant/digit/other".
function countsOf(text: string) {
  const counts = countCharacters(text);
  return `${counts.vowel}/${counts.consonant}/${counts.digit}/${counts.other}`;
}

// The whole contract of one text: one piece per character, nothing lost or changed,
// and the expected color of each one.
function expectPainted(text: string, expected: string) {
  const pieces = paintPieces(text);
  expect(notation(pieces), `colors of ${JSON.stringify(text)}`).toBe(expected);
  expect(pieces.map((piece: PaintedPiece) => piece.text)).toEqual(graphemes(text));
  expect(joined(pieces)).toBe(text);
}

describe('TC-065 — "¡Hola, 2026! 😀", character by character (C-001, C-006, C-007, C-008)', () => {
  test("TC-065 — paintPieces: 14 pieces, each one with its color, the emoji with its own", () => {
    const pieces = paintPieces(PHRASE);

    expect(pieces).toHaveLength(14);
    expectPainted(PHRASE, "OCVCVO_NNNNO_E");
  });

  test("TC-065 — classifyCharacters: the group of each character; the blanks have none", () => {
    expect(classifyCharacters(PHRASE)).toEqual([
      { text: "¡", group: "other" },
      { text: "H", group: "consonant" },
      { text: "o", group: "vowel" },
      { text: "l", group: "consonant" },
      { text: "a", group: "vowel" },
      { text: ",", group: "other" },
      { text: " ", group: null },
      { text: "2", group: "digit" },
      { text: "0", group: "digit" },
      { text: "2", group: "digit" },
      { text: "6", group: "digit" },
      { text: "!", group: "other" },
      { text: " ", group: null },
      { text: SMILE, group: "other" },
    ]);
  });
});

describe("TC-067 — accented vowels, ü and capitals (C-001, C-005)", () => {
  test.each([
    ["pingüino", "CVCCVVCV"],
    ["canción", "CVCCVVC"],
    ["ÁRBOL", "VCCVC"],
    ["árbol", "VCCVC"],
    ["ANA", "VCV"],
    ["ana", "VCV"],
  ])("TC-067 — %s is %s", (text, expected) => {
    expectPainted(text, expected);
  });
});

describe("TC-068 — ñ, y and each letter of ch, ll, rr are consonants (C-002, C-003, C-004)", () => {
  test.each([
    ["Ñandú", "CVCCV"],
    ["niño", "CVCV"],
    ["y", "C"],
    ["rey", "CVC"],
    ["Yo", "CV"],
    ["chorro", "CCVCCV"],
    ["llave", "CCVCV"],
  ])("TC-068 — %s is %s", (text, expected) => {
    expectPainted(text, expected);
  });
});

describe("TC-069 — numbers, signs and emojis (C-006, C-007)", () => {
  test.each([
    ["2026", "2026", "NNNN"],
    ["a1b2", "a1b2", "VNCN"],
    ["every digit", "0123456789", "NNNNNNNNNN"],
    ["¿?¡!,.@#", "¿?¡!,.@#", "OOOOOOOO"],
    ["©®™ without the emoji selector", `${COPYRIGHT}${REGISTERED}${TRADE_MARK}`, "OOO"],
    ["a family is one single piece", FAMILY, "E"],
    ["a flag is one single piece", FLAG, "E"],
    ["©®™ with the emoji selector", EMOJI_SIGNS, "EEE"],
  ])("TC-069 — %s", (_name, text, expected) => {
    expectPainted(text, expected);
  });

  test.each([
    ["a family", FAMILY, "0/0/0/1"],
    ["a flag", FLAG, "0/0/0/1"],
    ["©®™ with the emoji selector", EMOJI_SIGNS, "0/0/0/3"],
  ])("TC-069 — %s adds 1 to Others for each emoji, the same in the list", (_name, text, counts) => {
    expect(countsOf(text)).toBe(counts);
    expect(classifyCharacters(text).map((entry: ClassifiedCharacter) => entry.group)).toEqual(
      graphemes(text).map(() => "other"),
    );
  });

  test.each([
    ["a face", SMILE],
    ["a family", FAMILY],
    ["a flag", FLAG],
    ["the number key 1", KEY_ONE],
    ["the number key 1 without the selector (U+20E3 alone)", `1${KEYCAP}`],
    ["the number sign key", `#${VS16}${KEYCAP}`],
    ["© with the selector", COPYRIGHT + VS16],
    ["® with the selector", REGISTERED + VS16],
    ["™ with the selector", TRADE_MARK + VS16],
    ["a thumb with skin tone", "\u{1F44D}\u{1F3FD}"],
    ["a single regional indicator", "\u{1F1E8}"],
    ["an emoji below U+1F000 (watch, U+231A)", "\u{231A}"],
  ])("TC-069 — isEmoji is true for %s", (_name, character) => {
    expect(isEmoji(character)).toBe(true);
  });

  // ❤ and ☺ without selector are not tested on purpose: edge that waits (F-004 §8).
  test.each([
    COPYRIGHT,
    REGISTERED,
    TRADE_MARK,
    "#",
    "*",
    ..."0123456789",
    "a",
    "ñ",
    "¡",
    "?",
    "\u{00B2}",
    "\u{00BD}",
    "\u{00B4}",
  ])("TC-069 — isEmoji is false for %s", (character) => {
    expect(isEmoji(character)).toBe(false);
  });
});

describe("TC-070 — blanks have no color and are not counted (C-008, C-012)", () => {
  test('TC-070 — "  la  casa  " is __CV__CVCV__ and counts 3/3/0/0', () => {
    expectPainted("  la  casa  ", "__CV__CVCV__");
    expect(countsOf("  la  casa  ")).toBe("3/3/0/0");
  });

  test("TC-070 — a tab and a line break have no color", () => {
    expectPainted("a\tb\nc", "V_C_C");
    expect(countsOf("a\tb\nc")).toBe("1/2/0/0");
  });

  test.each([
    ["a no-break space", "a\u{00A0}b"],
    ["an em space", "a\u{2003}b"],
    ["a two-code line break (CR LF), one single character", "a\r\nb"],
  ])("TC-070 — edge: %s has no color either (C-015)", (_name, text) => {
    expectPainted(text, "V_C");
    expect(classifyCharacters(text).map((entry: ClassifiedCharacter) => entry.group)).toEqual([
      "vowel",
      null,
      "consonant",
    ]);
  });

  test('TC-070 — the empty text "" gives no pieces and no entries', () => {
    expect(paintPieces("")).toEqual([]);
    expect(classifyCharacters("")).toEqual([]);
    expect(countsOf("")).toBe("0/0/0/0");
  });

  test('TC-070 — only spaces "   " is ___ and counts 0/0/0/0', () => {
    expectPainted("   ", "___");
    expect(classifyCharacters("   ").map((entry: ClassifiedCharacter) => entry.group)).toEqual([
      null,
      null,
      null,
    ]);
    expect(countsOf("   ")).toBe("0/0/0/0");
  });
});

describe("TC-071 — letters in two pieces and rare characters (C-014, C-015)", () => {
  // The text is classified as it arrives: the piece keeps its two codes (plan §5.2).
  test.each([
    ["a + accent apart", `a${ACUTE}`, "V", "vowel"],
    ["A + accent apart", `A${ACUTE}`, "V", "vowel"],
    ["u + diaeresis apart", `u${DIAERESIS}`, "V", "vowel"],
    ["n + tilde apart", `n${TILDE}`, "C", "consonant"],
    ["N + tilde apart", `N${TILDE}`, "C", "consonant"],
  ])("TC-071 — %s is one single character, not normalized", (_name, text, expected, group) => {
    expect(text).toHaveLength(2);
    expect(paintPieces(text)).toHaveLength(1);
    expectPainted(text, expected);
    expect(classifyCharacters(text)).toEqual([{ text, group }]);
  });

  test("TC-071 — ² ½ ª º ´ are others, drawn as letters", () => {
    expectPainted(RARE, "OOOOO");
    expect(countsOf(RARE)).toBe("0/0/0/5");
  });

  test("TC-071 — 1️⃣ is one other: it keeps its emoji colors and adds 1 to Others, not to Numbers", () => {
    expectPainted(KEY_ONE, "E");
    expect(classifyCharacters(KEY_ONE)).toEqual([{ text: KEY_ONE, group: "other" }]);
    expect(countsOf(KEY_ONE)).toBe("0/0/0/1");
  });
});

// TC-066: the texts of TC-065 to TC-073 and of DT-010, with the counts the spec gives.
// "façade" (TC-072) is not here: the ç never gets into the field and its group is not
// defined, so what is left, "faade", is the text of that case. Same for "٣" (TC-071).
const MIXED_100 =
  "casa 12 ¡!".repeat(9) + `${"N"}and\u{00FA} ${SMILE}${FAMILY}9.`;

const COHERENCE: Array<[string, string, string]> = [
  ["TC-065 phrase", PHRASE, "2/2/4/4"],
  ["TC-067 pingüino", "pingüino", "4/4/0/0"],
  ["TC-067 canción", "canción", "3/4/0/0"],
  ["TC-067 ÁRBOL", "ÁRBOL", "2/3/0/0"],
  ["TC-067 árbol", "árbol", "2/3/0/0"],
  ["TC-067 ANA", "ANA", "2/1/0/0"],
  ["TC-067 ana", "ana", "2/1/0/0"],
  ["TC-067 pingüino with the ü in two pieces", `pingu${DIAERESIS}ino`, "4/4/0/0"],
  ["TC-068 Ñandú", "Ñandú", "2/3/0/0"],
  ["TC-068 Ñandú with the Ñ in two pieces", `N${TILDE}andú`, "2/3/0/0"],
  ["TC-068 niño", "niño", "2/2/0/0"],
  ["TC-068 y", "y", "0/1/0/0"],
  ["TC-068 rey", "rey", "1/2/0/0"],
  ["TC-068 Yo", "Yo", "1/1/0/0"],
  ["TC-068 chorro", "chorro", "2/4/0/0"],
  ["TC-068 llave", "llave", "2/3/0/0"],
  ["TC-069 2026", "2026", "0/0/4/0"],
  ["TC-069 a1b2", "a1b2", "1/1/2/0"],
  ["TC-069 signs", "¿?¡!,.@#", "0/0/0/8"],
  ["TC-069 ©®™", `${COPYRIGHT}${REGISTERED}${TRADE_MARK}`, "0/0/0/3"],
  ["TC-069 family", FAMILY, "0/0/0/1"],
  ["TC-069 flag", FLAG, "0/0/0/1"],
  ["TC-069 ©®™ with selector", EMOJI_SIGNS, "0/0/0/3"],
  ["TC-070 spaces", "  la  casa  ", "3/3/0/0"],
  ["TC-070 tab and line break", "a\tb\nc", "1/2/0/0"],
  ["TC-070 empty", "", "0/0/0/0"],
  ["TC-070 only spaces", "   ", "0/0/0/0"],
  ["TC-071 á in two pieces", `a${ACUTE}`, "1/0/0/0"],
  ["TC-071 ñ in two pieces", `n${TILDE}`, "0/1/0/0"],
  ["TC-071 rare characters", RARE, "0/0/0/5"],
  ["TC-071 number key", KEY_ONE, "0/0/0/1"],
  ["TC-071 two-piece letters inside a word", `Ma${ACUTE}ma${ACUTE}`, "2/2/0/0"],
  ["TC-072 casa", "casa", "2/2/0/0"],
  ["TC-072 faade", "faade", "3/2/0/0"],
  ["TC-073 100 mixed characters", MIXED_100, "20/21/19/21"],
  ["DT-010 Prepend + digit", `${ARABIC_NUMBER_SIGN}1`, "0/0/0/1"],
  ["DT-010 Prepend + space", `${ARABIC_NUMBER_SIGN} `, "0/0/0/1"],
  ["DT-010 space + accent", ` ${ACUTE}`, "0/0/0/1"],
  ["DT-010 line break", "la\ncasa", "3/3/0/0"],
];

const GROUPS = ["vowel", "consonant", "digit", "other"] as const;
const ONLY_WHITE_SPACE = /^\p{White_Space}+$/u;

describe("TC-066 — control: the count of each text is the one of the spec", () => {
  test.each(COHERENCE)("TC-066 — count of %s", (_name, text, counts) => {
    expect(countsOf(text)).toBe(counts);
  });

  test("TC-066 — control: the text of TC-073 has exactly 100 characters (A-001)", () => {
    expect(graphemes(MIXED_100)).toHaveLength(100);
    expect(textLength(MIXED_100)).toBe(100);
  });
});

describe("TC-066 — each group has exactly the characters its card counts (C-001 to C-008)", () => {
  test.each(COHERENCE)("TC-066 — classifyCharacters of %s", (_name, text) => {
    const entries = classifyCharacters(text);
    const counts = countCharacters(text);

    // One entry per character, of the text as it arrives.
    expect(entries.map((entry: ClassifiedCharacter) => entry.text)).toEqual(graphemes(text));
    expect(joined(entries)).toBe(text);

    // (1) Each group adds up to its count.
    for (const group of GROUPS) {
      expect(
        entries.filter((entry: ClassifiedCharacter) => entry.group === group),
        `entries of ${group}`,
      ).toHaveLength(counts[group]);
    }

    // (2) Only what is just blank has no group.
    for (const entry of entries) {
      expect(entry.group === null, `no group for ${JSON.stringify(entry.text)}`).toBe(
        ONLY_WHITE_SPACE.test(entry.text),
      );
    }
  });

  test.each(COHERENCE)("TC-066 — paintPieces of %s", (_name, text) => {
    const pieces = paintPieces(text);
    const counts = countCharacters(text);
    const painted = (...classes: string[]) =>
      pieces.filter((piece: PaintedPiece) => classes.includes(piece.paint ?? "")).length;

    // (3) The colors add up to the cards; the emojis are in Others.
    expect(painted("char--vowel"), "vowels").toBe(counts.vowel);
    expect(painted("char--consonant"), "consonants").toBe(counts.consonant);
    expect(painted("char--digit"), "numbers").toBe(counts.digit);
    expect(painted("char--other", "char--emoji"), "others and emojis").toBe(counts.other);

    // (4) The pieces together are exactly the text.
    expect(joined(pieces)).toBe(text);
    expect(pieces.map((piece: PaintedPiece) => piece.text)).toEqual(graphemes(text));
  });

  test("TC-066 — text that looks like markup stays as plain characters", () => {
    const text = "<b>a</b> &";

    expectPainted(text, "OCOVOOCO_O");
    expect(countsOf(text)).toBe("1/2/0/6");
  });
});
