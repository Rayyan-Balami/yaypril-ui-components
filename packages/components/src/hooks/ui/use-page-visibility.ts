/** Runs when the page is hidden or shown again. Gives what stops it. */
export function watchVisibility(onChange: () => void) {
  document.addEventListener("visibilitychange", onChange);
  return () => document.removeEventListener("visibilitychange", onChange);
}

/**
 * Know whether the page can be seen, or is in a background tab. `visible` is always current;
 * `onChange` runs when it flips. Call `stop` to stop listening.
 */
export function usePageVisibility(onChange?: (visible: boolean) => void) {
  const stop = watchVisibility(() => onChange?.(!document.hidden));
  return {
    get visible() {
      return !document.hidden;
    },
    stop,
  };
}
