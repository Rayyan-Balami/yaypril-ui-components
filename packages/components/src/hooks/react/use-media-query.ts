import { useCallback, useSyncExternalStore } from "react";

/**
 * Whether a media query matches, such as "(prefers-reduced-motion: reduce)". It is false on the
 * server and while the page hydrates.
 */
export function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => matchMedia(query).matches,
    () => false,
  );
}
