"use client";

import { useState } from "react";
import { Heatmap, HeatmapLegend } from "@/components/ui/heatmap";

const values = Array.from({ length: 16 * 7 }, (_, i) => (i * 3) % 8);

export function HeatmapEventsDemo() {
  const [level, setLevel] = useState<number | null>(null);

  return (
    <div className="flex max-w-full flex-col items-center gap-3">
      <Heatmap
        onPinnedChange={setLevel}
        interactive
        aria-label="Sign ups per day over 16 weeks"
        values={values}
      >
        <HeatmapLegend className="self-end" />
      </Heatmap>
      <p className="text-sm text-muted-foreground" aria-live="polite">
        {level === null ? "No level pinned." : `Level ${level} pinned.`}
      </p>
    </div>
  );
}
