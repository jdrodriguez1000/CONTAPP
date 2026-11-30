// Acceptance unit tests of F-004, step P-4: the part that is still being composed
// (TC-083). Written from the plan VS-003 §5.2, before the code exists. showColoredText
// needs a page: it is checked in tests/e2e/colored-text.spec.ts.
import { describe, expect, test } from "vitest";
import { findPending, paintPieces, type PaintedPiece, type TextRange } from "../../src/coloredText";

// Marks and emojis are written with their codes (L-002, L-009, L-018).
const ACUTE = "\u{0301}";
const TILDE = "\u{0303}";
const DIAERESIS_ALONE = "\u{00A8}"; // the accent that waits for its letter
const C_CEDILLA = "\u{00E7}";
const SMILE = "\u{1F600}";
const BEAMING = "\u{1F601}"; // shares its first code unit with SMILE
const FAMILY_OF_TWO = "\u{1F468}\u{200D}\u{1F469}";
const FAMILY = `${FAMILY_OF_TWO}\u{200D}\u{1F467}`;

describe("TC-083 — findPending: the part of the field that is not in the accepted text (C-001, C-014)", () => {
  test.each([
    ["the same text", "ping", "ping"],
    ["two empty texts", "", ""],
    ["the same text with an emoji", `a${SMILE}`, `a${SMILE}`],
  ])("TC-083 — %s: nothing pending", (_name, accepted, field) => {
    expect(findPending(accepted, field)).toBeUndefined();
  });

  test.each<[string, string, string, TextRange]>([
    // The three examples of the plan.
    ["a letter at the end", "ping", "pingu", { start: 4, end: 5 }],
    ["a letter in the middle", "pingino", "pinguino", { start: 4, end: 5 }],
    ["an accent apart does not split its letter", "a", `a${ACUTE}`, { start: 0, end: 2 }],
    // Limits.
    ["the first letter of an empty field", "", "u", { start: 0, end: 1 }],
    ["a letter at the start", "ing", "ping", { start: 0, end: 1 }],
    ["an accent that waits", "ping", `ping${DIAERESIS_ALONE}`, { start: 4, end: 5 }],
    ["a letter that takes the place of another", "casa", `ca${DIAERESIS_ALONE}a`, { start: 2, end: 3 }],
    ["the whole text replaced", "ab", "xyz", { start: 0, end: 3 }],
    ["two letters being composed", "la ", "la ni", { start: 3, end: 5 }],
    ["a letter of another language", "casa", `casa${C_CEDILLA}`, { start: 4, end: 5 }],
    ["the 101st character", "a".repeat(100), `${"a".repeat(100)}u`, { start: 100, end: 101 }],
    // Never half of a character.
    ["a tilde apart in the middle", "nino", `nin${TILDE}o`, { start: 2, end: 4 }],
    ["an emoji at the end", "a", `a${SMILE}`, { start: 1, end: 3 }],
    ["an emoji changed for one that starts the same", `a${SMILE}`, `a${BEAMING}`, { start: 1, end: 3 }],
    ["an emoji that grows by a part", FAMILY_OF_TWO, FAMILY, { start: 0, end: FAMILY.length }],
    ["the base changes and the accent stays", `e${ACUTE}`, `a${ACUTE}`, { start: 0, end: 2 }],
  ])("TC-083 — %s", (_name, accepted, field, expected) => {
    expect(findPending(accepted, field)).toEqual(expected);
  });

  // With equal letters side by side more than one answer is right: what matters is that the
  // start and the end do not cross each other.
  test.each([
    ["one more equal letter at the end", "aa", "aaa"],
    ["one more equal letter in the middle", "llama", "lllama"],
  ])("TC-083 — %s: exactly one letter is pending", (_name, accepted, field) => {
    const pending = findPending(accepted, field);

    expect(pending).toBeDefined();
    const { start, end } = pending as TextRange;
    expect(end - start).toBe(1);
    expect(field.slice(0, start) + field.slice(end)).toBe(accepted);
  });

  // The plan does not say what comes back when something was only deleted. What it does
  // say: a range always has start < end (§5.2), and nothing throws.
  test.each([
    ["the last letter deleted", "casa", "cas"],
    ["everything deleted", "casa", ""],
  ])("TC-083 — %s: no range, or a range that is not empty", (_name, accepted, field) => {
    const pending = findPending(accepted, field);

    if (pending !== undefined) {
      expect(pending.start).toBeLessThan(pending.end);
      expect(pending.start).toBeGreaterThanOrEqual(0);
      expect(pending.end).toBeLessThanOrEqual(field.length);
    }
  });
});

