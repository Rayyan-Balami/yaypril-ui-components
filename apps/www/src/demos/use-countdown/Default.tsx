"use client";

import { Button } from "@/components/ui/button";
import { useCountdown } from "@/hooks/use-countdown";

export function UseCountdownDemo() {
  const { left, running, start, pause, reset } = useCountdown(30);
  return (
    <div className="flex flex-col items-center gap-3 text-sm">
      <p>{left} seconds left</p>
      <div className="flex gap-2">
        <Button variant="outline" onClick={running ? pause : start}>
          {running ? "Pause" : "Start"}
        </Button>
        <Button variant="ghost" onClick={reset}>
          Reset
        </Button>
      </div>
    </div>
  );
}
