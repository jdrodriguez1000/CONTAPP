// The notice for the child: a letter of another language cleared the text (F-006 §5.4).
const NOTICE_TEXT = "\u{00A1}Uy! Esa letra es de otro idioma. Escribe tu palabra otra vez \u{1F60A}";

// A new text node every time: the region changes, so a screen reader says it again, and it
// is never empty in between, so nothing blinks.
export function showNotice(region: HTMLElement) {
  region.replaceChildren(document.createTextNode(NOTICE_TEXT));
}

export function hideNotice(region: HTMLElement) {
  region.replaceChildren();
}
