import { Calendar } from "@/components/ui/calendar";

export function CalendarTwoMonthsDemo() {
  return (
    <Calendar
      mode="range"
      months={2}
      pageBy="page"
      defaultValue={["2026-10-26", "2026-11-05"]}
      className="rounded-xl border"
    />
  );
}
