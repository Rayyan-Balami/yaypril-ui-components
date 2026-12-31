"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function FieldValidationDemo() {
  const [sent, setSent] = useState("");

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        setSent(
          [...data].map(([name, value]) => `${name}: ${value}`).join(", "),
        );
      }}
      onReset={() => setSent("")}
      className="flex w-full max-w-sm flex-col gap-4"
    >
      <Field name="work-email">
        <FieldLabel>Work email</FieldLabel>
        <Input type="email" required placeholder="you@example.com" />
        <FieldError match="valueMissing">Enter your email address.</FieldError>
        <FieldError match="typeMismatch">
          Enter an address like you@example.com.
        </FieldError>
      </Field>
      <Field name="website">
        <FieldLabel>Website</FieldLabel>
        <Input type="url" required placeholder="https://example.com" />
        <FieldError />
      </Field>
      <div className="flex gap-3">
        <Button type="submit" size="sm">
          Subscribe
        </Button>
        <Button type="reset" size="sm" variant="secondary">
          Reset
        </Button>
      </div>
      <output
        className="empty:-mt-4 text-sm text-muted-foreground"
        aria-live="polite"
      >
        {sent && `Sent: ${sent}`}
      </output>
    </form>
  );
}
