import { useEffect, useMemo, useRef } from "react";
import { throttle } from "@/hooks/ui/use-throttled-callback";

/**
 * A function that runs the latest `callback` at once, then at most every `wait` milliseconds.
 * `cancel` drops a call that still waits, which also happens when the component goes.
 */
export function useThrottledCallback<Args extends unknown[]>(
  callback: (...args: Args) => void,
  wait = 300,
) {
  const latest = useRef(callback);
  useEffect(() => {
    latest.current = callback;
  });
  const throttled = useMemo(
    () => throttle((...args: Args) => latest.current(...args), wait),
    [wait],
  );
  useEffect(() => throttled.cancel, [throttled]);
  return throttled;
}
