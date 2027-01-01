"use client";

import { useState } from "react";
import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { Field, FieldLabel } from "@/components/ui/field";

export function ComboboxEventsDemo() {
  const [change, setChange] = useState("Nothing chosen yet.");

  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Field>
        <FieldLabel>Plan</FieldLabel>
        <Combobox
          onValueChange={(value, { reason }) =>
            setChange(`${value ?? "Nothing"} (${reason})`)
          }
        >
          <ComboboxInput placeholder="Search plans" />
          <ComboboxContent>
            <ComboboxList>
              <ComboboxItem value="free">Free</ComboboxItem>
              <ComboboxItem value="pro">Pro</ComboboxItem>
              <ComboboxItem value="team">Team</ComboboxItem>
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </Field>
      <output className="text-sm text-muted-foreground">{change}</output>
    </div>
  );
}
