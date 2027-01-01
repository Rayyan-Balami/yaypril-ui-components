"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export function SwitchFormDemo() {
  const [sent, setSent] = useState("");

  return (
    <form
      className="flex flex-col items-start gap-4"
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
        <div className="flex items-center gap-3">
          <Switch name="two-factor" required />
          <FieldLabel>Two-factor authentication</FieldLabel>
        </div>
        <FieldError match="valueMissing">Turn this on to continue.</FieldError>
      </Field>
      <Label className="font-normal">
        <Switch name="digest" value="weekly" defaultChecked />
        Weekly digest
      </Label>
      <div className="flex gap-3">
        <Button type="submit" size="sm">
          Continue
        </Button>
        <Button type="reset" size="sm" variant="secondary">
          Reset
        </Button>
      </div>
      <output
        className="empty:-mt-4 text-sm text-muted-foreground"
        aria-live="polite"
      >
        {sent}
      </output>
    </form>
  );
}
