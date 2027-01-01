"use client";

import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export function SwitchEventDemo() {
  const [on, setOn] = useState(false);

  return (
    <div className="flex flex-col items-center gap-3">
      <Label className="font-normal">
        <Switch checked={on} onCheckedChange={setOn} />
        Airplane mode
      </Label>
      <output className="text-sm text-muted-foreground" aria-live="polite">
        Airplane mode is {on ? "on" : "off"}.
      </output>
    </div>
  );
}
