import { expect, type Page } from "@playwright/test";
import type { Scheme } from "./color-helpers";
import { NOTICE_TEXT } from "./field-helpers";

// How the notice for the child looks and how it is announced (plan VS-004 §5.1). Shared by
// notice.spec.ts (the app served here) and published.spec.ts (the published one).

const SIDES = ["top", "right", "bottom", "left"];
const CORNERS = ["top-left", "top-right", "bottom-right", "bottom-left"];

// --color-text, --color-bg and --color-primary (plan §5.1), as the browser returns them.
const NOTICE_COLORS: Record<Scheme, { text: string; background: string; border: string }> = {
  light: {
    text: "rgb(17, 34, 17)",
    background: "rgb(255, 255, 255)",
    border: "rgb(31, 107, 51)",
  },
  dark: {
    text: "rgb(245, 245, 238)",
    background: "rgb(20, 32, 23)",
    border: "rgb(255, 221, 85)",
  },
};

// Every fixed style of the notice, read in one single evaluation (L-051).
export async function readNoticeLooks(page: Page) {
  return page.getByTestId("notice").evaluate(
    (el, { sides, corners }) => {
      const style = getComputedStyle(el);
      const value = (name: string) => style.getPropertyValue(name);
      return {
        position: style.position,
        zIndex: style.zIndex,
        display: style.display,
        alignItems: style.alignItems,
        justifyContent: style.justifyContent,
        textAlign: style.textAlign,
        overflowWrap: style.overflowWrap,
        fontSize: style.fontSize,
        fontWeight: style.fontWeight,
        // To one decimal: 1.3 x 18px is 23.4px.
        lineHeight: Math.round(parseFloat(style.lineHeight) * 10) / 10,
        padding: sides.map((side) => value(`padding-${side}`)),
        borderWidth: sides.map((side) => value(`border-${side}-width`)),
        borderStyle: sides.map((side) => value(`border-${side}-style`)),
        borderColor: sides.map((side) => value(`border-${side}-color`)),
        borderRadius: corners.map((corner) => value(`border-${corner}-radius`)),
        boxShadow: style.boxShadow,
        animationName: style.animationName,
        transitionDuration: style.transitionDuration,
        color: style.color,
        backgroundColor: style.backgroundColor,
      };
    },
    { sides: SIDES, corners: CORNERS },
  );
}

export function expectedNoticeLooks(scheme: Scheme, narrow: boolean) {
  const colors = NOTICE_COLORS[scheme];
  const four = (value: string) => [value, value, value, value];
  return {
    position: "absolute",
    zIndex: "1",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    overflowWrap: "break-word",
    fontSize: narrow ? "18px" : "20px",
    fontWeight: "700",
    lineHeight: narrow ? 23.4 : 26,
    padding: ["8px", "12px", "8px", "12px"],
    borderWidth: four("2px"),
    borderStyle: four("solid"),
    borderColor: four(colors.border),
    borderRadius: four("20px"),
    boxShadow: "none",
    animationName: "none",
    transitionDuration: "0s",
    color: colors.text,
    backgroundColor: colors.background,
  };
}

// The calculated minimum heights of the notice and of the first card, read together:
// since P-6 both are the height of a card (plan §5.1, "Alto" and "Ficha").
export async function readMinHeights(page: Page) {
  return page.evaluate(() => {
    const of = (testId: string) =>
      getComputedStyle(document.querySelector(`[data-testid="${testId}"]`)!).minHeight;
    return { notice: of("notice"), card: of("count-card-vowel") };
  });
}

export const CARD_MIN_HEIGHTS = { notice: "104px", card: "104px" };

// What a screen reader gets: one single status region with the text of the notice, and that
// text once in the whole accessible tree (CA-42).
export async function expectAnnouncedOnce(page: Page) {
  const tree = await page.locator("body").ariaSnapshot();
  const regions = tree.split("\n").filter((line) => /^\s*- (status|alert|log)\b/.test(line));
  expect(regions, `live regions in the tree:\n${tree}`).toHaveLength(1);
  expect(regions[0].trim().startsWith("- status"), tree).toBe(true);
  expect(regions[0], tree).toContain(NOTICE_TEXT);
  expect(tree.split(NOTICE_TEXT).length - 1, `times the text is in the tree:\n${tree}`).toBe(1);
}
