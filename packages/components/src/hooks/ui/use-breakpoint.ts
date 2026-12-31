/** The media query for Tailwind's breakpoint names. The widths are the theme's --breakpoint-* values. */
export function breakpointQuery(spec: string) {
  const styles = getComputedStyle(document.documentElement);
  const conditions = spec.split(":").map((token) => {
    const name = token.replace(/^max-/, "");
    const width = styles.getPropertyValue(`--breakpoint-${name}`).trim();
    if (!width) throw new Error(`useBreakpoint: no breakpoint named "${name}"`);
    return token === name ? `(width >= ${width})` : `(width < ${width})`;
  });
  return conditions.join(" and ");
}

/**
 * Watch the screen width with the same words as Tailwind: "md" (md and wider), "max-lg"
 * (narrower than lg), "md:max-lg" (md up to, not including, lg). A `max-lg:` class and
 * `useBreakpoint("max-lg")` always agree. `matches` is always current; `onChange` runs
 * when it flips. Call `stop` to stop listening.
 */
export function useBreakpoint(
  spec: string,
  onChange?: (matches: boolean) => void,
): { readonly matches: boolean; stop: () => void } {
  const query = matchMedia(breakpointQuery(spec));
  const listener = () => onChange?.(query.matches);
  query.addEventListener("change", listener);
  return {
    get matches() {
      return query.matches;
    },
    stop: () => query.removeEventListener("change", listener),
  };
}
