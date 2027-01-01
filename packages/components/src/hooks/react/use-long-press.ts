import { useCallback, useEffect, useRef } from "react";
import {
  type LongPressOptions,
  watchLongPress,
} from "@/hooks/ui/use-long-press";

/** Runs the latest `callback` when an element is pressed and held. Put the `ref` it gives on it. */
export function useLongPress<T extends Element = HTMLButtonElement>(
  callback: (event: PointerEvent) => void,
  { delay, tolerance }: LongPressOptions = {},
) {
  const latest = useRef(callback);
  useEffect(() => {
    latest.current = callback;
  });
  return useCallback(
    (element: T) =>
      watchLongPress(element, (event) => latest.current(event), {
        delay,
        tolerance,
      }),
    [delay, tolerance],
  );
}
