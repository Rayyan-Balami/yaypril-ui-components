import { buttonVariants } from "@/components/ui/button/variants";
import { cn } from "@/lib/ui/utils";

/** Whether the header names the month, or lets people choose the month and the year. */
export type CalendarCaptionVariant = "label" | "dropdown";

/** The calendar has no surface of its own, so it fits in a card or a popup. */
export const calendarClass =
  "block w-fit p-3 text-sm/normal text-foreground data-disabled:opacity-40";

/** The header above the months. */
export const calendarBodyClass = "flex flex-col gap-3";

/** Previous, the month, and Next. */
export const calendarHeaderClass =
  "flex items-center justify-between gap-1 self-stretch";

/** Previous and Next. */
export const calendarStepClass = cn(
  buttonVariants({ variant: "ghost-strong", size: "icon-sm" }),
  "shrink-0 text-muted-foreground",
);

/** The month and year shown. */
export const calendarHeadingClass = "flex-1 text-center text-sm font-medium";

/** The months side by side, or under each other on a small screen. */
export const calendarMonthsClass = "flex flex-col gap-4 sm:flex-row";

/** The native select of the month or the year, drawn as a small button. */
export const calendarSelectClass = cn(
  "h-8 cursor-pointer appearance-none rounded-md border border-transparent bg-transparent ps-2 pe-6 text-sm font-medium text-foreground pointer-coarse:text-base",
  "transition-colors motion-reduce:transition-none not-disabled:hover:bg-accent outline-none focus-visible:border-border-strong disabled:cursor-default",
);

/** One month. */
export const calendarGridClass =
  "table w-full border-separate border-spacing-x-0 border-spacing-y-1";

/** Rows of days or of weekday names. The SDK lays them out with flex, which loses the blank cells before the 1st. */
export const calendarRowsClass = "table-row-group [&>:not(template)]:table-row";

/** The weeks. A range is a band between its first and last day, round at the ends of each week. */
export const calendarWeeksClass = cn(
  calendarRowsClass,
  "[&_:is([data-range-middle],[data-preview]:not([data-range-start],[data-range-end]))]:rounded-none [&_:is([data-range-middle],[data-preview]:not([data-range-start],[data-range-end]))]:bg-accent [&_:is([data-range-middle],[data-preview]:not([data-range-start],[data-range-end]))]:text-secondary-foreground [&_:is([data-range-middle],[data-preview]:not([data-range-start],[data-range-end]))]:shadow-none",
  "[&_:is([data-range-middle],[data-preview]:not([data-range-start],[data-range-end])):first-child]:rounded-s-md [&_:is([data-range-middle],[data-preview]:not([data-range-start],[data-range-end])):last-child]:rounded-e-md",
  "[&_[data-range-start]+:is([data-range-middle],[data-preview]:not([data-range-start],[data-range-end]))]:rounded-s-md [&_:is([data-range-middle],[data-preview]:not([data-range-start],[data-range-end])):has(+[data-range-end])]:rounded-e-md",
);

/** The name of a weekday, above its column. */
export const calendarWeekdayClass =
  "table-cell h-8 w-9 text-center align-middle text-xs font-normal text-muted-foreground [&_abbr]:no-underline";

/** A day. Every one carries these classes, so what a range adds is on the weeks around them. */
export const calendarDayClass = cn(
  "table-cell size-9 cursor-pointer rounded-md p-0 text-center align-middle text-sm tabular-nums select-none data-today:font-semibold data-today:underline data-today:decoration-[1.5px] data-today:underline-offset-[0.25em] data-unavailable:line-through",
  "focus-visible:relative focus-visible:z-1 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid",
  "not-data-disabled:not-data-selected:hover:bg-accent not-data-disabled:not-data-selected:hover:text-secondary-foreground",
  "[&:is([data-selected]:not([data-range-middle]),[data-range-start],[data-range-end])]:bg-primary [&:is([data-selected]:not([data-range-middle]),[data-range-start],[data-range-end])]:text-primary-foreground",
  "data-outside:pointer-events-none data-outside:text-muted-foreground data-outside:opacity-40",
  "data-disabled:pointer-events-none data-disabled:text-muted-foreground data-disabled:opacity-40 data-unavailable:pointer-events-none data-unavailable:text-muted-foreground data-unavailable:opacity-40",
);

/** The chevron over the native select. */
export const calendarSelectIconClass =
  "pointer-events-none absolute end-1.5 size-4 text-muted-foreground";
