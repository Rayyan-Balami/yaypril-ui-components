import { useCallback, useState } from "react";
import { type InViewOptions, watchInView } from "@/hooks/ui/use-in-view";

/** Whether an element is on the screen. Put the `ref` it gives on that element. */
export function useInView<T extends Element = HTMLDivElement>({
  once,
  rootMargin,
  threshold,
}: InViewOptions = {}) {
  const [inView, setInView] = useState(false);
  const ref = useCallback(
    (element: T) =>
      watchInView(element, setInView, { once, rootMargin, threshold }),
    [once, rootMargin, threshold],
  );
  return [ref, inView] as const;
}
