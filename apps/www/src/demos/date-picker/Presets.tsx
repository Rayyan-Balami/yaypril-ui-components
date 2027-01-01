import {
  DatePicker,
  DatePickerContent,
  DatePickerPresets,
  DatePickerTrigger,
} from "@/components/ui/date-picker";
import { Field, FieldLabel } from "@/components/ui/field";

export function DatePickerPresetsDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <Field className="w-full">
        <FieldLabel>Reminder</FieldLabel>
        <DatePicker>
          <DatePickerTrigger aria-label="Reminder">
            Pick a date
          </DatePickerTrigger>
          <DatePickerContent>
            <DatePickerPresets />
          </DatePickerContent>
        </DatePicker>
      </Field>
      <Field className="w-full">
        <FieldLabel>Report period</FieldLabel>
        <DatePicker mode="range">
          <DatePickerTrigger aria-label="Report period">
            Pick dates
          </DatePickerTrigger>
          <DatePickerContent>
            <DatePickerPresets />
          </DatePickerContent>
        </DatePicker>
      </Field>
    </div>
  );
}
