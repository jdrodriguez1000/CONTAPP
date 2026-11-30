import { expect, test } from "vitest";
import { findPending, isEmoji, paintPieces } from "./coloredText";
import { classifyCharacters } from "./counting";

// Emojis and marks are built from their codes: an editor does not show them apart (L-002).
const GRINNING_FACE = "\u{1F600}";
const EMOJI_SELECTOR = "\u{FE0F}";
const ACUTE = "\u{0301}";

test("P-2: classifyCharacters gives each character its group, and none to a space", () => {
  const entries = classifyCharacters("A 1?");

  expect(entries).toEqual([
    { text: "A", group: "vowel" },
    { text: " ", group: null },
    { text: "1", group: "digit" },
    { text: "?", group: "other" },
  ]);
});

test("P-2: classifyCharacters keeps a two-piece letter as it arrives", () => {
  const entries = classifyCharacters(`A${ACUTE}`);

  expect(entries).toEqual([{ text: `A${ACUTE}`, group: "vowel" }]);
});

test.each([
  { name: "a vowel", text: "a", paint: "char--vowel" },
  { name: "a consonant", text: "b", paint: "char--consonant" },
  { name: "a digit", text: "7", paint: "char--digit" },
  { name: "a sign", text: "!", paint: "char--other" },
  { name: "an emoji", text: GRINNING_FACE, paint: "char--emoji" },
  { name: "a space", text: " ", paint: null },
])("P-2: paintPieces paints $name as $paint", ({ text, paint }) => {
  const pieces = paintPieces(text);

  expect(pieces).toEqual([{ text, paint }]);
});

test.each([
  { name: "the same text", accepted: "casa", field: "casa", expected: undefined },
  { name: "only a lost letter", accepted: "casa", field: "cas", expected: undefined },
  { name: "only a lost letter in the middle", accepted: "casa", field: "caa", expected: undefined },
  { name: "only a lost mark", accepted: `a${ACUTE}`, field: "a", expected: undefined },
  { name: "a new letter", accepted: "ping", field: "pingu", expected: { start: 4, end: 5 } },
  { name: "a new mark", accepted: "a", field: `a${ACUTE}`, expected: { start: 0, end: 2 } },
])("P-4: findPending with $name", ({ accepted, field, expected }) => {
  const pending = findPending(accepted, field);

  expect(pending).toEqual(expected);
});

test("P-4: paintPieces leaves the pending part as one piece with no color", () => {
  const pieces = paintPieces("la ni", { start: 3, end: 5 });

  expect(pieces).toEqual([
    { text: "l", paint: "char--consonant" },
    { text: "a", paint: "char--vowel" },
    { text: " ", paint: null },
    { text: "ni", paint: null },
  ]);
});

test.each([
  { name: "a face", character: GRINNING_FACE, expected: true },
  { name: "a sign with the emoji selector", character: `\u{00A9}${EMOJI_SELECTOR}`, expected: true },
  { name: "the same sign alone", character: "\u{00A9}", expected: false },
  { name: "a digit", character: "1", expected: false },
])("P-2: isEmoji is $expected for $name", ({ character, expected }) => {
  const result = isEmoji(character);

  expect(result).toBe(expected);
});
