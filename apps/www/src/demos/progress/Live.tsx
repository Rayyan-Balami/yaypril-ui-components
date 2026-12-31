"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress";

export function ProgressLiveDemo() {
  const [sent, setSent] = useState(0);

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Progress value={sent} max={5}>
        <ProgressLabel>Sending 5 files</ProgressLabel>
        <ProgressValue />
      </Progress>
      <div className="flex gap-2">
        <Button size="sm" onClick={() => setSent(Math.min(5, sent + 1))}>
          Send next
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setSent(0)}>
          Start again
        </Button>
      </div>
    </div>
  );
}
