import {
  DatePicker,
  DatePickerContent,
  DatePickerTrigger,
} from "@/components/ui/date-picker";
import { Field, FieldLabel } from "@/components/ui/field";

export function DatePickerRangeDemo() {
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>Trip dates</FieldLabel>
      <DatePicker
        mode="range"
        months={2}
        pageBy="page"
        startName="arrival"
        endName="departure"
      >
        <DatePickerTrigger aria-label="Trip dates">
          Pick dates
        </DatePickerTrigger>
        <DatePickerContent />
      </DatePicker>
    </Field>
  );
}
