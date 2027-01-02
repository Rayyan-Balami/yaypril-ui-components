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
import { mergeProps } from "@ui-sdk/react/primitive";
import { type ComponentProps, type ReactNode, useRef } from "react";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
} from "@/components/ui/combobox";
import { Field } from "@/components/ui/field";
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
  calendarStepClass,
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
            <CalendarSelect part="month" />
            <CalendarSelect part="year" />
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
      className={cn(calendarStepClass, className)}
    >
      {children ?? <Icon name="chevron-left" className="rtl:-scale-x-100" />}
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
      className={cn(calendarStepClass, className)}
    >
      {children ?? <Icon name="chevron-right" className="rtl:-scale-x-100" />}
    </CalendarNextPrimitive>
  );
}

/** Chooses the month or the year from a list that can be searched. */
function CalendarSelect({
  part,
  className,
}: {
  /** What it chooses. */
  part: "month" | "year";
  /** Classes for its button. */
  className?: string;
}) {
  const native = useRef<HTMLSelectElement>(null);
  const Part =
    part === "month"
      ? CalendarMonthSelectPrimitive
      : CalendarYearSelectPrimitive;
  const name = part === "month" ? "Month" : "Year";

  /** The SDK's own select moves the calendar. */
  function choose(value: string | null) {
    if (!(value && native.current)) return;
    native.current.value = value;
    native.current.dispatchEvent(new Event("change", { bubbles: true }));
  }

  return (
    <Part
      render={(select, state) => (
        <>
          <select {...mergeProps({ ref: native }, select)} hidden />
          {/* A field of its own, so the label of a DatePicker does not name it. */}
          <Field className="contents">
            <Combobox
              value={String(state.value)}
              onValueChange={choose}
              disabled={state.disabled}
            >
              <ComboboxTrigger
                variant="ghost"
                size="sm"
                aria-label={name}
                className={cn(calendarSelectClass, className)}
              />
              <ComboboxContent>
                <ComboboxInput variant="panel" size="sm" placeholder={name} />
                <ComboboxList>
                  <ComboboxEmpty />
                  {state.options.map(({ value, label, disabled }) => (
                    <ComboboxItem
                      key={value}
                      value={String(value)}
                      disabled={disabled}
                    >
                      {label}
                    </ComboboxItem>
                  ))}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
          </Field>
        </>
      )}
    />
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
  CalendarNext,
  CalendarPrevious,
  CalendarSelect,
  CalendarWeekday,
  CalendarWeekdays,
  CalendarWeeks,
};
