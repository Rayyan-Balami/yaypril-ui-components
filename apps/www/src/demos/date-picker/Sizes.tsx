import {
  DatePicker,
  DatePickerContent,
  DatePickerTrigger,
} from "@/components/ui/date-picker";

export function DatePickerSizesDemo() {
  return (
    <div className="flex w-56 flex-col gap-3">
      {(["xs", "sm", "default", "lg"] as const).map((size) => (
        <DatePicker key={size}>
          <DatePickerTrigger size={size} aria-label={`Date, ${size}`}>
            Pick a date, {size}
          </DatePickerTrigger>
          <DatePickerContent />
        </DatePicker>
      ))}
      <div className="flex items-center justify-between">
        {(["icon-xs", "icon-sm", "icon", "icon-lg"] as const).map((size) => (
          <DatePicker key={size} className="w-auto">
            <DatePickerTrigger
              size={size}
              aria-label={`Choose date, ${size}`}
            />
            <DatePickerContent />
          </DatePicker>
        ))}
      </div>
    </div>
  );
}
