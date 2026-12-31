"use client";

import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";

export function CalendarEventDemo() {
  const [date, setDate] = useState("");

  return (
    <div className="flex flex-col items-center gap-3">
      <Calendar
        data-demo="calendar-event"
        onValueChange={(value) => setDate(String(value ?? ""))}
        defaultMonth="2026-10"
        className="rounded-xl border"
      />
      <output className="text-sm text-muted-foreground" aria-live="polite">
        {date ? `You picked ${date}.` : "Pick a day."}
      </output>
    </div>
  );
}
