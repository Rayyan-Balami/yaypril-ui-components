"use client";

import { useElementSize } from "@/hooks/use-element-size";

export function UseElementSizeDemo() {
  const [ref, { width, height }] = useElementSize();
  return (
    <div
      ref={ref}
      className="h-24 w-48 max-w-full resize overflow-auto rounded-md border p-4 text-sm"
    >
      {Math.round(width)} × {Math.round(height)}
    </div>
  );
}
