"use client";

import { useState } from "react";
import { Slider } from "@/components/ui/slider";

export function SliderEventDemo() {
  const [saved, setSaved] = useState(30);

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Slider
        onValueCommit={(value) => setSaved(Number(value))}
        data-demo="slider-event"
        defaultValue={30}
        step={10}
        aria-label="Font size"
      />
      <output className="text-sm text-muted-foreground" aria-live="polite">
        Saved at {saved}.
      </output>
    </div>
  );
}
