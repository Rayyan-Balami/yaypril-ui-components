import { useCallback, useState } from "react";
import { type ElementSize, watchSize } from "@/hooks/ui/use-element-size";

/** How big an element is. Put the `ref` it gives on that element. Both are 0 until it is measured. */
export function useElementSize<T extends Element = HTMLDivElement>() {
  const [size, setSize] = useState<ElementSize>({ width: 0, height: 0 });
  const ref = useCallback((element: T) => watchSize(element, setSize), []);
  return [ref, size] as const;
}
