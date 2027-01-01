import {
  DatePicker,
  DatePickerContent,
  DatePickerHint,
  DatePickerInput,
  DatePickerTrigger,
} from "@/components/ui/date-picker";
import { InputGroup, InputGroupAddon } from "@/components/ui/input-group";

export function DatePickerInputDemo() {
  return (
    <DatePicker defaultValue="2027-06-15" className="w-full max-w-xs">
      <InputGroup>
        <DatePickerInput aria-label="Due date" />
        <InputGroupAddon align="inline-end">
          <DatePickerTrigger
            variant="ghost"
            size="icon-xs"
            aria-label="Open the calendar"
          />
        </InputGroupAddon>
      </InputGroup>
      <DatePickerHint />
      <DatePickerContent />
    </DatePicker>
  );
}
