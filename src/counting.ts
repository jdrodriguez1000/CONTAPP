export type CharacterGroup = "vowel" | "consonant" | "digit" | "other";
export type CharacterCounts = Record<CharacterGroup, number>;

// Spanish letters in lower case (C-001 to C-003).
const VOWELS = "aeiouáéíóúü";
const CONSONANTS = "bcdfghjklmnñpqrstvwxyz";

const DIGIT = /^[0-9]$/;
const ONLY_WHITE_SPACE = /^\p{White_Space}+$/u;

// A grapheme is one character as a person sees it: a whole family emoji is one.
const graphemes = new Intl.Segmenter("es-CO", { granularity: "grapheme" });

function classify(character: string): CharacterGroup {
  if (VOWELS.includes(character)) return "vowel";
  if (CONSONANTS.includes(character)) return "consonant";
  if (DIGIT.test(character)) return "digit";
  return "other";
}

export type ClassifiedCharacter = { text: string; group: CharacterGroup | null };

// The group of each character of the text as it arrives. Spaces have none (C-008).
export function classifyCharacters(text: string): ClassifiedCharacter[] {
  return Array.from(graphemes.segment(text), ({ segment }) => ({
    text: segment,
    // NFC joins a two-piece letter (letter + mark) into one piece (C-014).
    group: ONLY_WHITE_SPACE.test(segment)
      ? null
      : classify(segment.normalize("NFC").toLowerCase()),
  }));
}

export function countCharacters(text: string): CharacterCounts {
  const counts: CharacterCounts = { vowel: 0, consonant: 0, digit: 0, other: 0 };
  for (const { group } of classifyCharacters(text.normalize("NFC"))) {
    if (group !== null) counts[group] += 1;
  }
  return counts;
}
