import {
  DatePicker,
  DatePickerContent,
  DatePickerTrigger,
} from "@/components/ui/date-picker";
import { Field, FieldLabel } from "@/components/ui/field";

export function DatePickerRangeLimitsDemo() {
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>Stay (2 to 7 days)</FieldLabel>
      <DatePicker
        mode="range"
        minDays={2}
        maxDays={7}
        unavailable="2027-03-13"
        allowUnavailable
        defaultMonth="2027-03"
      >
        <DatePickerTrigger aria-label="Stay (2 to 7 days)">
          Pick dates
        </DatePickerTrigger>
        <DatePickerContent />
      </DatePicker>
    </Field>
  );
}
