"use client";

import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectLabel,
  SelectList,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function SelectEventsDemo() {
  const [change, setChange] = useState("Nothing chosen yet.");

  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Select
        placeholder="Choose a plan"
        onValueChange={(value, { reason }) =>
          setChange(`${value ?? "Nothing"} (${reason})`)
        }
      >
        <SelectLabel>Plan</SelectLabel>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectList>
            <SelectItem value="free">Free</SelectItem>
            <SelectItem value="pro">Pro</SelectItem>
            <SelectItem value="team">Team</SelectItem>
          </SelectList>
        </SelectContent>
      </Select>
      <output className="text-sm text-muted-foreground">{change}</output>
    </div>
  );
}
