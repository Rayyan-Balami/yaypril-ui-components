import { type RefObject, useEffect, useRef } from "react";
import { watchClickOutside } from "@/hooks/ui/use-click-outside";

/** Runs the latest `callback` when someone presses anywhere outside the element of `ref`. */
export function useClickOutside(
  ref: RefObject<Element | null>,
  callback: (event: PointerEvent) => void,
) {
  const latest = useRef(callback);
  useEffect(() => {
    latest.current = callback;
  });
  useEffect(
    () =>
      watchClickOutside(
        () => ref.current,
        (event) => latest.current(event),
      ),
    [ref],
  );
}
