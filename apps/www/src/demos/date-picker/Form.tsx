"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DatePicker,
  DatePickerContent,
  DatePickerTrigger,
} from "@/components/ui/date-picker";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";

export function DatePickerFormDemo() {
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
        <FieldLabel>Due date</FieldLabel>
        <DatePicker name="due" required>
          <DatePickerTrigger aria-label="Due date">
            Pick a date
          </DatePickerTrigger>
          <DatePickerContent />
        </DatePicker>
        <FieldError match="valueMissing">Pick a due date.</FieldError>
      </Field>
      <Field className="w-full">
        <FieldLabel>Stay</FieldLabel>
        <DatePicker
          mode="range"
          startName="arrival"
          endName="departure"
          defaultValue={["2027-03-08", "2027-03-12"]}
        >
          <DatePickerTrigger aria-label="Stay">Pick dates</DatePickerTrigger>
          <DatePickerContent />
        </DatePicker>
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
