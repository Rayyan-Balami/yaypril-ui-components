import { useCallback, useSyncExternalStore } from "react";
import { watchMedia } from "@/hooks/ui/use-media-query";

/**
 * Whether a media query matches, such as "(prefers-reduced-motion: reduce)". It is false on the
 * server and while the page hydrates.
 */
export function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (onChange: () => void) => watchMedia(query, onChange),
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => matchMedia(query).matches,
    () => false,
  );
}
