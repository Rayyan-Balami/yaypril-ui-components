/** What counts as a long press. */
export type LongPressOptions = {
  /** How long it is held, in milliseconds. Defaults to 500. */
  delay?: number;
  /** How far it may move meanwhile, in pixels. Defaults to 10. */
  tolerance?: number;
};

/**
 * Runs `callback` when an element is pressed and held, and leaves out the click that would follow.
 * Gives what stops it.
 */
export function watchLongPress(
  element: Element,
  callback: (event: PointerEvent) => void,
  { delay = 500, tolerance = 10 }: LongPressOptions = {},
) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let start: PointerEvent | undefined;
  let held = false;
  const cancel = () => {
    clearTimeout(timer);
    start = undefined;
  };
  const listeners: Record<string, (event: Event) => void> = {
    pointerdown: (event) => {
      const press = event as PointerEvent;
      cancel();
      held = false;
      if (press.button !== 0) return;
      start = press;
      timer = setTimeout(() => {
        held = true;
        callback(press);
      }, delay);
    },
    pointermove: (event) => {
      const { clientX, clientY } = event as PointerEvent;
      if (
        start &&
        Math.hypot(clientX - start.clientX, clientY - start.clientY) > tolerance
      )
        cancel();
    },
    pointerup: cancel,
    pointercancel: cancel,
    pointerleave: cancel,
    // Holding a finger down also asks for the menu of the system.
    contextmenu: (event) => {
      if (start?.pointerType === "touch") event.preventDefault();
    },
    click: (event) => {
      if (!held) return;
      held = false;
      event.preventDefault();
      event.stopImmediatePropagation();
    },
  };
  for (const [type, listener] of Object.entries(listeners))
    element.addEventListener(type, listener);
  return () => {
    cancel();
    for (const [type, listener] of Object.entries(listeners))
      element.removeEventListener(type, listener);
  };
}

/** Do something when an element is pressed and held. Call `stop` to stop listening. */
export function useLongPress(
  element: Element,
  callback: (event: PointerEvent) => void,
  options?: LongPressOptions,
) {
  return { stop: watchLongPress(element, callback, options) };
}
