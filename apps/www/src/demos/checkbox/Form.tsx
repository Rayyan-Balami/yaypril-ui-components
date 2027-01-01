"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldContent,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";

export function CheckboxFormDemo() {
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
      <Field orientation="horizontal" className="gap-2">
        <Checkbox name="terms" value="accepted" required />
        <FieldContent>
          <FieldLabel>I accept the terms</FieldLabel>
          <FieldError match="valueMissing">
            Accept the terms to sign up.
          </FieldError>
        </FieldContent>
      </Field>
      <Field orientation="horizontal" className="gap-2">
        <Checkbox name="newsletter" />
        <FieldLabel>Send me the newsletter</FieldLabel>
      </Field>
      <div className="flex gap-3">
        <Button type="submit" size="sm">
          Sign up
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
