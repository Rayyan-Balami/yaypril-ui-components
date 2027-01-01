import {
  DatePicker,
  DatePickerContent,
  DatePickerTrigger,
} from "@/components/ui/date-picker";
import { Field, FieldLabel } from "@/components/ui/field";

export function DatePickerLanguageDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <Field className="w-full">
        <FieldLabel>Termin</FieldLabel>
        <DatePicker
          locale="de-DE"
          defaultValue="2027-03-18"
          weekStartsOn={1}
          weekdayFormat="two-letter"
        >
          <DatePickerTrigger aria-label="Termin">
            Datum wählen
          </DatePickerTrigger>
          <DatePickerContent />
        </DatePicker>
      </Field>
      <Field className="w-full">
        <FieldLabel>Date</FieldLabel>
        <DatePicker
          locale="en-US"
          defaultValue="2027-03-18"
          weekStartsOn={0}
          weekdayFormat="narrow"
        >
          <DatePickerTrigger aria-label="Date">Pick a date</DatePickerTrigger>
          <DatePickerContent />
        </DatePicker>
      </Field>
    </div>
  );
}
