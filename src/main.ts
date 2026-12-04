import "./styles.css";
import { findPending, paintPieces, showColoredText } from "./coloredText";
import { countCharacters } from "./counting";
import { applyInput, type InputResult } from "./inputFilter";
import { hideNotice, showNotice } from "./notice";

const textField = document.querySelector<HTMLTextAreaElement>("#text-field")!;
// The layer that shows the letters of the field, each in the color of its group.
const coloredText = document.querySelector<HTMLElement>("#text-field + .colored-text")!;
const noticeRegion = document.querySelector<HTMLElement>(".notice")!;
const clearButton = document.querySelector<HTMLButtonElement>(".clear-button")!;

// "auto" goes back to 2 lines (rows="2"); max-height in the CSS stops it at 5 lines.
function fitHeightToText(field: HTMLTextAreaElement) {
  field.style.height = "auto";
  const borders = field.offsetHeight - field.clientHeight;
  field.style.height = `${field.scrollHeight + borders}px`;
}

// Each card shows its number in the element named after its group.
function showCounts(text: string) {
  for (const [group, count] of Object.entries(countCharacters(text))) {
    document.querySelector(`[data-testid="count-${group}"]`)!.textContent = String(count);
  }
}

// Past 5 lines the field scrolls inside: the layer goes where the field is.
function followScroll() {
  coloredText.scrollTop = textField.scrollTop;
}

// The last text that went through the filter: what is new is compared against it.
let acceptedText = textField.value;

// While a letter is being composed, the field has something the accepted text does not: it
// gets no color, and the cards keep counting the accepted text. Both change when it enters.
function refreshScreen() {
  const pending = findPending(acceptedText, textField.value);
  fitHeightToText(textField);
  showCounts(pending ? acceptedText : textField.value);
  showColoredText(coloredText, paintPieces(textField.value, pending));
  followScroll();
}

// Once the app has rewritten the field, the browser's undo history no longer matches it:
// replaying it repeats text.
let isHistoryStale = false;

// What was selected in the accepted text just before a change: that is what gets replaced.
let selected = { start: 0, end: 0 };

textField.addEventListener("beforeinput", () => {
  // While a letter is being composed the field is ahead of the accepted text: keep what we had.
  if (textField.value !== acceptedText) return;
  selected = { start: textField.selectionStart, end: textField.selectionEnd };
});

// Pasting "aç" over "as" looks the same as typing "ç" over "s". Knowing what was selected,
// the new text is compared with the accepted text without that part.
function applyChange(nextText: string, cursor: number): InputResult {
  const { start, end } = selected;
  const head = acceptedText.slice(0, start);
  const tail = acceptedText.slice(end);
  const replacesSelection =
    start < end && cursor > start && nextText.startsWith(head) && nextText.slice(cursor) === tail;
  if (!replacesSelection) return applyInput(acceptedText, nextText, cursor);

  const rest = head + tail;
  const result = applyInput(rest, nextText, cursor);
  // Nothing got in: the selected part stays (silent rejection). Not with a notice: it clears all.
  return !result.notice && result.text === rest ? { text: acceptedText, cursor: start } : result;
}

function filterChange() {
  const { text, cursor, notice } = applyChange(textField.value, textField.selectionEnd);
  selected = { start: 0, end: 0 };
  // The field is rewritten only when the accepted text differs from it: something did not get in,
  // or NFC turned what came in into its standard form (a letter in two pieces joined into one,
  // a sign like Kelvin into its letter). That is what makes undo stale (DT-003).
  if (text !== textField.value) {
    textField.value = text;
    textField.setSelectionRange(cursor, cursor);
    isHistoryStale = true;
  }
  acceptedText = text;
  refreshScreen();
  if (notice) showNotice(noticeRegion);
}

// Undo and redo ("historyUndo", "historyRedo") of a stale history change nothing.
function undoStaleHistory() {
  textField.value = acceptedText;
  refreshScreen();
}

// "input" fires on every change: typing, pasting and deleting.
textField.addEventListener("input", (event) => {
  const { isComposing, inputType } = event as InputEvent;
  if (isHistoryStale && inputType.startsWith("history")) undoStaleHistory();
  // While the keyboard is still composing a letter, filtering would cut it in half.
  else if (isComposing) refreshScreen();
  else filterChange();
});
textField.addEventListener("compositionend", filterChange);
textField.addEventListener("scroll", followScroll, { passive: true });

// The button "Borrar": the app is left as just opened. The notice, if it is on screen, is not
// touched: it goes when its own time ends.
function clearAll() {
  textField.value = "";
  textField.scrollTop = 0;
  acceptedText = "";
  selected = { start: 0, end: 0 };
  isHistoryStale = true;
  refreshScreen();
  // Inside the touch: the iPhone only opens the keyboard that way.
  textField.focus();
}
clearButton.addEventListener("click", clearAll);
// Pressing the button does not take the focus away from the field: the keyboard stays open.
clearButton.addEventListener("mousedown", (event) => event.preventDefault());

// Coming back with "back", the browser can put the old text back: start empty (D-017). It can
// also bring the notice back, with its countdown stopped: it goes too.
window.addEventListener("pageshow", () => {
  textField.value = "";
  acceptedText = "";
  refreshScreen();
  hideNotice(noticeRegion);
});

// A copy of the app's own files (never what is written, D-055), to open without internet (F-009).
if (import.meta.env.PROD && "serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => undefined);
  });
}
