import { useCallback, useMemo, useSyncExternalStore } from "react";
import { breakpointQuery } from "@/hooks/ui/use-breakpoint";

/**
 * Whether the screen width matches, in the same words as Tailwind: "md" (md and wider), "max-lg"
 * (narrower than lg), "md:max-lg" (md up to, not including, lg). A `max-lg:` class and
 * `useBreakpoint("max-lg")` always agree. It is false on the server and while the page hydrates.
 */
export function useBreakpoint(spec: string) {
  const query = useMemo(
    () =>
      typeof window === "undefined" ? null : matchMedia(breakpointQuery(spec)),
    [spec],
  );
  const subscribe = useCallback(
    (onChange: () => void) => {
      query?.addEventListener("change", onChange);
      return () => query?.removeEventListener("change", onChange);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => query?.matches ?? false,
    () => false,
  );
}
