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

export function findPending(_acceptedText: string, _fieldText: string): TextRange | undefined {
  return { start: 0, end: 0 };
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
  target.replaceChildren(...pieces.map(toNode));
}

// One piece per character, with the color of the same rules that count it.
export function paintPieces(fieldText: string): PaintedPiece[] {
  return classifyCharacters(fieldText).map(({ text, group }) => ({
    text,
    paint: paintFor(text, group),
  }));
}
