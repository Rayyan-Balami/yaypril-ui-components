import { useMediaQuery } from "./use-media-query";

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
export const useBreakpoint = (
  spec: string,
  onChange?: (matches: boolean) => void,
) => useMediaQuery(breakpointQuery(spec), onChange);
