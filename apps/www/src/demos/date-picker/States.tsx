import {
  DatePicker,
  DatePickerContent,
  DatePickerTrigger,
} from "@/components/ui/date-picker";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";

export function DatePickerStatesDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <Field className="w-full" disabled>
        <FieldLabel>Disabled</FieldLabel>
        <DatePicker disabled defaultValue="2027-06-15">
          <DatePickerTrigger aria-label="Disabled">
            Pick a date
          </DatePickerTrigger>
          <DatePickerContent />
        </DatePicker>
      </Field>
      <Field className="w-full">
        <FieldLabel>Read only</FieldLabel>
        <DatePicker readOnly defaultValue="2027-06-15">
          <DatePickerTrigger aria-label="Read only">
            Pick a date
          </DatePickerTrigger>
          <DatePickerContent />
        </DatePicker>
      </Field>
      <Field className="w-full" invalid>
        <FieldLabel>Invalid</FieldLabel>
        <DatePicker>
          <DatePickerTrigger aria-label="Invalid">
            Pick a date
          </DatePickerTrigger>
          <DatePickerContent />
        </DatePicker>
        <FieldError match>Pick a date.</FieldError>
      </Field>
    </div>
  );
}
