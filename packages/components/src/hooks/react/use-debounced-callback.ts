import { useEffect, useMemo, useRef } from "react";
import { debounce } from "@/hooks/ui/use-debounced-callback";

/**
 * A function that waits until it has not been called for `wait` milliseconds, and then runs the
 * latest `callback` once, with what it was last called with. `cancel` drops a call that still
 * waits, which also happens when the component goes.
 */
export function useDebouncedCallback<Args extends unknown[]>(
  callback: (...args: Args) => void,
  wait = 300,
) {
  const latest = useRef(callback);
  useEffect(() => {
    latest.current = callback;
  });
  const debounced = useMemo(
    () => debounce((...args: Args) => latest.current(...args), wait),
    [wait],
  );
  useEffect(() => debounced.cancel, [debounced]);
  return debounced;
}
