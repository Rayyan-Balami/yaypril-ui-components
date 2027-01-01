"use client";

import { Badge } from "@/components/ui/badge";
import { useIdle } from "@/hooks/use-idle";

export function UseIdleDemo() {
  const idle = useIdle(3000);
  return (
    <p className="flex items-center gap-2 text-sm">
      Hold still for 3 seconds
      <Badge variant={idle ? "outline" : "default"}>
        {idle ? "Away" : "Here"}
      </Badge>
    </p>
  );
}
