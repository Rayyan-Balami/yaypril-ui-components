import {
  DatePicker,
  DatePickerClear,
  DatePickerContent,
  DatePickerTrigger,
} from "@/components/ui/date-picker";

export function DatePickerClearDemo() {
  return (
    <DatePicker defaultValue="2027-06-15" className="w-full max-w-xs">
      <div className="flex items-center gap-2">
        <DatePickerTrigger aria-label="Due date">Pick a date</DatePickerTrigger>
        <DatePickerClear />
      </div>
      <DatePickerContent />
    </DatePicker>
  );
}
