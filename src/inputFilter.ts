export const MAX_TEXT_LENGTH = 100; // A-001

export type InputResult = { text: string; cursor: number; notice?: true };

// The only two free passes, and they are exact (L-023). A number key is just these pieces:
const NUMBER_KEY = /^[0-9#*]\u{FE0F}?\u{20E3}/u;
// An emoji starts at a pictograph or at a flag letter.
const EMOJI_START = /\p{Extended_Pictographic}|\p{Regional_Indicator}/u;
// Not part of an emoji: letters and combining marks (U+20E3 too). U+FE0F is its own piece.
const STUCK_TO_EMOJI = /(?![\u{FE00}-\u{FE0F}]|\p{Extended_Pictographic})[\p{L}\p{M}]/gu;
// Format characters, controls (but tab and line breaks) and variation selectors.
const INVISIBLE = /(?![\t\n\r])(?:\p{Cc}|\p{Cf}|[\u{FE00}-\u{FE0F}])/gu;
const LETTER = /\p{L}/u;
// One letter and nothing else: a Spanish letter with an extra mark is a foreign one (C-011).
// Capitals are listed one by one: ignoring case would also let in the long s (it folds to "s").
const SPANISH_LETTER = /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜªº]$/u;
const STARTS_WITH_MARK = /^\p{M}/u;
const MARKS = /\p{M}/gu;
const FOREIGN_DIGIT = /(?![0-9])\p{Nd}/u; // C-015

// A grapheme is one character as a person sees it: a whole family emoji is one.
const segmenter = new Intl.Segmenter("es-CO", { granularity: "grapheme" });

function splitGraphemes(text: string): string[] {
  return Array.from(segmenter.segment(text), ({ segment }) => segment);
}

// Spaces, tabs and line breaks do take a place; an emoji takes 1.
export function textLength(text: string): number {
  return splitGraphemes(text.normalize("NFC")).length;
}

// A letter of another language: a letter that is not exactly a Spanish one (C-011).
function isForeignLetter(character: string): boolean {
  return LETTER.test(character) && !SPANISH_LETTER.test(character);
}

// A letter gets in only if it is exactly a Spanish one. On anything else, the combining
// marks are dropped and the base stays (D-018).
function keepAllowed(character: string): string {
  if (isForeignLetter(character)) return "";
  if (LETTER.test(character)) return character;
  if (STARTS_WITH_MARK.test(character) || FOREIGN_DIGIT.test(character)) return "";
  return character.replace(MARKS, "");
}

function removeInvisibles(text: string): string {
  // NFC again: without the invisible, a letter and its mark can join (C-014).
  return text.replace(INVISIBLE, "").normalize("NFC");
}

// The two parts of one character: the one judged as text, and a number key or an emoji,
// which passes whole.
function splitCharacter(grapheme: string): { judged: string; freePass: string } {
  const numberKey = NUMBER_KEY.exec(grapheme);
  if (numberKey) return { judged: "", freePass: numberKey[0] };
  const emojiAt = grapheme.search(EMOJI_START);
  if (emojiAt === -1) return { judged: grapheme, freePass: "" };
  // What was glued before the emoji (a "prepend" character) is checked on its own.
  const emoji = grapheme.slice(emojiAt).replace(STUCK_TO_EMOJI, "");
  return { judged: grapheme.slice(0, emojiAt), freePass: emoji };
}

// What gets in from one character: all of it, a clean version or nothing ("").
function filterGrapheme(grapheme: string): string {
  const { judged, freePass } = splitCharacter(grapheme);
  return keepAllowed(removeInvisibles(judged)) + freePass;
}

// True if any character brings a letter of another language: it asks for the notice (D-006).
export function hasForeignLetter(text: string): boolean {
  return splitGraphemes(text.normalize("NFC")).some((grapheme) =>
    isForeignLetter(removeInvisibles(splitCharacter(grapheme).judged)),
  );
}

// Where the new part starts: what did not change before the cursor, moved back to the
// edge of a whole character of the previous text (never half an emoji).
function findNewStart(previousText: string, nextText: string, cursor: number): number {
  const lengthAfter = nextText.length - cursor;
  const limit = Math.min(cursor, previousText.length - lengthAfter);
  let start = 0;
  for (const { segment } of segmenter.segment(previousText)) {
    const end = start + segment.length;
    if (end > limit || nextText.slice(start, end) !== segment) break;
    start = end;
  }
  return start;
}

// The beginning of the new characters that fits between `before` and `after` (D-007).
function takeWhileItFits(characters: string[], before: string, after: string): string {
  let taken = "";
  for (const character of characters) {
    if (textLength(before + taken + character + after) > MAX_TEXT_LENGTH) break;
    taken += character;
  }
  return taken;
}

// Only what was just typed or pasted is filtered; the rest was already accepted.
export function applyInput(previousText: string, nextText: string, cursor: number): InputResult {
  // The new part ends at the cursor. If what follows is not how the previous text ended
  // (redo, a drop), the change is somewhere else: check everything up to the end.
  const newEnd = previousText.endsWith(nextText.slice(cursor)) ? cursor : nextText.length;
  const start = findNewStart(previousText, nextText, newEnd);
  const added = nextText.slice(start, newEnd);
  if (added === "") return { text: nextText, cursor }; // Something was deleted.
  // Checked before filtering and cutting at the limit: it counts even if it would not fit.
  if (hasForeignLetter(added)) return { text: "", cursor: 0, notice: true };

  const before = nextText.slice(0, start);
  const after = nextText.slice(newEnd);
  // NFC first: a two-piece letter is judged as the one letter it is (C-014).
  const allowed = splitGraphemes(added.normalize("NFC")).map(filterGrapheme).filter(Boolean);
  const accepted = takeWhileItFits(allowed, before, after);
  if (accepted === "") return { text: previousText, cursor: start }; // Silent rejection.

  return { text: before + accepted + after, cursor: before.length + accepted.length };
}
