import {
  DatePicker,
  DatePickerContent,
  DatePickerTrigger,
} from "@/components/ui/date-picker";
import { Field, FieldLabel } from "@/components/ui/field";

export function DatePickerLimitsDemo() {
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>Delivery date</FieldLabel>
      <DatePicker
        min="2027-03-05"
        max="2027-04-20"
        unavailable={["2027-03-11", "2027-03-12"]}
        defaultMonth="2027-03"
      >
        <DatePickerTrigger aria-label="Delivery date">
          Pick a date
        </DatePickerTrigger>
        <DatePickerContent />
      </DatePicker>
    </Field>
  );
}
