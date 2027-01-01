"use client";

import { Badge } from "@/components/ui/badge";
import { useOnline } from "@/hooks/use-online";

export function UseOnlineDemo() {
  const online = useOnline();
  return (
    <p className="flex items-center gap-2 text-sm">
      Connection
      <Badge variant={online ? "default" : "destructive"}>
        {online ? "Online" : "Offline"}
      </Badge>
    </p>
  );
}
