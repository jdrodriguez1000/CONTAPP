export type PaintClass =
  | "char--vowel"
  | "char--consonant"
  | "char--digit"
  | "char--other"
  | "char--emoji";
export type PaintedPiece = { text: string; paint: PaintClass | null };

export function isEmoji(_character: string): boolean {
  throw new Error("not implemented");
}

export function paintPieces(_fieldText: string): PaintedPiece[] {
  return [];
}
