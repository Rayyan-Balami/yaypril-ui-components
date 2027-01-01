import {
  DatePicker,
  DatePickerContent,
  DatePickerTrigger,
} from "@/components/ui/date-picker";
import { Field, FieldLabel } from "@/components/ui/field";

export function DatePickerSheetDemo() {
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>Appointment</FieldLabel>
      <DatePicker presentation="auto">
        <DatePickerTrigger aria-label="Appointment">
          Pick a date
        </DatePickerTrigger>
        <DatePickerContent />
      </DatePicker>
    </Field>
  );
}
