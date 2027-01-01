import {
  DatePicker,
  DatePickerContent,
  DatePickerPreset,
  DatePickerTrigger,
} from "@/components/ui/date-picker";
import { Field, FieldLabel } from "@/components/ui/field";

export function DatePickerCustomPresetsDemo() {
  return (
    <Field className="w-full max-w-xs">
      <FieldLabel>Launch date</FieldLabel>
      <DatePicker>
        <DatePickerTrigger aria-label="Launch date">
          Pick a date
        </DatePickerTrigger>
        <DatePickerContent>
          <div className="flex flex-wrap gap-1 sm:flex-col">
            <DatePickerPreset value="2027-01-04">First Monday</DatePickerPreset>
            <DatePickerPreset value="2027-03-31">End of Q1</DatePickerPreset>
            <DatePickerPreset value="2027-06-30">End of Q2</DatePickerPreset>
          </div>
        </DatePickerContent>
      </DatePicker>
    </Field>
  );
}
