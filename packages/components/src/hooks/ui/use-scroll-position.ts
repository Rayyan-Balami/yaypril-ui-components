/** Runs when the page scrolls. Gives what stops it. */
export function watchScroll(onChange: () => void) {
  addEventListener("scroll", onChange, { passive: true });
  return () => removeEventListener("scroll", onChange);
}

/**
 * Know how far the page is scrolled. `x` and `y` are always current; `onChange` runs when it
 * scrolls. Call `stop` to stop listening.
 */
export function useScrollPosition(
  onChange?: (position: { x: number; y: number }) => void,
) {
  const stop = watchScroll(() => onChange?.({ x: scrollX, y: scrollY }));
  return {
    get x() {
      return scrollX;
    },
    get y() {
      return scrollY;
    },
    stop,
  };
}
