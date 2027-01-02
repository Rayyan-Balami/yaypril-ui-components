"use client";

import {
  DatePickerClear as DatePickerClearPrimitive,
  DatePickerContent as DatePickerContentPrimitive,
  DatePickerHint as DatePickerHintPrimitive,
  DatePickerInput as DatePickerInputPrimitive,
  DatePickerPreset as DatePickerPresetPrimitive,
  DatePicker as DatePickerPrimitive,
  DatePickerTrigger as DatePickerTriggerPrimitive,
} from "@ui-sdk/react/date-picker";
import { FieldControl } from "@ui-sdk/react/field";
import {
  type ComponentProps,
  createContext,
  type ReactNode,
  useContext,
  useRef,
  useSyncExternalStore,
} from "react";
import {
  type ButtonSize,
  type ButtonVariant,
  buttonVariants,
} from "@/components/ui/button/variants";
import { CalendarBody } from "@/components/ui/calendar";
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
import {
  type FieldSize,
  fieldSizeClass,
  fieldTriggerClass,
  fieldTriggerValueClass,
} from "@/components/ui/field/variants";
import { Icon } from "@/components/ui/icon";
import {
  inputGroupControlClass,
  inputGroupIconButtonClass,
} from "@/components/ui/input-group/variants";
import { useBreakpoint } from "@/hooks/react/use-breakpoint";
import { cn } from "@/lib/ui/utils";
import { datePresets, dateText, presetDates } from "./dates";
import {
  datePickerAsideClass,
  datePickerCalendarClass,
  datePickerClass,
  datePickerContentClass,
  datePickerHintClass,
  datePickerPresetClass,
  datePickerPresetsClass,
  datePickerPresetsClearClass,
  datePickerPresetsComboboxClass,
} from "./variants";

/** What the parts need to know of the picker they are in. */
const PickerContext = createContext<{
  value: string;
  text: string;
  range: boolean;
  months: number;
}>({ value: "", text: "", range: false, months: 1 });

const never = () => () => {};

/** Holds the date, or the range with `mode`, and the open state. */
function DatePicker({
  months = 1,
  className,
  children,
  ...props
}: ComponentProps<typeof DatePickerPrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  // A narrow screen has room for one month.
  const narrow = useBreakpoint("max-sm");
  const language = useSyncExternalStore(
    never,
    () => document.documentElement.lang || "en",
    () => "en",
  );
  return (
    <DatePickerPrimitive
      showOutsideDays
      {...props}
      months={narrow ? 1 : months}
      className={cn(datePickerClass, className)}
    >
      {({ value, mode }) => (
        <PickerContext
          value={{
            value: [value ?? []].flat().join(),
            text: dateText(value, props.locale ?? language),
            range: mode === "range",
            months,
          }}
        >
          {children}
        </PickerContext>
      )}
    </DatePickerPrimitive>
  );
}

/** A button that shows the date, or its children while there is none. An icon size shows only the calendar icon. */
function DatePickerTrigger({
  variant = "outline",
  size = "default",
  className,
  children,
  ...props
}: ComponentProps<typeof DatePickerTriggerPrimitive> & {
  className?: string;
  children?: ReactNode;
  /** Button style. Defaults to "outline". */
  variant?: ButtonVariant;
  /** A field height, or an icon size for the icon alone. Defaults to "default". */
  size?: FieldSize | ButtonSize;
}) {
  const { text } = useContext(PickerContext);
  const look = { "data-variant": variant, "data-size": size };
  if (isIconSize(size))
    return (
      <DatePickerTriggerPrimitive
        {...props}
        {...look}
        className={cn(
          buttonVariants({ variant, size }),
          "shrink-0 text-muted-foreground",
          className,
        )}
      >
        <Icon name="calendar" />
      </DatePickerTriggerPrimitive>
    );
  const name = props["aria-label"];
  return (
    <FieldControl
      render={
        <DatePickerTriggerPrimitive
          {...props}
          {...look}
          // The name would hide the date from a screen reader.
          aria-label={name && text ? `${name}: ${text}` : name}
          className={cn(
            buttonVariants({ variant, size }),
            fieldSizeClass[size],
            fieldTriggerClass,
            className,
          )}
        >
          <span
            data-placeholder={text ? undefined : ""}
            className={fieldTriggerValueClass}
          >
            {text || children}
          </span>
          <Icon
            name="calendar"
            className="text-muted-foreground"
            data-icon="inline-end"
          />
        </DatePickerTriggerPrimitive>
      }
    />
  );
}

