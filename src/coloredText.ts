import { classifyCharacters, type CharacterGroup } from "./counting";

// What a phone draws as an emoji: the emoji selector, a key cap, a picture or a flag letter.
const EMOJI = /\u{FE0F}|\u{20E3}|\p{Emoji_Presentation}|\p{Regional_Indicator}/u;

export type PaintClass =
  | "char--vowel"
  | "char--consonant"
  | "char--digit"
  | "char--other"
  | "char--emoji";
export type PaintedPiece = { text: string; paint: PaintClass | null };
export type TextRange = { start: number; end: number };

const characters = new Intl.Segmenter("es-CO", { granularity: "grapheme" });

function commonStart(first: string, second: string): number {
  const limit = Math.min(first.length, second.length);
  let length = 0;
  while (length < limit && first[length] === second[length]) length += 1;
  return length;
}

// Never goes into the common start: in "aa" → "aaa" the same letter is not counted twice.
function commonEnd(first: string, second: string, start: number): number {
  const limit = Math.min(first.length, second.length) - start;
  let length = 0;
  while (length < limit && first.at(-1 - length) === second.at(-1 - length)) length += 1;
  return length;
}

// What is in the field and not yet in the accepted text: the part still being composed.
// Undefined when nothing was added (same text, or characters only deleted).
export function findPending(acceptedText: string, fieldText: string): TextRange | undefined {
  const start = commonStart(acceptedText, fieldText);
  const end = fieldText.length - commonEnd(acceptedText, fieldText, start);
  if (start >= end) return undefined;

  // Grown to whole characters: an accent is never apart from its letter, nor an emoji cut.
  const segments = characters.segment(fieldText);
  const last = segments.containing(end - 1)!;
  return { start: segments.containing(start)!.index, end: last.index + last.segment.length };
}

export function isEmoji(character: string): boolean {
  return EMOJI.test(character);
}

function paintFor(character: string, group: CharacterGroup | null): PaintClass | null {
  if (group === null) return null;
  // An emoji counts as "other" but keeps its own colors.
  if (group === "other" && isEmoji(character)) return "char--emoji";
  return `char--${group}`;
}

// A painted piece is a span with its class; a piece with no color is plain text. textContent,
// never innerHTML: what a person types is shown as text, never read as markup.
function toNode({ text, paint }: PaintedPiece): Node {
  if (paint === null) return document.createTextNode(text);
  const span = document.createElement("span");
  span.className = paint;
  span.textContent = text;
  return span;
}

export function showColoredText(target: HTMLElement, pieces: PaintedPiece[]): void {
  const nodes = pieces.map(toNode);
  // The field shows an empty line after a final line break; the layer needs a <br> for it.
  if (pieces.at(-1)?.text.endsWith("\n")) nodes.push(document.createElement("br"));
  target.replaceChildren(...nodes);
}

// One piece per character, with the color of the same rules that count it. The pending part
// is one single piece with no color (it has not entered yet).
export function paintPieces(fieldText: string, pending?: TextRange): PaintedPiece[] {
  if (pending) {
    const { start, end } = pending;
    return [
      ...paintPieces(fieldText.slice(0, start)),
      { text: fieldText.slice(start, end), paint: null },
      ...paintPieces(fieldText.slice(end)),
    ];
  }
  return classifyCharacters(fieldText).map(({ text, group }) => ({
    text,
    paint: paintFor(text, group),
  }));
}
