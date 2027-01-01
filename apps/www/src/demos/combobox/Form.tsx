"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
} from "@/components/ui/combobox";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";

export function ComboboxFormDemo() {
  const [sent, setSent] = useState("");

  return (
    <form
      className="flex w-full max-w-xs flex-col items-start gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new URLSearchParams(
          new FormData(event.currentTarget) as unknown as Record<
            string,
            string
          >,
        );
        setSent(`Sent: ${data.toString() || "(nothing)"}`);
      }}
      onReset={() => setSent("")}
    >
      <Field className="w-full">
        <FieldLabel>Plan</FieldLabel>
        <Combobox name="plan" defaultValue="pro">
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
      <Field className="w-full">
        <FieldLabel>Region</FieldLabel>
        <Combobox name="region" required>
          <ComboboxTrigger>Choose a region</ComboboxTrigger>
          <ComboboxContent>
            <ComboboxInput variant="panel" placeholder="Search regions" />
            <ComboboxList>
              <ComboboxItem value="eu">Europe</ComboboxItem>
              <ComboboxItem value="us">United States</ComboboxItem>
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
        <FieldError match="valueMissing">Choose a region.</FieldError>
      </Field>
      <div className="flex gap-3">
        <Button type="submit" size="sm">
          Save
        </Button>
        <Button type="reset" size="sm" variant="secondary">
          Reset
        </Button>
      </div>
      <output className="empty:-mt-4 text-sm text-muted-foreground">
        {sent}
      </output>
    </form>
  );
}
