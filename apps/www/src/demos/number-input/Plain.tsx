import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import {
  NumberInput,
  NumberInputControl,
  NumberInputGroup,
} from "@/components/ui/number-input";

export function NumberInputPlainDemo() {
  return (
    <Field className="w-36">
      <FieldLabel>Year</FieldLabel>
      <NumberInput
        name="year"
        defaultValue={2026}
        min={1900}
        max={2100}
        format={{ useGrouping: false }}
      >
        <NumberInputGroup>
          <NumberInputControl />
        </NumberInputGroup>
      </NumberInput>
      <FieldDescription>Try the arrow keys.</FieldDescription>
    </Field>
  );
}
