import { isRTL } from "@ui-sdk/core";

/** How far a finger has to go, in pixels. */
const SWIPE = 48;

type Point = { clientX: number; clientY: number };

/** Whether a finger went from one point to the other to bring a pushed page back. */
export function swipesBack(layout: HTMLElement, start: Point, end: Point) {
  const x = end.clientX - start.clientX;
  const y = end.clientY - start.clientY;
  const isLeft = !layout.querySelector(
    '[data-mobile="push"][data-side="right"]',
  );
  const away = isLeft === isRTL(layout) ? x : -x;
  return away > SWIPE && away > 2 * Math.abs(y);
}
