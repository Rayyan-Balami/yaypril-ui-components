import {
  DatePicker,
  DatePickerContent,
  DatePickerTrigger,
} from "@/components/ui/date-picker";
import { Field, FieldLabel } from "@/components/ui/field";

export function DatePickerCalendarDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <Field className="w-full">
        <FieldLabel>Always six weeks</FieldLabel>
        <DatePicker fixedWeeks defaultMonth="2027-02">
          <DatePickerTrigger aria-label="Always six weeks">
            Pick a date
          </DatePickerTrigger>
          <DatePickerContent />
        </DatePicker>
      </Field>
      <Field className="w-full">
        <FieldLabel>Stays open after a pick</FieldLabel>
        <DatePicker closeOnSelect={false}>
          <DatePickerTrigger aria-label="Stays open after a pick">
            Pick a date
          </DatePickerTrigger>
          <DatePickerContent />
        </DatePicker>
      </Field>
    </div>
  );
}
