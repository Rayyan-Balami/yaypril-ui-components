import {
  DatePicker,
  DatePickerContent,
  DatePickerTrigger,
} from "@/components/ui/date-picker";

const variants = ["outline", "secondary", "card", "ghost", "brand"] as const;

export function DatePickerVariantsDemo() {
  return (
    <>
      {variants.map((variant) => (
        <DatePicker key={variant} className="w-48">
          <DatePickerTrigger variant={variant} aria-label={`Date, ${variant}`}>
            {variant}
          </DatePickerTrigger>
          <DatePickerContent />
        </DatePicker>
      ))}
    </>
  );
}
