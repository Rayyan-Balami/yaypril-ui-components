import { Calendar } from "@/components/ui/calendar";

export function CalendarRangeDemo() {
  return (
    <Calendar
      mode="range"
      defaultValue={["2026-10-12", "2026-10-20"]}
      className="rounded-xl border"
    />
  );
}
