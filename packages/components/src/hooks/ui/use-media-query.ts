/**
 * Watch a media query, such as "(prefers-reduced-motion: reduce)". `matches` is always current;
 * `onChange` runs when it flips. Call `stop` to stop listening.
 */
export function useMediaQuery(
  query: string,
  onChange?: (matches: boolean) => void,
): { readonly matches: boolean; stop: () => void } {
  const list = matchMedia(query);
  const listener = () => onChange?.(list.matches);
  list.addEventListener("change", listener);
  return {
    get matches() {
      return list.matches;
    },
    stop: () => list.removeEventListener("change", listener),
  };
}
