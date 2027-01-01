/** When an element counts as in view. */
export type InViewOptions = {
  /** Stop after the first time. Defaults to false. */
  once?: boolean;
  /** Grows the screen it is measured against, such as "200px" to know a little before. */
  rootMargin?: string;
  /** How much of it has to show, from 0 to 1. Defaults to 0, any of it. */
  threshold?: number;
};

/** Runs `onChange` when an element comes into view or leaves it. Gives what stops it. */
export function watchInView(
  element: Element,
  onChange: (inView: boolean) => void,
  { once = false, rootMargin, threshold }: InViewOptions = {},
) {
  let inView = false;
  const observer = new IntersectionObserver(
    (entries) => {
      const next = entries.at(-1)?.isIntersecting ?? false;
      if (next === inView) return;
      inView = next;
      if (next && once) observer.disconnect();
      onChange(next);
    },
    { rootMargin, threshold },
  );
  observer.observe(element);
  return () => observer.disconnect();
}

/**
 * Know whether an element is on the screen. `inView` is the last that was seen; `onChange` runs
 * when it flips. Call `stop` to stop watching.
 */
export function useInView(
  element: Element,
  onChange?: (inView: boolean) => void,
  options?: InViewOptions,
): { readonly inView: boolean; stop: () => void } {
  let inView = false;
  const stop = watchInView(
    element,
    (next) => {
      inView = next;
      onChange?.(next);
    },
    options,
  );
  return {
    get inView() {
      return inView;
    },
    stop,
  };
}
