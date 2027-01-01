import { useMemo } from "react";
import { useMediaQuery } from "@/hooks/react/use-media-query";
import { breakpointQuery } from "@/hooks/ui/use-breakpoint";

/**
 * Whether the screen width matches, in the same words as Tailwind: "md" (md and wider), "max-lg"
 * (narrower than lg), "md:max-lg" (md up to, not including, lg). A `max-lg:` class and
 * `useBreakpoint("max-lg")` always agree. It is false on the server and while the page hydrates.
 */
export function useBreakpoint(spec: string) {
  // The server has no screen to ask, and no theme to read.
  const query = useMemo(
    () => (typeof window === "undefined" ? "" : breakpointQuery(spec)),
    [spec],
  );
  return useMediaQuery(query);
}