// Notation of plan §3: V vowel, C consonant, N number, O other, E emoji, _ no color.
const LETTERS: Record<string, string> = {
  "char--vowel": "V",
  "char--consonant": "C",
  "char--digit": "N",
  "char--other": "O",
  "char--emoji": "E",
};

const notation = (pieces: PaintedPiece[]) =>
  pieces.map((piece) => (piece.paint === null ? "_" : (LETTERS[piece.paint] ?? "?"))).join("");

describe("TC-083 — paintPieces with the pending part: one piece with no color (CA-33)", () => {
  test.each<[string, string, TextRange, string, string[]]>([
    ["the u of ping + u", "pingu", { start: 4, end: 5 }, "CVCC_", ["p", "i", "n", "g", "u"]],
    ["the ü before it enters", "pingü", { start: 4, end: 5 }, "CVCC_", ["p", "i", "n", "g", "ü"]],
    [
      "an accent that waits",
      `ping${DIAERESIS_ALONE}`,
      { start: 4, end: 5 },
      "CVCC_",
      ["p", "i", "n", "g", DIAERESIS_ALONE],
    ],
    [
      "a letter in the middle",
      "pinguino",
      { start: 4, end: 5 },
      "CVCC_VCV",
      ["p", "i", "n", "g", "u", "i", "n", "o"],
    ],
    ["two letters: ONE piece", "la ni", { start: 3, end: 5 }, "CV__", ["l", "a", " ", "ni"]],
    ["the whole field", "u", { start: 0, end: 1 }, "_", ["u"]],
    ["the first letter of a word", "ola", { start: 0, end: 1 }, "_CV", ["o", "l", "a"]],
    ["á in two pieces", `pa${ACUTE}`, { start: 1, end: 3 }, "C_", ["p", `a${ACUTE}`]],
    ["an emoji", `a${SMILE}1`, { start: 1, end: 3 }, "V_N", ["a", SMILE, "1"]],
    ["after a space", "1 u!", { start: 2, end: 3 }, "N__O", ["1", " ", "u", "!"]],
  ])("TC-083 — %s", (_name, text, pending, painted, texts) => {
    const pieces = paintPieces(text, pending);

    expect(notation(pieces)).toBe(painted);
    expect(pieces.map((piece) => piece.text)).toEqual(texts);
    expect(pieces.map((piece) => piece.text).join("")).toBe(text);
  });

  test.each([
    ["a letter at the end", "ping", "pingu", "CVCC_"],
    ["a letter in the middle", "pingino", "pinguino", "CVCC_VCV"],
    ["an accent apart", "pa", `pa${ACUTE}`, "C_"],
    ["an emoji changed", `a${SMILE}`, `a${BEAMING}`, "V_"],
  ])("TC-083 — findPending and paintPieces together: %s", (_name, accepted, field, painted) => {
    const pieces = paintPieces(field, findPending(accepted, field));

    expect(notation(pieces)).toBe(painted);
    expect(pieces.map((piece) => piece.text).join("")).toBe(field);
  });

  test("TC-083 — control: when the composition ends there is nothing pending and the ü is a vowel", () => {
    expect(notation(paintPieces("pingü"))).toBe("CVCCV");
    expect(notation(paintPieces("pingü", undefined))).toBe("CVCCV");
  });
});
