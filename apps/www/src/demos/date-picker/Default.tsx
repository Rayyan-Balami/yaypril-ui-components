import {
  DatePicker,
  DatePickerContent,
  DatePickerTrigger,
} from "@/components/ui/date-picker";
import { Field, FieldLabel } from "@/components/ui/field";

export function DatePickerDemo() {
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>Due date</FieldLabel>
      <DatePicker>
        <DatePickerTrigger aria-label="Due date">Pick a date</DatePickerTrigger>
        <DatePickerContent />
      </DatePicker>
    </Field>
  );
}
