"use client";

import {
  CalendarDay as CalendarDayPrimitive,
  CalendarGrid as CalendarGridPrimitive,
  CalendarHeading as CalendarHeadingPrimitive,
  CalendarMonthSelect as CalendarMonthSelectPrimitive,
  CalendarNext as CalendarNextPrimitive,
  CalendarPrevious as CalendarPreviousPrimitive,
  Calendar as CalendarPrimitive,
  CalendarWeekday as CalendarWeekdayPrimitive,
  CalendarWeekdays as CalendarWeekdaysPrimitive,
  CalendarWeeks as CalendarWeeksPrimitive,
  CalendarYearSelect as CalendarYearSelectPrimitive,
} from "@ui-sdk/react/calendar";
import type { ComponentProps, ReactNode } from "react";
import { buttonVariants } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/ui/utils";
import {
  type CalendarCaptionVariant,
  calendarBodyClass,
  calendarClass,
  calendarDayClass,
  calendarGridClass,
  calendarHeaderClass,
  calendarHeadingClass,
  calendarMonthsClass,
  calendarRowsClass,
  calendarSelectClass,
  calendarSelectIconClass,
  calendarWeekdayClass,
  calendarWeeksClass,
} from "./variants";

/** A month to pick a date from, or several dates or a range with `mode`. Pass children to lay it out yourself. */
function Calendar({
  captionLayout,
  months = 1,
  className,
  children,
  ...props
}: ComponentProps<typeof CalendarPrimitive> &
  Pick<ComponentProps<typeof CalendarBody>, "captionLayout"> & {
    className?: string;
    children?: ReactNode;
  }) {
  return (
    <CalendarPrimitive
      showOutsideDays
      {...props}
      months={months}
      className={cn(calendarClass, className)}
    >
      {children ?? (
        <CalendarBody captionLayout={captionLayout} months={months} />
      )}
    </CalendarPrimitive>
  );
}

/** All of a calendar but its root, so a date picker shows the same one. */
function CalendarBody({
  captionLayout = "label",
  months = 1,
  className,
  ...props
}: ComponentProps<"div"> & {
  /** "dropdown" lets people choose the month and the year from a list. Defaults to "label". */
  captionLayout?: CalendarCaptionVariant;
  /** How many months it draws. Give the root the same number. Defaults to 1. */
  months?: number;
}) {
  return (
    <div
      data-slot="calendar-body"
      className={cn(calendarBodyClass, className)}
      {...props}
    >
      <div className={calendarHeaderClass}>
        <CalendarPrevious />
        <CalendarHeading
          className={captionLayout === "dropdown" ? "sr-only" : undefined}
        />
        {captionLayout === "dropdown" && (
          <div className="flex items-center gap-1">
            <CalendarMonthSelect />
            <CalendarYearSelect />
          </div>
        )}
        <CalendarNext />
      </div>
      <div className={calendarMonthsClass}>
        {Array.from({ length: months }, (_, offset) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: a month is known by its place.
          <CalendarGrid key={offset} offset={offset} />
        ))}
      </div>
    </div>
  );
}

/** The month and year shown. */
function CalendarHeading({
  className,
  ...props
}: ComponentProps<typeof CalendarHeadingPrimitive> & { className?: string }) {
  return (
    <CalendarHeadingPrimitive
      {...props}
      className={cn(calendarHeadingClass, className)}
    />
  );
}

/** Shows the month before. */
function CalendarPrevious({
  className,
  children,
  ...props
}: ComponentProps<typeof CalendarPreviousPrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <CalendarPreviousPrimitive
      aria-label="Previous month"
      {...props}
      className={cn(
        buttonVariants({ variant: "ghost-strong", size: "icon-sm" }),
        className,
      )}
    >
      {children ?? <Icon name="caret-left" className="rtl:-scale-x-100" />}
    </CalendarPreviousPrimitive>
  );
}

/** Shows the next month. */
function CalendarNext({
  className,
  children,
  ...props
}: ComponentProps<typeof CalendarNextPrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <CalendarNextPrimitive
      aria-label="Next month"
      {...props}
      className={cn(
        buttonVariants({ variant: "ghost-strong", size: "icon-sm" }),
        className,
      )}
    >
      {children ?? <Icon name="caret-right" className="rtl:-scale-x-100" />}
    </CalendarNextPrimitive>
  );
}

/** A native select of the month. */
function CalendarMonthSelect({
  className,
  ...props
}: ComponentProps<typeof CalendarMonthSelectPrimitive> & {
  className?: string;
}) {
  return (
    <span className="relative inline-flex items-center">
      <CalendarMonthSelectPrimitive
        aria-label="Month"
        {...props}
        className={cn(calendarSelectClass, className)}
      />
      <Icon name="caret-down" className={calendarSelectIconClass} />
    </span>
  );
}

/** A native select of the year. */
function CalendarYearSelect({
  className,
  ...props
}: ComponentProps<typeof CalendarYearSelectPrimitive> & {
  className?: string;
}) {
  return (
    <span className="relative inline-flex items-center">
      <CalendarYearSelectPrimitive
        aria-label="Year"
        {...props}
        className={cn(calendarSelectClass, className)}
      />
      <Icon name="caret-down" className={calendarSelectIconClass} />
    </span>
  );
}

/** One month: its weekdays and weeks. `offset` says which of the months shown it is. */
function CalendarGrid({
  className,
  children,
  ...props
}: ComponentProps<typeof CalendarGridPrimitive> & { className?: string }) {
  return (
    <CalendarGridPrimitive
      {...props}
      className={cn(calendarGridClass, className)}
    >
      {children ?? (
        <>
          <CalendarWeekdays />
          <CalendarWeeks />
        </>
      )}
    </CalendarGridPrimitive>
  );
}

/** The row of weekday names. */
function CalendarWeekdays({
  className,
  children,
  ...props
}: ComponentProps<typeof CalendarWeekdaysPrimitive> & { className?: string }) {
  return (
    <CalendarWeekdaysPrimitive
      {...props}
      className={cn(calendarRowsClass, className)}
    >
      {children ?? ((index) => <CalendarWeekday index={index} />)}
    </CalendarWeekdaysPrimitive>
  );
}

/** The name of a weekday. */
function CalendarWeekday({
  className,
  ...props
}: ComponentProps<typeof CalendarWeekdayPrimitive> & { className?: string }) {
  return (
    <CalendarWeekdayPrimitive
      {...props}
      className={cn(calendarWeekdayClass, className)}
    />
  );
}

/** The rows of days. A function as its child draws each day. */
function CalendarWeeks({
  className,
  children,
  ...props
}: ComponentProps<typeof CalendarWeeksPrimitive> & { className?: string }) {
  return (
    <CalendarWeeksPrimitive
      {...props}
      className={cn(calendarWeeksClass, className)}
    >
      {children ?? (({ date }) => <CalendarDay value={date} />)}
    </CalendarWeeksPrimitive>
  );
}

/** A day. A function as its child gets its state, to add a price for example. */
function CalendarDay({
  className,
  ...props
}: ComponentProps<typeof CalendarDayPrimitive> & { className?: string }) {
  return (
    <CalendarDayPrimitive
      {...props}
      className={cn(calendarDayClass, className)}
    />
  );
}

export {
  Calendar,
  CalendarBody,
  CalendarDay,
  CalendarGrid,
  CalendarHeading,
  CalendarMonthSelect,
  CalendarNext,
  CalendarPrevious,
  CalendarWeekday,
  CalendarWeekdays,
  CalendarWeeks,
  CalendarYearSelect,
};
