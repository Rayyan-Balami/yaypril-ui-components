"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useLongPress } from "@/hooks/use-long-press";

export function UseLongPressDemo() {
  const [held, setHeld] = useState(0);
  const ref = useLongPress(() => setHeld((times) => times + 1));
  return (
    <div className="flex flex-col items-center gap-3 text-sm">
      <Button ref={ref} variant="outline">
        Press and hold
      </Button>
      <p>Held {held} times.</p>
    </div>
  );
}
