import { Field, FieldLabel } from "@/components/ui/field";
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
} from "@/components/ui/number-input";

const fields = [
  {
    label: "Price",
    defaultValue: 19.5,
    step: 0.5,
    format: { style: "currency", currency: "USD" },
  },
  {
    label: "Discount",
    defaultValue: 0.15,
    step: 0.05,
    format: { style: "percent" },
  },
  {
    label: "Weight",
    defaultValue: 2.5,
    step: 0.1,
    format: { style: "unit", unit: "kilogram" },
  },
] as const;

export function NumberInputFormatDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      {fields.map(({ label, ...field }) => (
        <Field key={label}>
          <FieldLabel>{label}</FieldLabel>
          <NumberInput min={0} {...field}>
            <NumberInputGroup>
              <NumberInputDecrement />
              <NumberInputControl />
              <NumberInputIncrement />
            </NumberInputGroup>
          </NumberInput>
        </Field>
      ))}
    </div>
  );
}
