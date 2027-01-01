/** A date picker's value: a date as YYYY-MM-DD, or the two ends of a range. */
type DateValue = string | [string, string] | null | undefined;

/** The quick options, by their id. */
export const datePresets = {
  single: [
    ["today", "Today"],
    ["yesterday", "Yesterday"],
    ["tomorrow", "Tomorrow"],
    ["in-3-days", "In 3 days"],
    ["in-a-week", "In a week"],
    ["in-a-month", "In a month"],
    ["in-a-year", "In a year"],
  ],
  range: [
    ["today", "Today"],
    ["yesterday", "Yesterday"],
    ["last-7-days", "Last 7 days"],
    ["last-30-days", "Last 30 days"],
    ["this-month", "This month"],
    ["last-month", "Last month"],
    ["this-year", "This year"],
    ["last-year", "Last year"],
  ],
};

type Span = [Date, Date?];

/** The same day in another month, or that month's last day when it is shorter. */
const sameDay = (y: number, m: number, d: number) =>
  new Date(y, m, Math.min(d, new Date(y, m + 1, 0).getDate()));

/** Each preset's dates, counted from today. A second date makes it a range. */
const spans: Record<string, (y: number, m: number, d: number) => Span> = {
  today: (y, m, d) => [new Date(y, m, d)],
  yesterday: (y, m, d) => [new Date(y, m, d - 1)],
  tomorrow: (y, m, d) => [new Date(y, m, d + 1)],
  "in-3-days": (y, m, d) => [new Date(y, m, d + 3)],
  "in-a-week": (y, m, d) => [new Date(y, m, d + 7)],
  "in-a-month": (y, m, d) => [sameDay(y, m + 1, d)],
  "in-a-year": (y, m, d) => [sameDay(y + 1, m, d)],
  "last-7-days": (y, m, d) => [new Date(y, m, d - 6), new Date(y, m, d)],
  "last-30-days": (y, m, d) => [new Date(y, m, d - 29), new Date(y, m, d)],
  "this-month": (y, m) => [new Date(y, m, 1), new Date(y, m + 1, 0)],
  "last-month": (y, m) => [new Date(y, m - 1, 1), new Date(y, m, 0)],
  "this-year": (y) => [new Date(y, 0, 1), new Date(y, 11, 31)],
  "last-year": (y) => [new Date(y - 1, 0, 1), new Date(y - 1, 11, 31)],
};

/** A date as YYYY-MM-DD. */
const iso = (date: Date) =>
  [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map((n) => String(n).padStart(2, "0"))
    .join("-");

/** The first and the last day of a preset. They are the same for a single day. */
export function presetDates(id: string): [string, string] {
  const now = new Date();
  const [start, end = start] = spans[id](
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
  );
  return [iso(start), iso(end)];
}

/** What the trigger shows: a date in the words of a language, or nothing. */
export function dateText(value: DateValue, locale: string) {
  const text = (date: string) => {
    const [year, month, day] = date.split("-").map(Number);
    if (!year || !month || !day) return date;
    return new Date(year, month - 1, day).toLocaleDateString(locale);
  };
  return [value ?? []].flat().filter(Boolean).map(text).join(" - ");
}
