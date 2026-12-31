import { Calendar } from "@/components/ui/calendar";

export function CalendarMultipleDemo() {
  return (
    <Calendar
      mode="multiple"
      defaultValue={["2026-10-06", "2026-10-08", "2026-10-15"]}
      className="rounded-xl border"
    />
  );
}
