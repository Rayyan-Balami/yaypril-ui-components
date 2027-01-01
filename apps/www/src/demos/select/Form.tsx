"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectList,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function SelectFormDemo() {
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
        <Select name="plan" defaultValue="pro">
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
      </Field>
      <Field className="w-full">
        <FieldLabel>Region</FieldLabel>
        <Select name="region" placeholder="Choose a region" required>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectList>
              <SelectItem value="eu">Europe</SelectItem>
              <SelectItem value="us">United States</SelectItem>
            </SelectList>
          </SelectContent>
        </Select>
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
