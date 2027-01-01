import { type RefObject, useEffect, useRef } from "react";

/** Runs the latest `callback` when someone presses anywhere outside the element of `ref`. */
export function useClickOutside(
  ref: RefObject<Element | null>,
  callback: (event: PointerEvent) => void,
) {
  const latest = useRef(callback);
  useEffect(() => {
    latest.current = callback;
  });
  useEffect(() => {
    const listener = (event: PointerEvent) => {
      // By path, as a press can remove what was pressed before this runs.
      if (ref.current && !event.composedPath().includes(ref.current))
        latest.current(event);
    };
    document.addEventListener("pointerdown", listener);
    return () => document.removeEventListener("pointerdown", listener);
  }, [ref]);
}
