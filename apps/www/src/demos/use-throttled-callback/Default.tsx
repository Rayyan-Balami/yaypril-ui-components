"use client";

import { useState } from "react";
import { useThrottledCallback } from "@/hooks/use-throttled-callback";

export function UseThrottledCallbackDemo() {
  const [count, setCount] = useState(0);
  const update = useThrottledCallback(
    () => setCount((value) => value + 1),
    500,
  );
  return (
    <div
      className="flex h-24 w-full max-w-xs touch-none select-none items-center justify-center rounded-md border border-dashed text-sm"
      onPointerMove={() => update()}
    >
      <p>Move here: {count} updates.</p>
    </div>
  );
}
