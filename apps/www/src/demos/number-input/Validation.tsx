"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
} from "@/components/ui/number-input";

export function NumberInputValidationDemo() {
  const [sent, setSent] = useState("");

  return (
    <form
      className="flex w-full max-w-sm flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(`Sent ${new FormData(event.currentTarget).get("age")}.`);
      }}
    >
      <Field>
        <FieldLabel>Age</FieldLabel>
        <NumberInput name="age" min={18} max={120} required>
          <NumberInputGroup>
            <NumberInputDecrement />
            <NumberInputControl />
            <NumberInputIncrement />
          </NumberInputGroup>
        </NumberInput>
        <FieldError match="valueMissing">Enter your age.</FieldError>
      </Field>
      <Button type="submit" className="self-start">
        Continue
      </Button>
      <output className="empty:-mt-4 text-sm text-muted-foreground">
        {sent}
      </output>
    </form>
  );
}
