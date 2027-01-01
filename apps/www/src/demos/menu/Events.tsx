"use client";

import { useState } from "react";
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "@/components/ui/menu";

export function MenuEventsDemo() {
  const [chosen, setChosen] = useState("nothing yet");

  return (
    <div className="flex flex-col items-center gap-2">
      <Menu onAction={setChosen}>
        <MenuTrigger>Sort by</MenuTrigger>
        <MenuContent>
          <MenuItem value="name">Name</MenuItem>
          <MenuItem value="date">Date modified</MenuItem>
          <MenuCheckboxItem
            value="reverse"
            onCheckedChange={(checked) =>
              setChosen(`reverse ${checked ? "on" : "off"}`)
            }
          >
            Reverse order
          </MenuCheckboxItem>
        </MenuContent>
      </Menu>
      <p className="text-sm text-muted-foreground">
        Chosen: <output>{chosen}</output>
      </p>
    </div>
  );
}
