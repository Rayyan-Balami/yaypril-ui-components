/** Runs `callback` when someone presses anywhere outside an element. Call `stop` to stop listening. */
export function useClickOutside(
  element: Element,
  callback: (event: PointerEvent) => void,
) {
  const listener = (event: PointerEvent) => {
    // By path, as a press can remove what was pressed before this runs.
    if (!event.composedPath().includes(element)) callback(event);
  };
  document.addEventListener("pointerdown", listener);
  return {
    stop: () => document.removeEventListener("pointerdown", listener),
  };
}
