/** Runs when a media query flips. Gives what stops it. */
export function watchMedia(query: string, onChange: () => void) {
  const list = matchMedia(query);
  list.addEventListener("change", onChange);
  return () => list.removeEventListener("change", onChange);
}

/**
 * Watch a media query, such as "(prefers-reduced-motion: reduce)". `matches` is always current;
 * `onChange` runs when it flips. Call `stop` to stop listening.
 */
export function useMediaQuery(
  query: string,
  onChange?: (matches: boolean) => void,
): { readonly matches: boolean; stop: () => void } {
  const list = matchMedia(query);
  const stop = watchMedia(query, () => onChange?.(list.matches));
  return {
    get matches() {
      return list.matches;
    },
    stop,
  };
}
