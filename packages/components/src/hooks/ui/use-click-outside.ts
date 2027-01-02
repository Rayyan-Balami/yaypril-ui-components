/** Runs `callback` when someone presses anywhere outside an element. Gives what stops it. */
export function watchClickOutside(
  elementOf: () => Element | null,
  callback: (event: PointerEvent) => void,
) {
  const listener = (event: PointerEvent) => {
    const element = elementOf();
    // By path, as a press can remove what was pressed before this runs.
    if (element && !event.composedPath().includes(element)) callback(event);
  };
  document.addEventListener("pointerdown", listener);
  return () => document.removeEventListener("pointerdown", listener);
}

/** Runs `callback` when someone presses anywhere outside an element. Call `stop` to stop listening. */
export function useClickOutside(
  element: Element,
  callback: (event: PointerEvent) => void,
) {
  return { stop: watchClickOutside(() => element, callback) };
}
