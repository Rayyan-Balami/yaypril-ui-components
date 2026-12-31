import { Calendar } from "@/components/ui/calendar";

export function CalendarLimitsDemo() {
  return (
    <Calendar
      defaultMonth="2026-10"
      min="2026-10-05"
      max="2026-10-28"
      unavailable={["2026-10-14", "2026-10-15", "2026-10-21"]}
      className="rounded-xl border"
    />
  );
}