const isIconSize = (
  size: FieldSize | ButtonSize,
): size is Exclude<ButtonSize, FieldSize> => size.startsWith("icon");

/** Takes a typed date. `end` makes it the end of a range. Put it in an `InputGroup`. */
function DatePickerInput({
  className,
  ...props
}: ComponentProps<typeof DatePickerInputPrimitive> & { className?: string }) {
  return (
    <DatePickerInputPrimitive
      {...props}
      className={cn(inputGroupControlClass, "tabular-nums", className)}
    />
  );
}

/** Shows how a date is written. */
function DatePickerHint({
  className,
  ...props
}: ComponentProps<typeof DatePickerHintPrimitive> & { className?: string }) {
  return (
    <DatePickerHintPrimitive
      {...props}
      className={cn(datePickerHintClass, className)}
    />
  );
}

/** Removes the date. It is there only while there is one. */
function DatePickerClear({
  className,
  children,
  ...props
}: ComponentProps<typeof DatePickerClearPrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <DatePickerClearPrimitive
      aria-label="Clear value"
      {...props}
      className={cn(inputGroupIconButtonClass, "data-empty:hidden", className)}
    >
      {children ?? <Icon name="close" />}
    </DatePickerClearPrimitive>
  );
}

/** The popup, with the calendar in it. Its children go beside the calendar. */
function DatePickerContent({
  captionLayout,
  className,
  children,
  ...props
}: ComponentProps<typeof DatePickerContentPrimitive> &
  Pick<ComponentProps<typeof CalendarBody>, "captionLayout"> & {
    className?: string;
    children?: ReactNode;
  }) {
  const { months } = useContext(PickerContext);
  return (
    <DatePickerContentPrimitive
      side="bottom"
      align="start"
      {...props}
      className={cn(datePickerContentClass, className)}
    >
      <CalendarBody
        captionLayout={captionLayout}
        months={months}
        className={datePickerCalendarClass}
      />
      {children && <div className={datePickerAsideClass}>{children}</div>}
    </DatePickerContentPrimitive>
  );
}

/** Quick options, counted from today: days, or spans in a range. On a narrow screen they are a combobox. */
function DatePickerPresets({
  className,
  ...props
}: Omit<ComponentProps<"div">, "children">) {
  const { value, range } = useContext(PickerContext);
  const buttons = useRef(new Map<string, HTMLButtonElement | null>());
  const presets = datePresets[range ? "range" : "single"].map(([id, label]) => {
    const dates = presetDates(id);
    return { id, label, value: range ? dates : dates[0] };
  });
  return (
    <div
      data-slot="date-picker-presets"
      className={cn(datePickerPresetsClass, className)}
      {...props}
    >
      {/* A field of its own, so the label of the picker does not name it. */}
      <Field className={datePickerPresetsComboboxClass}>
        <Combobox
          value={
            presets.find((each) => String(each.value) === value)?.id ?? null
          }
          onValueChange={(id) => buttons.current.get(id ?? "")?.click()}
        >
          <ComboboxTrigger size="sm" aria-label="Quick dates">
            Quick dates
          </ComboboxTrigger>
          <ComboboxContent>
            <ComboboxInput
              variant="panel"
              size="sm"
              placeholder="Quick dates"
            />
            <ComboboxList>
              <ComboboxEmpty />
              {presets.map(({ id, label }) => (
                <ComboboxItem key={id} value={id}>
                  {label}
                </ComboboxItem>
              ))}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </Field>
      {presets.map(({ id, label, value }) => (
        <DatePickerPreset
          key={id}
          ref={(button: HTMLButtonElement | null) => {
            buttons.current.set(id, button);
          }}
          value={value}
          className="max-sm:hidden"
        >
          {label}
        </DatePickerPreset>
      ))}
      <DatePickerClear className={datePickerPresetsClearClass}>
        Clear
      </DatePickerClear>
    </div>
  );
}

/** A button that writes its `value`. */
function DatePickerPreset({
  className,
  ...props
}: ComponentProps<typeof DatePickerPresetPrimitive> & { className?: string }) {
  return (
    <DatePickerPresetPrimitive
      {...props}
      className={cn(datePickerPresetClass, className)}
    />
  );
}

export {
  DatePicker,
  DatePickerClear,
  DatePickerContent,
  DatePickerHint,
  DatePickerInput,
  DatePickerPreset,
  DatePickerPresets,
  DatePickerTrigger,
};
