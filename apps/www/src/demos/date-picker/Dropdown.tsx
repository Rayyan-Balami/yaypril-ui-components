import {
  DatePicker,
  DatePickerContent,
  DatePickerTrigger,
} from "@/components/ui/date-picker";
import { Field, FieldLabel } from "@/components/ui/field";

export function DatePickerDropdownDemo() {
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>Date of birth</FieldLabel>
      <DatePicker min="1930-01-01" max="2026-12-31" defaultMonth="1994-06">
        <DatePickerTrigger aria-label="Date of birth">
          Pick a date
        </DatePickerTrigger>
        <DatePickerContent captionLayout="dropdown" />
      </DatePicker>
    </Field>
  );
}
