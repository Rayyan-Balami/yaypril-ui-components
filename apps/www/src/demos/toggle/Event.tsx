"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/icon";
import { Toggle, ToggleGroup } from "@/components/ui/toggle";

export function ToggleEventDemo() {
  const [on, setOn] = useState<string[]>([]);

  return (
    <div className="flex flex-col items-center gap-3">
      <ToggleGroup
        value={on}
        onValueChange={setOn}
        multiple
        aria-label="Text formatting"
      >
        <Toggle value="bold" aria-label="Bold">
          <Icon name="bold" />
        </Toggle>
        <Toggle value="italic" aria-label="Italic">
          <Icon name="italic" />
        </Toggle>
        <Toggle value="underline" aria-label="Underline">
          <Icon name="underline" />
        </Toggle>
      </ToggleGroup>
      <output className="text-sm text-muted-foreground" aria-live="polite">
        {on.length ? `On: ${on.join(", ")}.` : "Nothing is on."}
      </output>
    </div>
  );
}
