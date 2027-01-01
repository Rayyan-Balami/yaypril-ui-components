"use client";

import { useState } from "react";
import {
  DatePicker,
  DatePickerContent,
  DatePickerTrigger,
} from "@/components/ui/date-picker";

export function DatePickerEventsDemo() {
  const [message, setMessage] = useState("Weekends are refused.");

  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <DatePicker
        onValueChange={(value, details) => {
          const day = new Date(`${value}T00:00`).getDay();
          if (day === 0 || day === 6) {
            details.cancel();
            setMessage(`${value} is a weekend.`);
          } else setMessage(String(value ?? "Nothing chosen."));
        }}
      >
        <DatePickerTrigger aria-label="Meeting day">
          Pick a weekday
        </DatePickerTrigger>
        <DatePickerContent />
      </DatePicker>
      <output className="text-sm text-muted-foreground">{message}</output>
    </div>
  );
}
