import { Calendar } from "@/components/ui/calendar";

export function CalendarDropdownDemo() {
  return (
    <Calendar
      captionLayout="dropdown"
      defaultValue="1994-06-12"
      min="1930-01-01"
      max="2026-12-31"
      className="rounded-xl border"
    />
  );
}
