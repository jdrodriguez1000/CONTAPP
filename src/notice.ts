// The notice for the child: a letter of another language cleared the text (F-006 §5.4).
const NOTICE_TEXT = "\u{00A1}Uy! Esa letra es de otro idioma. Escribe tu palabra otra vez \u{1F60A}";
// How long it stays on screen (A-002).
const NOTICE_DURATION_MS = 5000;

// The countdown of the notice on screen. There is only one notice, so only one countdown.
let hideTimer: number | undefined;

// A new text node every time: the region changes, so a screen reader says it again, and it
// is never empty in between, so nothing blinks. The time starts over.
export function showNotice(region: HTMLElement) {
  region.replaceChildren(document.createTextNode(NOTICE_TEXT));
  window.clearTimeout(hideTimer);
  hideTimer = window.setTimeout(() => hideNotice(region), NOTICE_DURATION_MS);
}

export function hideNotice(region: HTMLElement) {
  region.replaceChildren();
  window.clearTimeout(hideTimer);
}
