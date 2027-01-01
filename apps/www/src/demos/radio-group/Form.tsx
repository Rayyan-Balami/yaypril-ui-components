"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export function RadioGroupFormDemo() {
  const [sent, setSent] = useState("");

  return (
    <form
      className="flex flex-col items-start gap-6"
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
      <Field>
        <FieldLabel>Billing</FieldLabel>
        <RadioGroup name="billing" defaultValue="monthly">
          <Label className="font-normal">
            <RadioGroupItem value="monthly" />
            Monthly
          </Label>
          <Label className="font-normal">
            <RadioGroupItem value="yearly" />
            Yearly
          </Label>
        </RadioGroup>
      </Field>
      <Field>
        <FieldLabel>Region</FieldLabel>
        <RadioGroup name="region" required>
          <Label className="font-normal">
            <RadioGroupItem value="eu" />
            Europe
          </Label>
          <Label className="font-normal">
            <RadioGroupItem value="us" />
            United States
          </Label>
        </RadioGroup>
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
      <output
        className="empty:-mt-6 text-sm text-muted-foreground"
        aria-live="polite"
      >
        {sent}
      </output>
    </form>
  );
}
