/** The width and height of an element, with its padding and border, in pixels. */
export type ElementSize = { width: number; height: number };

/** Runs `onChange` with the size of an element, now and whenever it changes. Gives what stops it. */
export function watchSize(
  element: Element,
  onChange: (size: ElementSize) => void,
) {
  const observer = new ResizeObserver((entries) => {
    const box = entries.at(-1)?.borderBoxSize[0];
    if (box) onChange({ width: box.inlineSize, height: box.blockSize });
  });
  observer.observe(element, { box: "border-box" });
  return () => observer.disconnect();
}

/**
 * Know how big an element is. `size` is the last that was seen; `onChange` runs when it changes.
 * Call `stop` to stop watching.
 */
export function useElementSize(
  element: Element,
  onChange?: (size: ElementSize) => void,
) {
  let size: ElementSize = { width: 0, height: 0 };
  const stop = watchSize(element, (next) => {
    size = next;
    onChange?.(next);
  });
  return {
    get size() {
      return size;
    },
    stop,
  };
}
